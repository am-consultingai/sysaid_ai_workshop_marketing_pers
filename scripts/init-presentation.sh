#!/usr/bin/env bash
#
# init-presentation.sh — turn THIS cloned template into a new presentation.
#
# Run it from inside a fresh clone of the template. It will:
#   1. Rename this local folder to <name> (the -n parameter).
#   2. Detach the local repo from the template remote (removes 'origin').
#   3. Create a new public GitHub repo named <name>, commit, and push.
#   4. Enable GitHub Pages (GitHub Actions source) so the deck deploys live.
#   5. Run npm install so the deck is ready (set SKIP_INSTALL=1 to skip).
#
# Because the folder gets renamed, your shell would be left in a path that no
# longer exists. A child process can't change your shell's directory, so to be
# dropped INTO the new folder automatically, SOURCE the script:
#
#     source ./scripts/init-presentation.sh -n my-talk      # lands you in ./my-talk
#
# Running it normally also works, but afterwards you must `cd` into the new
# folder yourself (the script prints the exact command):
#
#     ./scripts/init-presentation.sh -n my-talk
#
# The upstream template repo is never modified.
#
# Options:
#   -n <name>   New folder + repo name (required). Allowed: letters digits . _ -
#   -h          Show this help.
# Env:
#   GH_OWNER       account/org for the new repo (default: your gh login)
#   SKIP_INSTALL=1 skip npm install
#

# Detect whether we were sourced (so we can cd the caller's shell) or executed.
_ip_sourced=0
if [ -n "${BASH_SOURCE:-}" ] && [ "${BASH_SOURCE[0]}" != "${0}" ]; then _ip_sourced=1; fi

say()  { printf '\033[1;36m▸ %s\033[0m\n' "$*"; }
ok()   { printf '\033[1;32m✓ %s\033[0m\n' "$*"; }
err()  { printf '\033[1;31m✗ %s\033[0m\n' "$*" >&2; }

_ip_usage() {
  cat <<'EOF'
init-presentation.sh — turn this cloned template into a new presentation.

Recommended (lands you in the new folder):
  source ./scripts/init-presentation.sh -n <name>

Also works (you cd in afterwards):
  ./scripts/init-presentation.sh -n <name>

  -n <name>   New folder + repo name (required: letters, digits, . _ -)
  -h          Show this help.

Env: GH_OWNER overrides the new repo's account/org; SKIP_INSTALL=1 skips install.
EOF
}

# Set on success to the new folder's absolute path.
IP_NEWPATH=""

