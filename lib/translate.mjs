const original = new WeakMap();
export async function translate(model, code, current) {
  const root = document.querySelector("main");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (
      n.parentElement.closest(
        "script,style,option,.result,[aria-live],code,svg,button[aria-pressed]",
      )
    )
      continue;
    if (!original.has(n)) original.set(n, n.data);
    if (/[a-z]{3}/i.test(original.get(n))) nodes.push(n);
  }
  const cache = new Map();
  for (const n of nodes) {
    if (!current()) return;
    const s = original.get(n).trim();
    if (!cache.has(s)) cache.set(s, await model.translate(s));
    if (!current()) return;
    if (n.isConnected) n.data = original.get(n).replace(s, () => cache.get(s));
  }
  root.lang = code;
  root.dir = ["ar", "ur", "fa", "he"].includes(code) ? "rtl" : "ltr";
}
