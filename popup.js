const SEPS = { newline: "\n", blank: "\n\n" };
const $ = id => document.getElementById(id);
const get = () => chrome.storage.local.get({ items: [], sep: "\n" });

async function render() {
  const { items, sep } = await get();
  $("sep").value = Object.keys(SEPS).find(k => SEPS[k] === sep);
  $("list").replaceChildren(...items.map(({ text }, i) => {
    const li = document.createElement("li");
    const row = document.createElement("div");
    const span = document.createElement("span");
    span.textContent = text;
    span.title = text;
    const del = document.createElement("button");
    del.textContent = "✕";
    del.onclick = async () => {
      items.splice(i, 1);
      await chrome.storage.local.set({ items });
      await syncClipboard();
    };
    row.append(span, del);
    li.append(row);
    return li;
  }));
}

async function syncClipboard() {
  const { items, sep } = await get();
  const text = items.map(i => i.text).join(sep);
  const html = items.map(i => i.html).join(sep === "\n\n" ? "<br>" : "");
  await navigator.clipboard.write([new ClipboardItem({
    "text/plain": new Blob([text], { type: "text/plain" }),
    "text/html": new Blob([html], { type: "text/html" })
  })]);
}

$("sep").onchange = async e => {
  await chrome.storage.local.set({ sep: SEPS[e.target.value] });
  await syncClipboard();
};
$("copy").onclick = async () => {
  await syncClipboard();
  $("status").textContent = "Copied";
};
$("clear").onclick = async () => {
  await chrome.storage.local.set({ items: [] });
  await syncClipboard();
};

chrome.storage.onChanged.addListener(render);
render();
