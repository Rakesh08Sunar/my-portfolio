import fs from 'node:fs/promises';
import { spawn } from 'node:child_process';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9777;
const ROOT = 'D:/Projects/MyPractice/my-react-portfolio-main/my-react-portfolio-main';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${ROOT}/.shots/profile7`,
    '--window-size=820,1180',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

let targets;
for (let i = 0; i < 40; i++) {
  try {
    targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    if (targets.some((t) => t.type === 'page')) break;
  } catch {}
  await sleep(300);
}

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
});
await new Promise((r) => ws.addEventListener('open', r));
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++id;
    pending.set(i, r);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) =>
  (await send('Runtime.evaluate', { expression, returnByValue: true })).result?.result?.value;
const shot = async (name, clip) => {
  const res = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: Boolean(clip),
    ...(clip ? { clip: { ...clip, scale: 1 } } : {}),
  });
  await fs.writeFile(`${ROOT}/.shots/${name}.png`, Buffer.from(res.result.data, 'base64'));
};

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 820,
  height: 1180,
  deviceScaleFactor: 1,
  mobile: false,
});
await send('Page.navigate', { url: 'http://127.0.0.1:4173/' });
await sleep(3500);
await shot('tablet-top');

await send('Emulation.setDeviceMetricsOverride', {
  width: 820,
  height: 7000,
  deviceScaleFactor: 1,
  mobile: false,
});
await sleep(1200);
const sections = await evaluate(`
  [...document.querySelectorAll('main > section')].map((s) => ({ id: s.id, top: s.offsetTop, height: s.offsetHeight }))
`);
for (const s of sections.filter((x) => ['about', 'projects', 'contact'].includes(x.id))) {
  await shot(`tablet-${s.id}`, { x: 0, y: s.top, width: 820, height: Math.min(s.height, 2000) });
}

await send('Emulation.setDeviceMetricsOverride', {
  width: 820,
  height: 1180,
  deviceScaleFactor: 1,
  mobile: false,
});
await sleep(800);
console.log(
  'tablet layout',
  JSON.stringify(
    await evaluate(`({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    })`)
  )
);

ws.close();
chrome.kill();
process.exit(0);
