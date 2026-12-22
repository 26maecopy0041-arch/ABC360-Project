#!/usr/bin/env python3
"""Create isolated local ERPNext development and staging sites."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path

import pexpect

ROOT = Path(__file__).resolve().parents[1]
BENCH = ROOT / ".sandbox/bench/frappe-bench"
SECRETS = ROOT / ".sandbox/secrets/credentials.json"
LOG_DIR = ROOT / ".sandbox/logs"
SITES = ("abc360-dev.local", "abc360-staging.local")


def create_site(site: str, db_user: str, db_password: str, admin_password: str) -> None:
	command = ["bench", "new-site", site, "--db-root-username", db_user]
	child = pexpect.spawn(command[0], command[1:], cwd=str(BENCH), encoding="utf-8", timeout=900)
	child.setecho(False)
	transcript: list[str] = []
	while True:
		index = child.expect(
			[
				r"MySQL root password: ",
				r"Set Administrator password: ",
				r"Re-enter Administrator password: ",
				pexpect.EOF,
			]
		)
		transcript.append(child.before)
		if index == 0:
			child.sendline(db_password)
		elif index in (1, 2):
			child.sendline(admin_password)
		else:
			break
	child.close()
	(LOG_DIR / f"{site}-create.log").write_text("".join(transcript) + child.before)
	if child.exitstatus != 0:
		raise RuntimeError(f"Site creation failed for {site}; see .sandbox/logs/{site}-create.log")


def install_app(site: str, app: str) -> None:
	log_path = LOG_DIR / f"{site}-{app}.log"
	result = subprocess.run(
		["bench", "--site", site, "install-app", app],
		cwd=BENCH,
		text=True,
		stdout=subprocess.PIPE,
		stderr=subprocess.STDOUT,
		check=False,
	)
	log_path.write_text(result.stdout)
	if result.returncode:
		raise RuntimeError(f"Installing {app} failed for {site}; see {log_path.relative_to(ROOT)}")


def main() -> None:
	if not SECRETS.is_file():
		raise SystemExit("Missing credentials; run scripts/prepare-local-credentials.py first.")
	credentials = json.loads(SECRETS.read_text())
	LOG_DIR.mkdir(parents=True, exist_ok=True)
	for site in SITES:
		if not (BENCH / "sites" / site / "site_config.json").is_file():
			create_site(
				site,
				credentials["mariadb_admin_user"],
				credentials["mariadb_admin_password"],
				credentials["sites"][site]["administrator_password"],
			)
		install_app(site, "erpnext")
		install_app(site, "abc360")
		print(f"Ready: {site}")


if __name__ == "__main__":
	main()
