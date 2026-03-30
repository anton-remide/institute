#!/usr/bin/env bash
# Push collaboration branches to GitHub/GitLab (run once after creating an empty repo).
# Usage:
#   ./scripts/publish-collab-remote.sh 'https://github.com/ORG/REPO.git'
#   # or
#   export GIT_REMOTE_URL='git@github.com:ORG/REPO.git'
#   ./scripts/publish-collab-remote.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

URL="${1:-${GIT_REMOTE_URL:-}}"
if [[ -z "$URL" ]]; then
  echo "Usage: $0 <git-remote-url>" >&2
  echo "   or: GIT_REMOTE_URL=<url> $0" >&2
  exit 1
fi

if git remote get-url origin &>/dev/null; then
  git remote set-url origin "$URL"
else
  git remote add origin "$URL"
fi

echo "Pushing branches to origin ($URL) …"
git push -u origin collab/institute-tracker
git push -u origin feat/institute-tracker-map-datatable || true
echo "Done. Collaborators: git clone \"$URL\" && cd \$(basename \"\$URL\" .git) && git checkout collab/institute-tracker && pnpm install"
