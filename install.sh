#!/bin/bash
# Defuddle Skill Installation Script

set -e

echo "Installing Defuddle Skill..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js first: https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ npm found: $(npm --version)"

# Install defuddle globally
echo ""
echo "Installing defuddle..."
npm install -g defuddle

echo ""
echo "✅ Defuddle Skill installed successfully!"
echo ""
echo "Usage examples:"
echo "  defuddle parse https://example.com/article --markdown"
echo "  defuddle parse https://example.com/article --json"
echo "  defuddle parse https://example.com/article --property title"
echo ""
echo "For more info: defuddle --help"