const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const c={window:{}};vm.runInNewContext(fs.readFileSync('docs/photos.js','utf8'),c);const days=c.window.TRIP_PHOTOS.days;
assert.deepEqual(Object.keys(days),['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01']);
assert.equal(new Set(Object.values(days).map(x=>x.src)).size,5,'every date needs its own photograph');
const manifest=JSON.parse(fs.readFileSync('PHOTO_SOURCES.json','utf8'));
const hashes=[];for(const photo of Object.values(days)){assert.ok(photo.alt.length>10);const file='docs/'+photo.src.replace('./','');assert.ok(fs.existsSync(file));const h=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');hashes.push(h);const m=manifest.find(x=>x.file===file);assert.ok(m);assert.equal(m.sha256,h);assert.ok(m.page.startsWith('https://commons.wikimedia.org/'));assert.ok(m.license==='Public domain'||m.license.startsWith('CC BY'));}
assert.equal(new Set(hashes).size,5,'renaming the same image is not a fix');
const html=fs.readFileSync('docs/index.html','utf8');assert.ok(html.includes('id="photo-credits"'));assert.ok(html.includes('creativecommons.org/licenses/by/4.0'));assert.ok(html.includes('creativecommons.org/licenses/by/2.0'));
console.log(JSON.stringify({passed:true,days:5,distinctPhotos:5,sourceHashesVerified:true,attribution:true}));
