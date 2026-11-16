const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={window:{}};vm.runInNewContext(fs.readFileSync('docs/data.js','utf8'),c);const d=c.window.TRIP_DATA;
assert.equal(d.days.length,5);assert.equal(d.days[0].date,'2026-12-28');assert.equal(d.days.at(-1).date,'2027-01-01');
for (const day of d.days){assert.ok(day.events.length);for(const e of day.events){assert.ok(/^\d{2}:\d{2}$/.test(e.start));assert.ok(Array.isArray(e.details));assert.ok(Array.isArray(e.alternative));}}
assert.ok(d.days[2].events.some(e=>e.title.includes('차모로')));
assert.ok(d.days[4].events.some(e=>e.time==='05:40'));assert.ok(d.days[4].events.some(e=>e.time==='09:30'));
const html=fs.readFileSync('docs/index.html','utf8');
for(const s of ['10:00 ~ 11:00','15:30 ~ 16:30','연말 운영 재확인','프런트에서 좌석 예약','해변만 따라','체크는 이 기기에만'])assert.ok(html.includes(s),s);
for(const pattern of [/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,/(?:확인|예약)\s*(?:번호|#)\s*[:#]?\s*\d+/,/\b\d{3}-\d{10}\b/])assert.ok(!pattern.test([html,JSON.stringify(d)].join('')),'private identifier pattern');
const checks=[...html.matchAll(/data-check="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(checks).size,checks.length);
assert.equal(checks.length,14);assert.ok(html.includes('noindex,nofollow,noarchive'));
console.log(JSON.stringify({passed:true,days:d.days.length,events:d.days.reduce((n,x)=>n+x.events.length,0),alternatives:d.alternatives.length,checklist:checks.length,privacy:true}));
