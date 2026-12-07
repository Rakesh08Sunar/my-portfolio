import fs from 'node:fs/promises';
import { spawn } from 'node:child_process';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9666;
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
    `--user-data-dir=${ROOT}/.shots/profile6`,
    '--window-size=1440,1150',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

let targets;
for (let attempt = 0; attempt < 40; attempt++) {
  try {
    targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    if (targets.some((t) => t.type === 'page')) break;
  } catch {
    /* wait */
  }
  await sleep(300);
}

const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const messages = [];

ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
  if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type)) {
    messages.push(
      `${msg.params.type}: ${msg.params.args.map((a) => a.value ?? a.description).join(' ')}`
    );
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    messages.push(`exception: ${msg.params.exceptionDetails?.exception?.description}`);
  }
});

await new Promise((resolve) => ws.addEventListener('open', resolve));

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const messageId = ++id;
    const timer = setTimeout(() => {
      pending.delete(messageId);
      reject(new Error(`timeout: ${method}`));
    }, 15000);
    pending.set(messageId, (msg) => {
      clearTimeout(timer);
      resolve(msg);
    });
    ws.send(JSON.stringify({ id: messageId, method, params }));
  });

const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (res.result?.exceptionDetails) throw new Error(res.result.exceptionDetails.exception?.description);
  return res.result?.result?.value;
};

const shot = async (name, clip) => {
  const res = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: Boolean(clip),
    ...(clip ? { clip: { ...clip, scale: 1 } } : {}),
  });
  await fs.writeFile(`${ROOT}/.shots/${name}.png`, Buffer.from(res.result.data, 'base64'));
  console.log('captured', name);
};

await send('Page.enable');
await send('Runtime.enable');
await send('Page.navigate', { url: 'http://127.0.0.1:4173/' });
await sleep(2500);
for (let i = 0; i < 30; i++) {
  if (await evaluate(`document.querySelectorAll('main > section').length === 6`)) break;
  await sleep(400);
}
await sleep(1200);

const content = await evaluate(`(() => {
  const text = document.body.innerText;
  const links = [...document.querySelectorAll('a[href$=".pdf"]')];
  return {
    sections: [...document.querySelectorAll('main > section')].map((s) => s.id),
    navLinks: [...document.querySelectorAll('header nav a')].map((a) => a.textContent.trim()),
    hasName: text.includes('Rakesh Sunar'),
    hasTitle: text.includes('React.js Developer | Frontend Engineer'),
    hasSummary: text.includes('ReactJS Developer with 3.5+ years'),
    hasIdealake: text.includes('Idealake Information Technologies'),
    hasEducation: text.includes('Nagindas Khandwala College') && text.includes('BSc. Computer Science'),
    hasEmail: text.includes('rakeshsonar0810@gmail.com'),
    hasPhone: text.includes('+91 9619438148'),
    hasCityOnly: text.includes('Mumbai, India') && !/\\b400092\\b|Borivali|Gorai/.test(text),
    projects: ['Idealake 2024 Website', 'HDFC Revamp Project', 'HHFL Application', 'IndusInd Bank'].filter((p) => text.includes(p)).length,
    emailLink: Boolean(document.querySelector('a[href="mailto:rakeshsonar0810@gmail.com"]')),
    telLink: document.querySelector('a[href^="tel:"]')?.getAttribute('href'),
    resumeLinks: links.map((a) => ({ href: a.getAttribute('href'), download: a.getAttribute('download') })),
    profileLinks: [...document.querySelectorAll('a[href*="YOUR-"]')].length,
    headings: [...document.querySelectorAll('h1,h2')].map((h) => h.tagName + ':' + h.textContent.trim()).slice(0, 10),
  };
})()`);
console.log(JSON.stringify(content, null, 2));

// Filter interaction
await evaluate(`[...document.querySelectorAll('#projects button')].find((b) => b.textContent.trim() === 'Accessibility').click()`);
await sleep(500);
const filtered = await evaluate(`document.querySelectorAll('#projects button[aria-label^="View project details"]').length`);
await evaluate(`[...document.querySelectorAll('#projects button')].find((b) => b.textContent.trim() === 'All').click()`);
await sleep(500);
const allCount = await evaluate(`document.querySelectorAll('#projects button[aria-label^="View project details"]').length`);
console.log('filter counts', JSON.stringify({ accessibility: filtered, all: allCount }));

// Smooth scroll to About via nav
await evaluate(`document.querySelector('header nav a[href="#about"]').click()`);
await sleep(1400);
console.log('scroll after nav click', await evaluate('Math.round(window.scrollY)'));

// Final hero shot (reload top) and contact side panel
await send('Page.navigate', { url: 'http://127.0.0.1:4173/' });
await sleep(3000);
await shot('final-hero');
const heroClip = await evaluate(`(() => {
  const card = document.querySelector('#top .lg\\\\:col-span-5');
  const r = card?.getBoundingClientRect();
  return { x: 0, y: 0, width: 1440, height: 800 };
})()`);
await evaluate(`window.scrollTo(0,0)`);
await sleep(500);
await shot('final-hero-region', { x: 820, y: 70, width: 500, height: 600 });
console.log('console messages', JSON.stringify(messages));

ws.close();
chrome.kill();
process.exit(0);
