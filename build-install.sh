#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

if [ -d .git ]; then
    if git remote get-url upstream >/dev/null 2>&1; then
        _BRANCH=$(git branch --show-current 2>/dev/null)
        [ -z "$_BRANCH" ] && _BRANCH="main"
        git pull --ff-only origin "$_BRANCH" 2>/dev/null || true
    else
        git pull --ff-only 2>/dev/null || true
    fi
fi

rm -rf dist
rm -f "$HOME/prj/util/bin/markit"

npm install
npm run build

mkdir -p "$HOME/prj/util/bin"
printf '%s\n' '#!/usr/bin/env bash' "exec node \"$PWD/dist/main.js\" \"\$@\"" > "$HOME/prj/util/bin/markit"
chmod +x "$HOME/prj/util/bin/markit"

echo "Installed: $("$HOME/prj/util/bin/markit" --version 2>/dev/null || echo 'markit')"
