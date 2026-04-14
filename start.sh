#!/usr/bin/env bash
set -e

echo ""
echo " =========================================="
echo "  Learning Designer Automation"
echo "  AI-powered course development tool"
echo " =========================================="
echo ""

# Check for Node.js
if ! command -v node &>/dev/null; then
  echo " ERROR: Node.js is not installed."
  echo ""
  echo " Please install Node.js from: https://nodejs.org (LTS version)"
  echo " Then run this script again."
  echo ""
  exit 1
fi

echo " Node.js found: $(node --version)"
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo " Installing dependencies (first run only)..."
  npm install
  echo ""
  echo " Dependencies installed."
  echo ""
fi

# Build if needed
if [ ! -d ".next" ]; then
  echo " Building application (first run only)..."
  npm run build
  echo ""
  echo " Build complete."
  echo ""
fi

echo " Starting Learning Designer Automation..."
echo ""
echo " Opening browser at http://localhost:3000"
echo " To stop the app, press Ctrl+C"
echo ""

# Open browser in background after delay
(sleep 2 && open "http://localhost:3000" 2>/dev/null || xdg-open "http://localhost:3000" 2>/dev/null || true) &

npm run start
