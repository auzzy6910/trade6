#!/bin/bash
echo "Installing server dependencies..."
cd server
npm install

echo "Building server..."
npm run build

echo "Build complete!"
