#!/bin/sh
# status.sh — the horizon, derived from tasks/state.json and tasks/session.log.
# Two renderings of one source: the board never stores what state.json holds.
cd "$(dirname "$0")" || exit 1

echo "── board ────────────────────────────────────────"
python3 - tasks/state.json <<'PY'
import json, sys
s = json.load(open(sys.argv[1]))
print(f"wave      {s['wave']}")
print(f"change    {s['change']}")
print(f"task      {s['task']}")
print(f"status    {s['status']}")
for k, v in s.get("gates", {}).items():
    print(f"gate      {k}: {v}")
if s.get("blocked"):
    print(f"BLOCKED   {s.get('blocked_reason')}")
print(f"next      {s['next']}")
PY

echo
echo "── recent session.log ───────────────────────────"
tail -4 tasks/session.log 2>/dev/null || echo "(no sessions yet)"
