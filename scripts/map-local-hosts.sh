#!/usr/bin/env bash
set -euo pipefail

sudo sh -c '
for host in abc360-dev.local abc360-staging.local; do
	if ! grep -qE "(^|[[:space:]])${host}([[:space:]]|$)" /etc/hosts; then
		printf "127.0.0.1 %s\\n" "$host" >> /etc/hosts
	fi
done
'
