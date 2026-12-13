# نسخه‌ی اندروید

همون برنامه‌ی وب، بسته‌بندی‌شده با Capacitor. فایل‌های وب ریشه‌ی مخزن تغییری نمی‌کنن.

- ساخت APK: تب Actions، گردش‌کار «Android APK»، بخش Artifacts.
- امضا: دو secret به اسم‌های `ANDROID_KEYSTORE_BASE64` و `ANDROID_KEYSTORE_PASSWORD`.
- بعد از تغییر برنامه‌ی وب: `master` رو در شاخه‌ی `android-app` ادغام کن تا APK جدید ساخته بشه.
- برگشت به قبل: این شاخه رو پاک کن. شاخه‌ی `master` و سایت دست‌نخورده‌ان.
