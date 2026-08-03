#!/bin/sh
# dispatcher.sh — what is next, from tasks/state.json alone.
cd "$(dirname "$0")/.." || exit 1
F="tasks/state.json"
[ ! -f "$F" ] && echo "no state file" && exit 1

python3 - "$F" <<'PY'
import json, sys
s = json.load(open(sys.argv[1]))
print(f"WAVE {s['wave']} — {s['change']} ({s['status']})")
print(f"TASK: {s['task']}")
if s.get("blocked"):
    print(f"BLOCKED: {s.get('blocked_reason')}")
    sys.exit(1)
print(f"NEXT: {s['next']}")
PY
