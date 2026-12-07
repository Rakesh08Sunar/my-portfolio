const targets = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
await new Promise((r) => ws.addEventListener('open', r));
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const expression = `(() => {
  const a = document.querySelector('header a[aria-label*="back to top"]');
  const span = a?.querySelectorAll('span')[1];
  return {
    readyState: document.readyState,
    rootHtmlLength: document.getElementById('root')?.innerHTML.length,
    bodyText: document.body.innerText.slice(0, 120),
    hasAnchor: Boolean(a),
    spanColor: span ? getComputedStyle(span).color : null,
    spanFontSize: span ? getComputedStyle(span).fontSize : null,
    anchorColor: a ? getComputedStyle(a).color : null,
  };
})()`;
const result = await send('Runtime.evaluate', { expression, returnByValue: true });
console.log(JSON.stringify(result.result?.result?.value ?? result, null, 2));
ws.close();
