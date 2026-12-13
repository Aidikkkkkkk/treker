#!/usr/bin/env bash
set -e

PROJECT_DIR="$HOME/projects/treker"
APK_DIR="$PROJECT_DIR/android/app/build/outputs/apk/release"
OUT_DIR="$PROJECT_DIR/output"
ARCHS=("arm64-v8a" "armeabi-v7a")

mkdir -p "$OUT_DIR"

for ARCH in "${ARCHS[@]}"; do
  echo "=========================================="
  echo ">> Сборка под архитектуру: $ARCH"
  echo "=========================================="

  bash "$PROJECT_DIR/scripts/build-apk.sh" "$ARCH"
  cp "$APK_DIR/app-release.apk" "$OUT_DIR/treker-$ARCH.apk"
done

echo ">> Все 2 APK готовы в папке $OUT_DIR:"
ls -lh "$OUT_DIR"/*.apk
