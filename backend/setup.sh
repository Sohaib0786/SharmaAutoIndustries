#!/usr/bin/env bash
# Builds a runnable Laravel API: creates a fresh Laravel app and overlays Sharma Auto code on it.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
TARGET="${1:-$HERE/../api}"
composer create-project laravel/laravel "$TARGET" --prefer-dist
cp -R "$HERE/app" "$HERE/bootstrap" "$HERE/config" "$HERE/database" "$HERE/routes" "$TARGET/"
cp "$HERE/.env.example" "$TARGET/.env"
cd "$TARGET"
composer require laravel/sanctum
php artisan install:api --no-interaction || true
# install:api rewrites routes/api.php & bootstrap/app.php – restore ours
cp "$HERE/routes/api.php" routes/api.php
cp "$HERE/bootstrap/app.php" bootstrap/app.php
php artisan key:generate
echo "Now create the MySQL database 'sharma_auto', edit $TARGET/.env, then run:"
echo "  cd $TARGET && php artisan migrate --seed && php artisan serve"
