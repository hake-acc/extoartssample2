#!/bin/bash
set -e

# Build the Vite app (VERCEL env var is set automatically by Vercel's builder)
pnpm --filter @workspace/extoarts run build

# Use Vercel Build Output API v3 — always found, bypasses outputDirectory detection
mkdir -p .vercel/output/static

# Move built files into the static output dir
cp -r public/* .vercel/output/static/

# Write routing config for SPA (client-side routing)
cat > .vercel/output/config.json << 'VCFG'
{
  "version": 3,
  "routes": [
    { "handle": "filesystem" },
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}
VCFG

echo "Vercel build output ready at .vercel/output/"
