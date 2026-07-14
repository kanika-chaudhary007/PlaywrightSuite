#!/bin/bash

# Setup script to create environment files from template

echo "🚀 Setting up environment configuration files..."

# Check if env.template exists
if [ ! -f "env.template" ]; then
    echo "❌ Error: env.template file not found!"
    exit 1
fi

# Create .env.dev if it doesn't exist
if [ ! -f ".env.dev" ]; then
    cp env.template .env.dev
    echo "✅ Created .env.dev"
else
    echo "ℹ️  .env.dev already exists, skipping..."
fi

# Create .env.staging if it doesn't exist
if [ ! -f ".env.staging" ]; then
    cp env.template .env.staging
    # Update staging-specific values
    sed -i '' 's/ENV=dev/ENV=staging/' .env.staging
    sed -i '' 's/BROWSERS=chromium/BROWSERS=chromium,firefox,webkit/' .env.staging
    sed -i '' 's/RETRIES=0/RETRIES=1/' .env.staging
    echo "✅ Created .env.staging"
else
    echo "ℹ️  .env.staging already exists, skipping..."
fi

# Create .env.prod if it doesn't exist
if [ ! -f ".env.prod" ]; then
    cp env.template .env.prod
    # Update production-specific values
    sed -i '' 's/ENV=dev/ENV=prod/' .env.prod
    sed -i '' 's/BROWSERS=chromium/BROWSERS=chromium,firefox,webkit/' .env.prod
    sed -i '' 's/HEADLESS=false/HEADLESS=true/' .env.prod
    sed -i '' 's/RETRIES=0/RETRIES=2/' .env.prod
    sed -i '' 's/WORKERS=/WORKERS=2/' .env.prod
    sed -i '' 's/TEST_TIMEOUT=120000/TEST_TIMEOUT=180000/' .env.prod
    echo "✅ Created .env.prod"
else
    echo "ℹ️  .env.prod already exists, skipping..."
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Review and update the .env.* files with your specific values"
echo "2. Run tests with: npm run test:dev, npm run test:staging, or npm run test:prod"
echo ""

