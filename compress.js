const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const buildDir = path.join(__dirname, 'build');
const indexFile = path.join(buildDir, 'index.html');
const html = fs.readFileSync(indexFile, 'utf8');

const script = html.match(/<script defer.+?<\/script>/)[0];
const scriptSrc = script.match(/src="(.+?)"/)[1];
const jsFile = path.join(buildDir, scriptSrc);
const jsOutputFilePath = jsFile + '.gz';

fs.writeFileSync(jsOutputFilePath, zlib.gzipSync(fs.readFileSync(jsFile), { level: 9 }));
fs.rmSync(jsFile, { force: true });
fs.rmSync(jsFile + '.map', { force: true });
fs.rmSync(jsFile + '.LICENSE.txt', { force: true });

const cssSrc = html.match(/<link href="(.+?)" rel/)[1];
const cssFile = path.join(buildDir, cssSrc);
const cssOutputFilePath = cssFile + '.gz';

fs.writeFileSync(cssOutputFilePath, zlib.gzipSync(fs.readFileSync(cssFile), { level: 9 }));
fs.rmSync(cssFile, { force: true });
fs.rmSync(cssFile + '.map', { force: true });

let modifiedData = html;
modifiedData = modifiedData.replace(/<script defer="defer" src="(\/static\/js\/main[^"]*)"><\/script>/, '');
modifiedData = modifiedData.replace(/<link href="(\/static\/css\/main[^"]*)" rel="stylesheet">/, '');
modifiedData = modifiedData.replace('styles.css', cssSrc);
modifiedData = modifiedData.replace('script.js', scriptSrc);

fs.writeFileSync(indexFile, modifiedData, 'utf8');
fs.writeFileSync(`${indexFile}.gz`, zlib.gzipSync(modifiedData, { level: 9 }));
fs.rmSync(indexFile, { force: true });

fs.rmSync(path.join(buildDir, 'static', 'media'), { recursive: true, force: true });
fs.rmSync(path.join(buildDir, 'asset-manifest.json'), { force: true });

console.log('Done!');