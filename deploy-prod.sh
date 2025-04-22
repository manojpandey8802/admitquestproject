#!/bin/bash
set -e

echo "🚀 Frontend: Pulling latest changes"

APP_DIR=~/apps/frontend

if [ ! -d "$APP_DIR/.git" ]; then
  git clone git@github.com:dev-sunstone/admitquestfront.git "$APP_DIR"
else
  cd "$APP_DIR"
  git restore deploy-prod.sh
  git pull origin main
fi

cd "$APP_DIR"

npm install
npm run build

echo "✅ Build success" 

pm2 start "npm run start" --name frontend --env production || pm2 restart frontend
pm2 save

echo "✅ Frontend running on http://localhost:4000"