import fs from 'node:fs/promises';
import { spawn } from 'node:child_process';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9555;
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
    '--disable-background-timer-throttling',
    '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${ROOT}/.shots/profile5`,
    '--window-size=1440,1000',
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
    /* not ready */
  }
  await sleep(300);
}

const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const errors = [];

ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    errors.push(msg.params.exceptionDetails?.exception?.description || 'exception');
  }
  if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
    errors.push(msg.params.entry.text);
  }
});

ws.addEventListener('close', () => {
  console.log('!! websocket closed');
  process.exit(1);
});

await new Promise((resolve) => ws.addEventListener('open', resolve));

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const messageId = ++id;
    const timer = setTimeout(() => {
      pending.delete(messageId);
      reject(new Error(`CDP timeout: ${method}`));
    }, 15000);
    pending.set(messageId, (msg) => {
      clearTimeout(timer);
      resolve(msg);
    });
    ws.send(JSON.stringify({ id: messageId, method, params }));
  });

const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (res.result?.exceptionDetails) {
    throw new Error(`evaluate failed: ${JSON.stringify(res.result.exceptionDetails)}`);
  }
  return res.result?.result?.value;
};

const shot = async (name, clip) => {
  const res = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: Boolean(clip),
    ...(clip ? { clip: { ...clip, scale: 1 } } : {}),
  });
  if (!res.result?.data) throw new Error(`screenshot failed: ${JSON.stringify(res.error)}`);
  await fs.writeFile(`${ROOT}/.shots/${name}.png`, Buffer.from(res.result.data, 'base64'));
  console.log('captured', name);
};

const waitReady = async () => {
  for (let attempt = 0; attempt < 40; attempt++) {
    const ready = await evaluate(`
      document.readyState === 'complete' &&
      location.href.includes('127.0.0.1:4173') &&
      document.querySelectorAll('main > section').length === 6
    `).catch(() => false);
    if (ready) return;
    await sleep(500);
  }
  throw new Error('app not ready');
};

await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');

// ---------- Desktop full sections ----------
await send('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 6100,
  deviceScaleFactor: 1,
  mobile: false,
});
await send('Page.navigate', { url: 'http://127.0.0.1:4173/' });
await sleep(1200);
await waitReady();
await sleep(2500);

const sections = await evaluate(`
  [...document.querySelectorAll('main > section')].map((s) => ({
    id: s.id || 'hero',
    top: Math.round(s.offsetTop),
    height: Math.round(s.offsetHeight),
  }))
`);
console.log('state-before-sections', JSON.stringify(await evaluate(`({href:location.href, ready:document.readyState, root:document.getElementById('root')?.innerHTML.length, sections:document.querySelectorAll('main > section').length, text:document.body.innerText.slice(0,60)})`)));
console.log('sections', JSON.stringify(sections));

for (const section of sections) {
  await shot(`desktop-${section.id}`, {
    x: 0,
    y: section.top,
    width: 1440,
    height: Math.min(section.height, 2000),
  });
}

// ---------- Modal ----------
await send('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 1000,
  deviceScaleFactor: 1,
  mobile: false,
});
await sleep(500);
await evaluate(`document.querySelector('#projects button[aria-label^="View project details"]').click()`);
await sleep(700);
await shot('desktop-modal');
console.log(
  'modal state',
  JSON.stringify(
    await evaluate(`({
      open: Boolean(document.querySelector('[role="dialog"]')),
      focus: document.activeElement?.getAttribute('aria-label'),
      title: document.getElementById('modal-project-title')?.textContent,
      bodyOverflow: document.body.style.overflow,
      fits: document.querySelector('[role="dialog"] > div')?.getBoundingClientRect().height <= window.innerHeight
    })`)
  )
);
await evaluate(`document.querySelector('[role="dialog"] button[aria-label="Close project details"]').click()`);
await sleep(400);
console.log(
  'modal closed',
  await evaluate(`!document.querySelector('[role="dialog"]') && document.body.style.overflow === ''`)
);

// ---------- Mobile ----------
await send('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 2,
  mobile: true,
});
await send('Page.navigate', { url: 'http://127.0.0.1:4173/' });
await sleep(1200);
await waitReady();
await sleep(1500);
await shot('mobile-top');

await evaluate(`document.querySelector('button[aria-label="Toggle navigation menu"]').click()`);
await sleep(500);
await shot('mobile-menu');

await evaluate(`document.querySelector('#mobile-navigation a[href="#projects"]').click()`);
await sleep(1400);
await shot('mobile-projects');

await evaluate(`(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  const el = document.getElementById('skills');
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84);
})()`);
await sleep(1200);
await shot('mobile-skills');

await evaluate(`(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  const el = document.getElementById('contact');
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84);
})()`);
await sleep(1400);
await shot('mobile-contact');

console.log(
  'mobile layout',
  JSON.stringify(
    await evaluate(`({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    })`)
  )
);

// ---------- Contact form validation ----------
await evaluate(`document.querySelector('#contact form button[type="submit"]').click()`);
await sleep(400);
console.log(
  'invalid fields',
  JSON.stringify(await evaluate(`[...document.querySelectorAll('#contact [aria-invalid="true"]')].map((el) => el.id)`))
);
await shot('mobile-contact-errors');

// ---------- Mobile modal ----------
await evaluate(`document.querySelector('#projects button[aria-label^="View project details"]').click()`);
await sleep(600);
await shot('mobile-modal');
console.log(
  'mobile modal',
  JSON.stringify(
    await evaluate(`(() => {
      const panel = document.querySelector('[role="dialog"] > div');
      return {
        open: Boolean(panel),
        panelHeight: panel?.getBoundingClientRect().height,
        viewport: window.innerHeight,
        scrollable: panel ? panel.scrollHeight >= panel.clientHeight : false,
      };
    })()`)
  )
);
await evaluate(`document.querySelector('[role="dialog"] button[aria-label="Close project details"]').click()`);
await sleep(300);

// ---------- Desktop contact form validation ----------
await send('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 1100,
  deviceScaleFactor: 1,
  mobile: false,
});
await sleep(600);
await evaluate(`(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  const el = document.getElementById('contact');
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84);
})()`);
await sleep(1000);
await evaluate(`document.querySelector('#contact form button[type="submit"]').click()`);
await sleep(400);
await shot('desktop-contact-form');
console.log(
  'invalid fields desktop',
  JSON.stringify(await evaluate(`[...document.querySelectorAll('#contact [aria-invalid="true"]')].map((el) => el.id)`))
);

console.log('console errors', JSON.stringify(errors));
ws.close();
chrome.kill();
process.exit(0);
