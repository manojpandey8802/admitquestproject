#!/bin/bash
set -e

echo "🚀 Frontend (Dev): Pulling latest changes"

# Fix PATH for Node.js (dynamic)
export PATH="$HOME/.nvm/versions/node/$(ls $HOME/.nvm/versions/node/ | sort -V | tail -n1)/bin:$HOME/.nvm/bin:$PATH"

# Try loading nvm if still not found
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js not found, trying to load nvm manually..."
  export NVM_DIR="$HOME/.nvm"
  [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
  nvm use node
fi

APP_DIR=/var/www/html/admitQuestFront/

if [ ! -d "$APP_DIR/.git" ]; then
  git clone -b development git@github.com:dev-sunstone/admitQuestFront.git "$APP_DIR"
else
  cd "$APP_DIR"
  git restore deploy-dev.sh
  git pull origin development
fi

cd "$APP_DIR"

# Show Node.js and npm versions
echo "Node.js version: $(node -v)"
echo "npm version: $(npm -v)"

# Install dependencies
npm install

# Build frontend
npm run build && echo "✅ Build success"

export NODE_ENV=development

# Check if PM2 process exists
if pm2 list | grep -q 'frontend'; then
  echo "♻️  Restarting existing PM2 process: frontend"
  pm2 restart frontend --update-env
else
  echo "🚀 Starting new PM2 process: frontend"
  pm2 start "npm run start" --name frontend --env development
fi

pm2 save

echo "✅ Frontend running on http://localhost:4000"
