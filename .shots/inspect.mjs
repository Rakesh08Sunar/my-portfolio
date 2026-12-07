const base = 'http://127.0.0.1:9222';

async function main() {
  const targets = await (await fetch(`${base}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();

  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });

  await new Promise((resolve) => ws.addEventListener('open', resolve));

  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const messageId = ++id;
      pending.set(messageId, resolve);
      ws.send(JSON.stringify({ id: messageId, method, params }));
    });

  await send('Page.enable');
  await send('Page.reload', { ignoreCache: true });
  await new Promise((resolve) => setTimeout(resolve, 3500));

  const expression = `(() => {
    const a = document.querySelector('header a[aria-label*="back to top"]');
    if (!a) return 'brand anchor not found';
    const span = a.querySelectorAll('span')[1];
    const cs = getComputedStyle(span);
    const body = getComputedStyle(document.body);
    return {
      spanText: span.textContent,
      spanColor: cs.color,
      spanFontSize: cs.fontSize,
      spanClass: span.className,
      anchorColor: getComputedStyle(a).color,
      bodyColor: body.color,
      bodyBg: body.backgroundColor,
      sheetHasNavy: [...document.styleSheets].some((s) => {
        try { return [...s.cssRules].some((r) => r.cssText.includes('--color-navy')); } catch { return false; }
      }),
    };
  })()`;

  const result = await send('Runtime.evaluate', { expression, returnByValue: true });
  console.log(JSON.stringify(result.result?.result?.value ?? result, null, 2));
  ws.close();
}

main();
