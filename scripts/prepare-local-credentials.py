#!/usr/bin/env python3
"""Create owner-only credentials and SQL for the local sandbox database user."""

from __future__ import annotations

import json
import os
import secrets
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SECRET_DIR = ROOT / ".sandbox/secrets"
CREDENTIALS = SECRET_DIR / "credentials.json"
SQL_FILE = SECRET_DIR / "create_mariadb_admin.sql"
SITES = ("abc360-dev.local", "abc360-staging.local")


def main() -> None:
	SECRET_DIR.mkdir(parents=True, exist_ok=True, mode=0o700)
	os.chmod(SECRET_DIR, 0o700)
	if CREDENTIALS.exists():
		credentials = json.loads(CREDENTIALS.read_text())
	else:
		credentials = {
			"mariadb_admin_user": "abc360_bench",
			"mariadb_admin_password": secrets.token_urlsafe(36),
			"sites": {
				site: {"administrator_password": secrets.token_urlsafe(36)} for site in SITES
			},
		}
		CREDENTIALS.write_text(json.dumps(credentials, indent=2) + "\n")
		os.chmod(CREDENTIALS, 0o600)

	user = credentials["mariadb_admin_user"].replace("'", "''")
	password = credentials["mariadb_admin_password"].replace("'", "''")
	SQL_FILE.write_text(
		f"CREATE USER IF NOT EXISTS '{user}'@'localhost' IDENTIFIED BY '{password}';\n"
		f"ALTER USER '{user}'@'localhost' IDENTIFIED BY '{password}';\n"
		f"GRANT ALL PRIVILEGES ON *.* TO '{user}'@'localhost' WITH GRANT OPTION;\n"
		"FLUSH PRIVILEGES;\n"
	)
	os.chmod(SQL_FILE, 0o600)
	print(f"Created owner-only local credentials in {CREDENTIALS.relative_to(ROOT)}")
	print(f"Run: sudo mariadb < {SQL_FILE.relative_to(ROOT)}")


if __name__ == "__main__":
	main()
