import subprocess, pathlib, re, json, os
ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/'artifacts';OUT.mkdir(exist_ok=True)
DOCS=ROOT/'docs'
(DOCS/'qa.html').write_text((DOCS/'index.html').read_text().replace('</body>','<script defer src="./qa.js"></script></body>'))
TEST=(ROOT/'tests/browser_checks.js').read_text()
(DOCS/'qa.js').write_text("addEventListener('load',async()=>{let r;try{r=await Promise.race(["+TEST+",new Promise((_,reject)=>setTimeout(()=>reject(Error('QA timeout')),10000))]);}catch(e){r={passed:false,error:String(e),progress:window.__QA_RESULTS};}const p=document.createElement('pre');p.id='qa-result';p.textContent=JSON.stringify(r);document.body.append(p);});")
(DOCS/'qa-host.html').write_text('<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0}iframe{border:0;display:block}</style><script defer src="./qa-host.js"></script></head><body><iframe title="mobile test"></iframe></body></html>')
(DOCS/'qa-host.js').write_text("const p=new URLSearchParams(location.search),f=document.querySelector('iframe');f.width=p.get('w')||'390';f.height=p.get('h')||'844';f.src=p.has('screen')?'./index.html':'./qa.html';if(!p.has('screen')){const t=setInterval(()=>{const r=f.contentDocument?.getElementById('qa-result');if(r){const o=document.createElement('pre');o.id='qa-result';o.textContent=r.textContent;document.body.append(o);clearInterval(t);}},100);}")
CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
common=[CHROME,'--headless=new','--user-data-dir=/Users/will/.hermes/browser_profiles/choki-guam-headless','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-sync','--disable-extensions','--disable-component-update','--hide-scrollbars']
reports=[]
for width,height in [(390,844),(1440,1000),(320,760)]:
 cmd=common+[f'--window-size={width},{height}','--virtual-time-budget=15000','--dump-dom',f'http://127.0.0.1:18767/qa-host.html?w={width}&h={height}']
 r=subprocess.run(cmd,capture_output=True,text=True,timeout=45)
 (OUT/f'qa-{width}.html').write_text(r.stdout)
 m=re.search(r'<pre id="qa-result">(.*?)</pre>',r.stdout,re.S)
 if not m:raise RuntimeError('No QA result '+str(width)+' '+r.stderr[-1000:])
 import html
 result=json.loads(html.unescape(m.group(1)));reports.append(result)
 print(json.dumps(result,ensure_ascii=False))
 if result.get('passed') is False:raise RuntimeError(result)
for width,height in [(1440,1000),(390,844)]:
 r=subprocess.run(common+[f'--window-size={width},{height}','--virtual-time-budget=3000',f'--screenshot={OUT}/preview-{width}.png',f'http://127.0.0.1:18767/qa-host.html?w={width}&h={height}&screen=1'],capture_output=True,text=True,timeout=45)
 if r.returncode:raise RuntimeError(r.stderr[-1000:])
 print('SCREENSHOT',OUT/f'preview-{width}.png')
(OUT/'browser-results.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
