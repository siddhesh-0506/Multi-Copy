// Local cache, because the copy event can't wait for async storage.
let items = [], sep = "\n";
let adding = false;

chrome.storage.local.get({ items, sep }).then(s => ({ items, sep } = s));
chrome.storage.onChanged.addListener(changes => {
  if (changes.items) items = changes.items.newValue;
  if (changes.sep) sep = changes.sep.newValue;
});

const escapeHtml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const asBlock = text => `<div style="white-space:pre-wrap">${escapeHtml(text)}</div>`;

function selected() {
  const el = document.activeElement;
  if (el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT")) {
    if (el.type === "password" || el.selectionStart == null) return null;
    const text = el.value.slice(el.selectionStart, el.selectionEnd);
    return text ? { text, html: asBlock(text) } : null;
  }
  const sel = window.getSelection();
  const text = sel.toString();
  if (!text) return null;
  const box = document.createElement("div");
  for (let i = 0; i < sel.rangeCount; i++) box.append(sel.getRangeAt(i).cloneContents());
  box.querySelectorAll("script, style, button").forEach(n => n.remove());
  return { text, html: `<div>${box.innerHTML}</div>` };
}

window.addEventListener("copy", event => {
  if (!adding) return; // a normal Ctrl+C is left alone
  const item = selected();
  if (!item) return;
  items = [...items, item];
  // Put the WHOLE list on the clipboard, so a normal Ctrl+V pastes it all.
  const gap = sep === "\n\n" ? "<br>" : "";
  event.clipboardData.setData("text/plain", items.map(i => i.text).join(sep));
  event.clipboardData.setData("text/html", items.map(i => i.html).join(gap));
  event.preventDefault();
  event.stopImmediatePropagation();
  chrome.storage.local.set({ items });
}, true);

chrome.runtime.onMessage.addListener(message => {
  if (message !== "add-selection") return;
  // Only the frame that has focus should act.
  if (!document.hasFocus() || document.activeElement?.tagName === "IFRAME") return;
  adding = true;
  document.execCommand("copy");
  adding = false;
});
