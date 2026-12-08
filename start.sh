#!/bin/sh
# Starts NousGate in a container. Settings come from environment variables, so the AI key never sits in the repo or image.
set -e
cd /app/backend

# Data lives on a volume when DATA_DIR is set (Railway: mount the volume at /data and set DATA_DIR=/data),
# so accounts and progress survive redeploys.
if [ -n "$DATA_DIR" ] && [ ! -L data ]; then   # not yet linked: a fresh container (a restart keeps the link)
  mkdir -p "$DATA_DIR"
  cp -rn data/. "$DATA_DIR"/                         # first start: users and progress files, never overwritten later
  for f in game_rules.txt lessons.txt questions.txt shop_items.txt; do cp data/$f "$DATA_DIR"/$f; done   # course content follows each deploy
  rm -rf data && ln -s "$DATA_DIR" data
fi

{
  echo "PORT=${PORT:-8081}"
  echo "HOST=0.0.0.0"
  echo "SITE_DIR=.."
  if [ -n "$API_KEY" ]; then echo "API_KEY=$API_KEY"; fi
  if [ -n "$API_URL" ]; then echo "API_URL=$API_URL"; fi
  if [ -n "$MODEL" ]; then echo "MODEL=$MODEL"; fi
} > config.txt

# The app also has a text menu on standard input; keep it open and idle so the server keeps running.
tail -f /dev/null | exec java -cp out core.Main
