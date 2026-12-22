# Phase 1 sandbox setup

## Pinned source baseline

The sandbox uses the ERPNext/Frappe v15 release branches at these exact commits:

| App | Release branch | Commit | Upstream release |
| --- | --- | --- | --- |
| Frappe | `version-15` | `c8cb10b3f5b5a557302a832a7a104363bd3db58c` | 15.131.1 |
| ERPNext | `version-15` | `cd8b39d3787f17594137fa5a09a24ccd09989d6a` | 15.129.3 |
| India Compliance | `version-15` | `1635ae9d4f35f7577bf882a04a6fdd8e46ef03f8` | 15.34.0 |

The Frappe and ERPNext source trees are checked out detached at these commits. India Compliance is checked out on `version-15`. Record any future version change here before updating the sandbox.

## Local environment

- Debian 13, Python 3.13.5, Node.js 20.19.2, Yarn 1.22.22, Bench 5.32.0.
- Runtime lives under ignored `.sandbox/bench/frappe-bench/`.
- Local source clones live under ignored `.sandbox/sources/`.
- Credentials and runtime logs live in owner-only, ignored `.sandbox/secrets/` and `.sandbox/logs/` directories.
- The Bench and ERPNext app dependencies/assets have been initialized. The ABC app is linked into the Bench and its Python package is installed in the Bench virtual environment.
- MariaDB 11.8.9, Redis 8.0.2, and MariaDB development headers are installed; both services are active. Frappe's v15 installation guide lists MariaDB 10.6.6+ and Redis 6 as prerequisites, while the v15 code warns that MariaDB versions above 10.8 have not been tested. The local MariaDB version therefore carries a compatibility caveat.
- Both `abc360-dev.local` and `abc360-staging.local` are installed with Frappe, ERPNext, `abc360`, and India Compliance. The development site has `allow_tests` enabled; Frappe v15 tests run against the selected site database, so use only disposable development data for test runs.
- Both site names map to `127.0.0.1` in `/etc/hosts`, so each site can be opened by its own hostname.
- Both sites use the ABC 360 application name and supplied logo on login, the loading splash, and the Desk navbar. The ABC app bundles Lato and the logo-matched green `#047A0C`, lime `#86C504`, gold `#FFD98A`, and white `#FFFFFF` theme for the Desk and login view.
- Generated site/database credentials are in owner-only `.sandbox/secrets/credentials.json`. Bench logs and database/file backups are in ignored `.sandbox/` paths.
- Initial database, public-file, private-file, and site-config backups exist for both sites. The user's cron has a six-hour compressed backup job with files for all Bench sites.

## Version control

- Commit ABC-owned app code, docs, scripts, and source assets in this repository.
- Keep Bench runtime, site databases/configuration, credentials, logs, and backups out of Git; `.gitignore` excludes `.sandbox/` and generated files.
- Keep Frappe, ERPNext, and India Compliance in their own upstream Git checkouts under the ignored Bench runtime. Record branch and commit/version changes in this document before updating them.
- Use a short-lived feature branch for each implementation slice, make focused commits, and merge to `main` after review and the relevant development-site checks. Keep staging for integrated verification.

## Host prerequisites to finish site setup

Install the Frappe v15 prerequisites for Debian from the official installation guide, including MariaDB 10.6.6+, Redis 6, MariaDB development headers, Node.js 18+, and Yarn 1.22+. Current Node and Yarn meet the listed minimums. Keep MariaDB and Redis bound to local interfaces for this development sandbox.

To rebuild the isolated sites on another machine, prepare a local MariaDB admin account and random site passwords without putting secrets in Git or command arguments:

```bash
./scripts/prepare-local-credentials.py
sudo mariadb < .sandbox/secrets/create_mariadb_admin.sql
./scripts/create-sandbox-sites.py
```

Do not put site passwords or database credentials in Git, command history, or this document. Before loading business data, confirm backups include both database and private/public files and perform a restore into an isolated site.

## Runtime commands

From `.sandbox/bench/frappe-bench/`, use `bench start` for local development. Open `http://abc360-dev.local:8000` or `http://abc360-staging.local:8000` to select a site by hostname. For a new machine, run `scripts/map-local-hosts.sh`. Keep the two site databases and files separate. The current backups are local only; add a protected off-device copy and perform a restore drill before using business data. A local development site is not a production hosting or recovery plan.
