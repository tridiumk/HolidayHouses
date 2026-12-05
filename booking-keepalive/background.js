// Wakes every minute and tells open Booking.com tabs to check whether a
// keep-alive is due. Content-script timers get throttled in background tabs;
// chrome.alarms keeps firing regardless.
const DEFAULTS = { enabled: true, intervalMin: 4 };

chrome.runtime.onInstalled.addListener(async () => {
  const cur = await chrome.storage.sync.get(DEFAULTS);
  await chrome.storage.sync.set(cur);
  chrome.alarms.create("keepalive-tick", { periodInMinutes: 1 });
});

chrome.runtime.onStartup.addListener(() => {
  chrome.alarms.create("keepalive-tick", { periodInMinutes: 1 });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== "keepalive-tick") return;
  const { enabled } = await chrome.storage.sync.get(DEFAULTS);
  if (!enabled) return;
  const tabs = await chrome.tabs.query({ url: "https://*.booking.com/*" });
  for (const tab of tabs) {
    chrome.tabs.sendMessage(tab.id, { type: "tick" }).catch(() => {});
  }
});
