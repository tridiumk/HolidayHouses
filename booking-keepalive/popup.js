const DEFAULTS = { enabled: true, intervalMin: 4 };
const $ = (id) => document.getElementById(id);

(async () => {
  const s = await chrome.storage.sync.get(DEFAULTS);
  $("enabled").checked = s.enabled;
  $("interval").value = String(s.intervalMin);

  $("enabled").onchange = (e) => chrome.storage.sync.set({ enabled: e.target.checked });
  $("interval").onchange = (e) => chrome.storage.sync.set({ intervalMin: Number(e.target.value) });

  const l = await chrome.storage.local.get(["lastPing", "lastPingUrl", "lastDialogClick", "lastDialogText"]);
  const ago = (t) => {
    const m = Math.round((Date.now() - t) / 60000);
    return m < 1 ? "just now" : `${m} min ago`;
  };
  const lines = [];
  if (l.lastPing) lines.push(`Last keep-alive: ${ago(l.lastPing)} (${l.lastPingUrl})`);
  if (l.lastDialogClick) lines.push(`Last auto-clicked "${l.lastDialogText}" ${ago(l.lastDialogClick)}`);
  if (lines.length) $("status").innerHTML = lines.map((t) => t.replace(/[<>&]/g, "")).join("<br>");
})();
