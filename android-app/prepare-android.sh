#!/bin/sh
# Run after "npx cap add android": adds our native code, the app icon and the version number.
set -e
cd "$(dirname "$0")"
main=android/app/src/main
cp native/MainActivity.java native/KonkorNativePlugin.java "$main/java/com/armanj88/konkor/"
rm -rf "$main"/res/mipmap-anydpi-v26
for d in "$main"/res/mipmap-*; do
  cp ../icons/icon-192.png "$d/ic_launcher.png"
  cp ../icons/icon-192.png "$d/ic_launcher_round.png"
  rm -f "$d/ic_launcher_foreground.png"
done
sed -i "s/versionCode 1$/versionCode ${VERSION_CODE:-1}/" android/app/build.gradle
grep -q FileProvider "$main/AndroidManifest.xml"
grep -q cache-path "$main/res/xml/file_paths.xml"
