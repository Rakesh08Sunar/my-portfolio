import fs from 'node:fs/promises';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const targets = await (await fetch('http://127.0.0.1:9222/json/list')).json();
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

await new Promise((resolve) => ws.addEventListener('open', resolve));

const send = (method, params = {}) =>
  new Promise((resolve) => {
    const messageId = ++id;
    pending.set(messageId, resolve);
    ws.send(JSON.stringify({ id: messageId, method, params }));
  });

const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  return res.result?.result?.value;
};

const shot = async (name) => {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    if (res.result?.data) {
      await fs.writeFile(new URL(`./${name}.png`, import.meta.url), Buffer.from(res.result.data, 'base64'));
      return;
    }
    console.log('retrying screenshot', name, JSON.stringify(res.error));
    await sleep(700);
  }
  throw new Error(`Screenshot failed for ${name}`);
};

const waitForApp = async () => {
  for (let attempt = 0; attempt < 30; attempt++) {
    const ready = await evaluate(`
      document.readyState === 'complete' &&
      (document.getElementById('root')?.innerHTML.length || 0) > 1000 &&
      document.documentElement.scrollHeight > 2000
    `);
    if (ready) return;
    await sleep(500);
  }
  throw new Error('App did not become ready');
};

const scrollToSection = (sectionId) =>
  evaluate(`(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const el = document.getElementById('${sectionId}');
    if (!el) return 'missing';
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84);
    return window.scrollY;
  })()`);

await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');

// ---------- Desktop ----------
await send('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 1200,
  deviceScaleFactor: 1,
  mobile: false,
});

await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await waitForApp();
await sleep(1500);
await shot('d-top');

for (const section of ['about', 'experience', 'projects', 'skills', 'contact']) {
  const y = await scrollToSection(section);
  await sleep(1300);
  await shot(`d-${section}`);
  console.log(section, 'scrollY', y);
}

// ---------- Modal ----------
await scrollToSection('projects');
await sleep(800);
await evaluate(`document.querySelector('#projects button[aria-label^="View project details"]').click()`);
await sleep(700);
await shot('d-modal');
const modalState = await evaluate(`(() => {
  const dialog = document.querySelector('[role="dialog"]');
  return {
    open: Boolean(dialog),
    focused: document.activeElement?.getAttribute('aria-label'),
    title: document.getElementById('modal-project-title')?.textContent,
    bodyOverflow: document.body.style.overflow,
  };
})()`);
console.log('modal', JSON.stringify(modalState));

await evaluate(`document.querySelector('[role="dialog"] button[aria-label="Close project details"]').click()`);
await sleep(400);
console.log(
  'modal closed',
  await evaluate(`Boolean(document.querySelector('[role="dialog"]')) === false`)
);

// ---------- Mobile ----------
await send('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 2,
  mobile: true,
});
await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await waitForApp();
await sleep(1500);
await shot('m-top');

await evaluate(`document.querySelector('button[aria-label="Toggle navigation menu"]').click()`);
await sleep(500);
await shot('m-menu');
const menuState = await evaluate(`(() => {
  const btn = document.querySelector('button[aria-label="Toggle navigation menu"]');
  const drawer = document.getElementById('mobile-navigation');
  return { expanded: btn?.getAttribute('aria-expanded'), links: drawer?.querySelectorAll('a').length };
})()`);
console.log('mobile menu', JSON.stringify(menuState));

await evaluate(`document.querySelector('#mobile-navigation a[href="#projects"]').click()`);
await sleep(1400);
await shot('m-projects');

await scrollToSection('contact');
await sleep(1200);
await shot('m-contact');

const layout = await evaluate(`({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
})`);
console.log('mobile layout', JSON.stringify(layout));

// ---------- Contact form validation ----------
const validation = await evaluate(`(() => {
  const form = document.querySelector('#contact form');
  form.querySelector('button[type="submit"]').click();
  return [...document.querySelectorAll('#contact [aria-invalid="true"]')].map((el) => el.id);
})()`);
console.log('invalid fields', JSON.stringify(validation));

await sleep(300);
await shot('m-contact-errors');

console.log('console errors', JSON.stringify(errors));
ws.close();
