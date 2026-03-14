#!/bin/bash
# Push defuddle skill to GitHub
# Usage: ./push-to-github.sh <your-github-token>

TOKEN=$1

if [ -z "$TOKEN" ]; then
    echo "Usage: ./push-to-github.sh <your-github-token>"
    echo ""
    echo "To create a token:"
    echo "1. Go to https://github.com/settings/tokens"
    echo "2. Click 'Generate new token (classic)'"
    echo "3. Select 'repo' scope"
    echo "4. Copy the token"
    exit 1
fi

cd /root/.openclaw/workspace/skills/defuddle

# Configure git to use token
git remote set-url origin https://${TOKEN}@github.com/hjw21century/defuddleskill.git

# Push to GitHub
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to https://github.com/hjw21century/defuddleskill"
else
    echo ""
    echo "❌ Push failed"
fi