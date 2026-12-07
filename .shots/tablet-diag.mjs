import { spawn } from 'node:child_process';
const CHROME='C:/Program Files/Google/Chrome/Application/chrome.exe'; const PORT=9888; const ROOT='D:/Projects/MyPractice/my-react-portfolio-main/my-react-portfolio-main'; const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run',`--remote-debugging-port=${PORT}`,`--user-data-dir=${ROOT}/.shots/profile8`,'about:blank'],{stdio:'ignore'});
let targets; for(let i=0;i<40;i++){try{targets=await(await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();if(targets.some(t=>t.type==='page'))break;}catch{} await sleep(300);}
const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl); let id=0; const pending=new Map();
ws.addEventListener('message',e=>{const m=JSON.parse(e.data); if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}});
await new Promise(r=>ws.addEventListener('open',r));
const send=(method,params={})=>new Promise(r=>{const i=++id;pending.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
const ev=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true})).result?.result?.value;
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride',{width:820,height:1180,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:'http://127.0.0.1:4173/'}); await sleep(3500);
const before=await ev(`(()=>{const s=document.getElementById('contact');const panel=[...s.querySelectorAll('h3')].find(h=>h.textContent.includes('Prefer a direct'));const wrap=panel?.closest('div[class*="transition-all"]');return {sectionH:s.offsetHeight,panelOpacity:wrap?getComputedStyle(wrap).opacity:null,panelTop:wrap?wrap.getBoundingClientRect().top+window.scrollY:null,panelH:wrap?.offsetHeight};})()`);
console.log('before', JSON.stringify(before));
await send('Emulation.setDeviceMetricsOverride',{width:820,height:7000,deviceScaleFactor:1,mobile:false});
await sleep(2500);
const after=await ev(`(()=>{const s=document.getElementById('contact');const panel=[...s.querySelectorAll('h3')].find(h=>h.textContent.includes('Prefer a direct'));const wrap=panel?.closest('div[class*="transition-all"]');return {sectionH:s.offsetHeight,panelOpacity:wrap?getComputedStyle(wrap).opacity:null,panelTop:wrap?wrap.getBoundingClientRect().top+window.scrollY:null,panelH:wrap?.offsetHeight,transform:wrap?getComputedStyle(wrap).transform:null};})()`);
console.log('after', JSON.stringify(after));
ws.close(); chrome.kill(); process.exit(0);