_ip_main() {
  # Restore the caller's shell options on return — keeps sourcing side-effect free.
  local _saved; _saved="$(set +o)"
  trap 'eval "$_saved"' RETURN
  # No `-e`: under set -e, a failed command would exit (kill) a sourcing shell.
  # Critical steps are guarded explicitly with `|| return 1` instead.
  set -uo pipefail
  OPTIND=1

  local NAME="" opt
  while getopts ":n:h" opt; do
    case "$opt" in
      n) NAME="$OPTARG" ;;
      h) _ip_usage; return 0 ;;
      \?) err "Unknown option: -$OPTARG"; _ip_usage; return 1 ;;
      :)  err "Option -$OPTARG requires an argument"; return 1 ;;
    esac
  done

  [ -n "$NAME" ] || { err "Missing required -n <name>"; _ip_usage; return 1; }
  [[ "$NAME" =~ ^[A-Za-z0-9._-]+$ ]] || { err "Invalid name '$NAME' (use letters, digits, . _ -)"; return 1; }

  local tool
  for tool in git gh npm; do
    command -v "$tool" >/dev/null 2>&1 || { err "'$tool' is not installed or not on PATH"; return 1; }
  done
  gh auth status >/dev/null 2>&1 || { err "GitHub CLI not authenticated. Run: gh auth login"; return 1; }

  local PROJECT_ROOT PARENT OLD OWNER
  PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || true)"
  [ -n "$PROJECT_ROOT" ] || { err "Not inside a git repository. Clone the template first, then run this from inside it."; return 1; }
  [ -d "$PROJECT_ROOT/src/deck-kit" ] || { err "This doesn't look like a template clone (no src/deck-kit/). Run from inside a cloned template."; return 1; }

  PARENT="$(dirname "$PROJECT_ROOT")"
  OLD="$(basename "$PROJECT_ROOT")"
  OWNER="${GH_OWNER:-$(gh api user --jq .login)}"

  # ---- 1. rename the local folder -------------------------------------------
  if [ "$OLD" != "$NAME" ]; then
    [ -e "$PARENT/$NAME" ] && { err "'$PARENT/$NAME' already exists"; return 1; }
    cd "$PARENT" || return 1
    mv "$OLD" "$NAME" || { err "Could not rename folder"; return 1; }
    cd "$PARENT/$NAME" || return 1
    ok "Renamed local folder: $OLD → $NAME"
  else
    cd "$PROJECT_ROOT" || return 1
    ok "Folder already named '$NAME'"
  fi
  IP_NEWPATH="$PARENT/$NAME"

  # ---- 2. detach from the template remote -----------------------------------
  if git remote get-url origin >/dev/null 2>&1; then
    git remote remove origin && ok "Detached from template remote (removed 'origin')"
  fi
  git branch -M main   # deploy workflow triggers on push to main

  # ---- 3. personalize + commit ----------------------------------------------
  npm pkg set name="$NAME" >/dev/null
  local TITLE; TITLE="$(printf '%s' "$NAME" | tr '_-' '  ')"
  sed -i "s|<title>.*</title>|<title>${TITLE} — AM Consulting</title>|" index.html
  git add -A
  git commit -q -m "Initialize presentation: $NAME (from template)" || { err "Commit failed"; return 1; }
  ok "Personalized package name + browser title, committed"

  # ---- 4. create remote repo, enable Pages, push ----------------------------
  say "Creating public GitHub repo $OWNER/$NAME"
  gh repo create "$OWNER/$NAME" --public --source=. --remote=origin \
    --description "AM Consulting presentation: $NAME" || { err "Repo creation failed"; return 1; }

  _ip_enable_pages() {
    gh api --silent -X POST "repos/$OWNER/$NAME/pages" -f build_type=workflow 2>/dev/null \
      || gh api --silent -X PUT "repos/$OWNER/$NAME/pages" -f build_type=workflow 2>/dev/null
  }

  say "Enabling GitHub Pages (GitHub Actions source)"
  local PAGES_OK=0
  _ip_enable_pages && PAGES_OK=1 || true

  say "Pushing to origin/main"
  git push -u origin main -q || { err "Push failed"; return 1; }

  if [ "$PAGES_OK" -ne 1 ]; then
    sleep 2
    if _ip_enable_pages; then
      PAGES_OK=1
      local RUN_ID; RUN_ID="$(gh run list --workflow deploy.yml -L 1 --json databaseId --jq '.[0].databaseId' 2>/dev/null || true)"
      if [ -n "${RUN_ID:-}" ]; then gh run rerun "$RUN_ID" >/dev/null 2>&1 || true
      else gh workflow run deploy.yml >/dev/null 2>&1 || true; fi
    fi
  fi

  # ---- 5. install dependencies ----------------------------------------------
  if [ "${SKIP_INSTALL:-0}" = "1" ]; then
    say "Skipping npm install (SKIP_INSTALL=1)"
  else
    say "Installing dependencies (npm install)"
    npm install --no-audit --no-fund || err "npm install failed — run it manually later"
    ok "Dependencies installed"
  fi

  # ---- summary --------------------------------------------------------------
  echo
  ok "Presentation '$NAME' is initialized."
  echo "   Folder : $IP_NEWPATH"
  echo "   Repo   : https://github.com/$OWNER/$NAME"
  if [ "$PAGES_OK" -eq 1 ]; then
    echo "   Live   : https://$OWNER.github.io/$NAME/   (first deploy ~1–2 min)"
  else
    err  "Pages not auto-enabled. Enable manually:"
    echo "            gh api -X POST repos/$OWNER/$NAME/pages -f build_type=workflow"
  fi
  return 0
}

_ip_main "$@"
_ip_status=$?

# Move into the new folder at the very end of the process.
if [ -n "$IP_NEWPATH" ]; then
  cd "$IP_NEWPATH" 2>/dev/null || true
fi

if [ "$_ip_sourced" -eq 1 ]; then
  # Sourced: the cd above persisted in your shell — you're now in the new folder.
  [ -n "$IP_NEWPATH" ] && [ "$_ip_status" -eq 0 ] && echo "   You are now in: $IP_NEWPATH"
  unset -f _ip_main _ip_usage _ip_enable_pages 2>/dev/null || true
  return "$_ip_status"
else
  # Executed: a child process can't change your shell's directory.
  if [ -n "$IP_NEWPATH" ] && [ "$_ip_status" -eq 0 ]; then
    echo
    echo "   This shell is still in the old (now-renamed) path. Enter the new folder:"
    echo "       cd \"$IP_NEWPATH\""
    echo "   (Tip: run 'source scripts/init-presentation.sh -n <name>' next time to land here automatically.)"
  fi
  exit "$_ip_status"
fi
