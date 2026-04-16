#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  deploy.sh  —  Vercel deployment helper for Md Afzal's Portfolio
#  Usage:
#    ./deploy.sh          → preview deployment
#    ./deploy.sh --prod   → production deployment
# ─────────────────────────────────────────────────────────────

set -e  # exit on any error

# ── Colors ──────────────────────────────────────────────────
GOLD='\033[0;33m'
GREEN='\033[0;32m'
RED='\033[0;31m'
CYAN='\033[0;36m'
RESET='\033[0m'
BOLD='\033[1m'

# ── Banner ───────────────────────────────────────────────────
echo ""
echo -e "${GOLD}${BOLD}  ╔══════════════════════════════════════════╗${RESET}"
echo -e "${GOLD}${BOLD}  ║   Md Afzal Portfolio — Vercel Deploy     ║${RESET}"
echo -e "${GOLD}${BOLD}  ╚══════════════════════════════════════════╝${RESET}"
echo ""

# ── Check for Vercel CLI ─────────────────────────────────────
if ! command -v vercel &> /dev/null; then
  echo -e "${CYAN}[INFO]${RESET} Vercel CLI not found. Installing globally..."
  npm install -g vercel
  echo -e "${GREEN}[✔]${RESET} Vercel CLI installed."
fi

# ── Check Node / npm ─────────────────────────────────────────
echo -e "${CYAN}[INFO]${RESET} Node: $(node --version)  |  npm: $(npm --version)"

# ── Install dependencies ─────────────────────────────────────
echo ""
echo -e "${CYAN}[1/3]${RESET} Installing dependencies..."
npm install
echo -e "${GREEN}[✔]${RESET} Dependencies ready."

# ── Build ────────────────────────────────────────────────────
echo ""
echo -e "${CYAN}[2/3]${RESET} Building production bundle..."
npm run build
echo -e "${GREEN}[✔]${RESET} Build complete → dist/"

# ── Deploy ───────────────────────────────────────────────────
echo ""
echo -e "${CYAN}[3/3]${RESET} Deploying to Vercel..."

if [[ "$1" == "--prod" ]]; then
  echo -e "${GOLD}  → Production deployment${RESET}"
  vercel --prod
else
  echo -e "${GOLD}  → Preview deployment (pass --prod for production)${RESET}"
  vercel
fi

echo ""
echo -e "${GREEN}${BOLD}  [✔] Deployment complete!${RESET}"
echo ""
