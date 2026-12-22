#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SANDBOX="$ROOT/.sandbox"
SOURCES="$SANDBOX/sources"
BENCH="$SANDBOX/bench/frappe-bench"
PYTHON_BIN="${PYTHON_BIN:-$(command -v python3.13 || true)}"
FRAPPE_COMMIT="c8cb10b3f5b5a557302a832a7a104363bd3db58c"
ERPNEXT_COMMIT="cd8b39d3787f17594137fa5a09a24ccd09989d6a"

if [[ -z "$PYTHON_BIN" ]]; then
	printf 'Python 3.13 is required for this pinned v15 sandbox.\n' >&2
	exit 1
fi

if ! command -v bench >/dev/null || ! command -v yarn >/dev/null; then
	printf 'Install Bench and Yarn 1.22+ before bootstrapping.\n' >&2
	exit 1
fi

if ! command -v redis-server >/dev/null || ! command -v mariadb >/dev/null || [[ ! -x /usr/sbin/mariadbd ]]; then
	printf 'Install local Redis and MariaDB server prerequisites first. See docs/sandbox-setup.md.\n' >&2
	exit 1
fi

mkdir -p "$SOURCES" "$(dirname "$BENCH")"

checkout_pinned() {
	local url="$1"
	local path="$2"
	local commit="$3"
	if [[ ! -d "$path/.git" ]]; then
		git clone --filter=blob:none --single-branch --branch version-15 "$url" "$path"
	fi
	git -C "$path" fetch --filter=blob:none origin "$commit"
	git -C "$path" checkout --detach "$commit"
}

checkout_pinned https://github.com/frappe/frappe.git "$SOURCES/frappe" "$FRAPPE_COMMIT"
checkout_pinned https://github.com/frappe/erpnext.git "$SOURCES/erpnext" "$ERPNEXT_COMMIT"

if [[ ! -d "$BENCH/apps/frappe" ]]; then
	bench init --python "$PYTHON_BIN" --frappe-path "$SOURCES/frappe" --dev "$BENCH"
elif [[ ! -f "$BENCH/Procfile" || ! -f "$BENCH/config/redis_cache.conf" ]]; then
	bench init --ignore-exist --python "$PYTHON_BIN" --frappe-path "$SOURCES/frappe" --dev "$BENCH"
fi

if [[ ! -d "$BENCH/apps/erpnext" ]]; then
	(cd "$BENCH" && bench get-app "$SOURCES/erpnext")
fi

if [[ ! -e "$BENCH/apps/abc360" ]]; then
	ln -s "$ROOT/abc360" "$BENCH/apps/abc360"
fi

if ! grep -qx abc360 "$BENCH/sites/apps.txt"; then
	printf 'abc360\n' >> "$BENCH/sites/apps.txt"
fi

uv pip install -e "$ROOT/abc360" --python "$BENCH/env/bin/python"

printf 'Pinned sources and apps prepared in %s\n' "$BENCH"
printf 'Create abc360-dev.local and abc360-staging.local per docs/sandbox-setup.md.\n'
