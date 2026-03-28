#!/bin/bash
set -e

cd "$(dirname "$0")/.."

echo "Building Institute..."
npx vite build

echo ""
echo "Deploying to Vercel..."
vercel deploy --prod \
  -e VITE_SUPABASE_URL="https://cydzgjrvcclkigcizddc.supabase.co" \
  -e VITE_SUPABASE_ANON_KEY="sb_publishable_ra3_VhVU8bdSnJYHBxlZtw_RsZq6-FR"

echo ""
echo "Done! Next steps:"
echo "  1. vercel domains add institute.remide.xyz"
echo "  2. Add CNAME record: institute.remide.xyz → cname.vercel-dns.com"
