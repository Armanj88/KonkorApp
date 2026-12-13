/* Android-only helpers: things a browser does by itself but an app's WebView does not. */
(() => {
  const C = window.Capacitor;
  if (!C || !C.isNativePlatform()) return;
  const {Filesystem, App, KonkorNative} = C.Plugins;

  const style = document.createElement('style');
  style.textContent = '#keep{display:none!important}';
  document.head.appendChild(style);

  const base64 = blob => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(',')[1] || '');
    r.onerror = () => rej(r.error);
    r.readAsDataURL(blob);
  });
  // written in pieces so a large backup doesn't run out of memory
  async function toCache(blob, name){
    const STEP = 3 * 256 * 1024;
    const file = {path:name, directory:'CACHE'};
    await Filesystem.writeFile({...file, data:''});
    for (let i = 0; i < blob.size; i += STEP) await Filesystem.appendFile({...file, data:await base64(blob.slice(i, i + STEP))});
    return (await Filesystem.getUri(file)).uri;
  }
  const fail = msg => window.note && window.note(msg, 8000);

  // PDF export
  window.print = () => {
    KonkorNative.print({name:document.title}).catch(() => fail('ساخت PDF انجام نشد.'))
      .finally(() => window.dispatchEvent(new Event('afterprint')));
  };

  // PDF attachments open in the phone's PDF reader; downloads go to the Downloads folder
  document.addEventListener('click', async e => {
    const a = e.target.closest && e.target.closest('a[data-act="pdf"], a[download]');
    if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    try {
      if (a.hasAttribute('download')) {
        const name = a.download;
        const blob = await (await fetch(a.href)).blob();
        await KonkorNative.save({uri:await toCache(blob, name), name, mime:'application/zip'});
        fail('در پوشه‌ی Downloads ذخیره شد: ' + name);
      } else {
        const url = await window.ensurePathUrl(a.dataset.path);
        if (!url) return fail('این فایل هنوز روی دستگاه دانلود نشده.');
        const blob = await (await fetch(url)).blob();
        await KonkorNative.open({uri:await toCache(blob, a.dataset.path.split('/').pop()), mime:'application/pdf'});
      }
    } catch(err) {
      fail(a.hasAttribute('download') ? 'ذخیره‌ی فایل انجام نشد.' : 'فایل باز نشد. یه برنامه‌ی PDF‌خوان روی گوشی نصب کن.');
    }
  }, true);

  // Back button: close whatever is open, otherwise leave the app
  App.addListener('backButton', () => {
    const open = ['lightbox', 'tback', 'back', 'xback'].some(id => { const el = document.getElementById(id); return el && !el.hidden; });
    if (open) document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'}));
    else App.minimizeApp();
  });
})();
