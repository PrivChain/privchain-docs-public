#!/usr/bin/env bash
set -euo pipefail

fail=0

while IFS= read -r -d '' file; do
  if ! awk 'NR<=12{if($0 ~ /^visibility:[[:space:]]*public-pre-release$/){found=1}} END{exit(found?0:1)}' "$file"; then
    echo "Missing or invalid visibility tag in $file" >&2
    fail=1
  fi

  if ! awk 'NR<=12{if($0 ~ /^release_stage:[[:space:]]*pre-release$/){found=1}} END{exit(found?0:1)}' "$file"; then
    echo "Missing or invalid release_stage tag in $file" >&2
    fail=1
  fi
done < <(find docs -type f -name '*.md' -print0)

if rg -n '^visibility:[[:space:]]*internal$' docs >/dev/null; then
  echo "Internal visibility tag found under docs/ (public path)." >&2
  fail=1
fi

if [ "$fail" -ne 0 ]; then
  exit 1
fi

echo "Visibility policy check passed."
