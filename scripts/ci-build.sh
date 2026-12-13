#!/usr/bin/env bash
set -e

# Always resolve paths relative to the repository root
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APK_DIR="$PROJECT_DIR/android/app/build/outputs/apk/release"
OUT_DIR="$PROJECT_DIR/output"
ARCHS=("arm64-v8a" "armeabi-v7a")

cd "$PROJECT_DIR"

echo ">> 1. Installing dependencies..."
npm ci

echo ">> 2. Generating fresh android/ folder..."
npx expo prebuild --platform android --clean

echo ">> 3. Restoring release keystore from secret..."
echo "$ANDROID_KEYSTORE_BASE64" | base64 -d > "$PROJECT_DIR/android/app/release.keystore"

echo ">> 4. Configuring Gradle memory and signing properties..."
GRADLE_PROPS="$PROJECT_DIR/android/gradle.properties"
grep -q "^org.gradle.jvmargs" "$GRADLE_PROPS" \
  && sed -i "s|^org.gradle.jvmargs=.*|org.gradle.jvmargs=-Xmx4g -XX:MaxMetaspaceSize=1g|" "$GRADLE_PROPS" \
  || echo "org.gradle.jvmargs=-Xmx4g -XX:MaxMetaspaceSize=1g" >> "$GRADLE_PROPS"

cat <<EOF >> "$GRADLE_PROPS"
MYAPP_UPLOAD_STORE_FILE=release.keystore
MYAPP_UPLOAD_KEY_ALIAS=$KEY_ALIAS
MYAPP_UPLOAD_STORE_PASSWORD=$KEYSTORE_PASSWORD
MYAPP_UPLOAD_KEY_PASSWORD=$KEY_PASSWORD
EOF

echo ">> 5. Ensuring android/app/build.gradle uses release signing..."
node -e '
const fs = require("fs");
const path = "android/app/build.gradle";
let gradle = fs.readFileSync(path, "utf8");
if (!gradle.includes("signingConfigs.release")) {
  gradle = gradle.replace(
    /signingConfigs\s*\{/,
    `signingConfigs {
        release {
            if (project.hasProperty("MYAPP_UPLOAD_STORE_FILE")) {
                storeFile file(MYAPP_UPLOAD_STORE_FILE)
                storePassword MYAPP_UPLOAD_STORE_PASSWORD
                keyAlias MYAPP_UPLOAD_KEY_ALIAS
                keyPassword MYAPP_UPLOAD_KEY_PASSWORD
            }
        }`
  );
  gradle = gradle.replace(
    /(release\s*\{[\s\S]*?)signingConfig\s+signingConfigs\.debug/,
    "$1signingConfig signingConfigs.release"
  );
  fs.writeFileSync(path, gradle);
}
'

echo ">> 6. Building signed APKs for both architectures..."
mkdir -p "$OUT_DIR"

for ARCH in "${ARCHS[@]}"; do
  echo "=========================================="
  echo ">> Building APK: $ARCH"
  echo "=========================================="
  (cd "$PROJECT_DIR/android" && ./gradlew assembleRelease -PreactNativeArchitectures="$ARCH")
  cp "$APK_DIR/app-release.apk" "$OUT_DIR/treker-$ARCH.apk"
done

echo ">> Build complete:"
ls -lh "$OUT_DIR"/*.apk
