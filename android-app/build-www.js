// Copies the web app from the repository root into www/ and adds native.js. The web files themselves are not changed.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(__dirname, 'www');
fs.rmSync(www, {recursive:true, force:true});
fs.mkdirSync(www);
for (const f of ['index.html', 'periodic.html', 'manifest.webmanifest', 'lib', 'icons'])
  fs.cpSync(path.join(root, f), path.join(www, f), {recursive:true});
fs.copyFileSync(path.join(__dirname, 'native/native.js'), path.join(www, 'native.js'));
const page = path.join(www, 'index.html');
const html = fs.readFileSync(page, 'utf8');
const end = html.lastIndexOf('</body>');
if (end < 0) throw new Error('no </body> in index.html');
fs.writeFileSync(page, html.slice(0, end) + '<script src="native.js"></script>\n' + html.slice(end));
