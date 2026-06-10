#!/usr/bin/env bash
set -e

echo "Starting Full Stack JS Challenge..."
docker compose up --build

echo ""
echo "App running:"
echo "  Frontend -> http://localhost:8080"
echo "  API      -> http://localhost:3000"
