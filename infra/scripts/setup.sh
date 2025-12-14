#!/bin/bash

# YoyoMatch Setup Script
# This script sets up the development environment

set -e

echo "🚀 Setting up YoyoMatch..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Build shared package
echo "🔨 Building shared package..."
pnpm --filter @yoyomatch/shared build

# Copy environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please update .env with your configuration!"
fi

# Generate APP_KEY if not set
if grep -q "APP_KEY=your-32-character-secret-key" .env; then
    echo "🔑 Generating APP_KEY..."
    NEW_KEY=$(openssl rand -hex 16)
    sed -i '' "s/APP_KEY=your-32-character-secret-key/APP_KEY=$NEW_KEY/" .env 2>/dev/null || \
    sed -i "s/APP_KEY=your-32-character-secret-key/APP_KEY=$NEW_KEY/" .env
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Update .env with your Supabase and Stripe credentials"
echo "  2. Run 'pnpm dev' to start both frontend and backend"
echo "  3. Or run 'pnpm dev:backend' and 'pnpm dev:frontend' separately"
echo ""
echo "📚 Documentation:"
echo "  - Backend: http://localhost:3333"
echo "  - Frontend: http://localhost:3000"
