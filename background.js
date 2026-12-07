async function updateBadge() {
  const { items } = await chrome.storage.local.get({ items: [] });
  chrome.action.setBadgeText({ text: items.length ? String(items.length) : "" });
  chrome.action.setBadgeBackgroundColor({ color: "#2563eb" });
}

chrome.storage.onChanged.addListener(updateBadge);
chrome.runtime.onStartup.addListener(updateBadge);
chrome.runtime.onInstalled.addListener(updateBadge);

chrome.commands.onCommand.addListener(async (command, tab) => {
  if (command === "new-list") {
    await chrome.storage.local.set({ items: [] });
  } else if (command === "add-selection" && tab?.id) {
    chrome.tabs.sendMessage(tab.id, "add-selection").catch(() => {});
  }
});
