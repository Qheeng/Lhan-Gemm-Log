#!/bin/sh
# Push apps-script/Code.gs to Google Apps Script and update the live web app (same URL).
# One-time setup: see README notes in the chat: `npx @google/clasp login`, then create apps-script/.clasp.json with your scriptId.
set -e
cd "$(dirname "$0")"
DEPLOY_ID=$(grep -o 'macros/s/[A-Za-z0-9_-]*' ../config.js | head -1 | cut -d/ -f3)
npx --yes @google/clasp push -f
npx --yes @google/clasp deploy -i "$DEPLOY_ID" -d "${1:-update}"
