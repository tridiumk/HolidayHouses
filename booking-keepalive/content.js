// Runs on every *.booking.com page.
// 1. Every few minutes, quietly re-requests the current page (with your
//    cookies) so the server sees activity and extends the session.
// 2. Fires a harmless synthetic mouse/keyboard event so the page's own
//    "you've been idle" timer resets.
// 3. Watches for "Are you still there?" / "Stay signed in" dialogs and clicks
//    the button that keeps you signed in. It never clicks anything that says
//    sign out / log out.
(() => {
  const DEFAULTS = { enabled: true, intervalMin: 4 };
  let settings = { ...DEFAULTS };
  let lastPing = Date.now();

  const KEEP_PATTERNS = [
    /stay (signed|logged) in/i,
    /keep me (signed|logged) in/i,
    /continue (session|working|browsing)/i,
    /extend (session|my session)/i,
    /i'?m still here/i,
    /yes,? (i'?m|keep|continue)/i,
    /^\s*(continue|stay)\s*$/i,
  ];
  const AVOID = /(sign|log)\s*(me\s*)?out|cancel/i;

  chrome.storage.sync.get(DEFAULTS).then((s) => (settings = s));
  chrome.storage.onChanged.addListener((changes) => {
    for (const [k, { newValue }] of Object.entries(changes)) settings[k] = newValue;
  });

  async function ping(reason) {
    if (!settings.enabled) return;
    lastPing = Date.now();
    try {
      // Same-origin request carries the session cookies and refreshes them.
      await fetch(location.href, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        headers: { "X-Requested-With": "keepalive" },
      });
    } catch (_) { /* offline etc. — try again next tick */ }

    // Reset client-side idle timers.
    const x = Math.floor(Math.random() * 50) + 1;
    document.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: x, clientY: x }));
    document.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Shift" }));
    document.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: "Shift" }));

    chrome.storage.local.set({ lastPing, lastPingUrl: location.hostname, lastReason: reason });
  }

  function maybePing(reason) {
    if (Date.now() - lastPing >= settings.intervalMin * 60 * 1000) ping(reason);
  }

  function clickStayButtons() {
    if (!settings.enabled) return;
    const candidates = document.querySelectorAll(
      'button, a[role="button"], [role="button"], input[type="button"], input[type="submit"]'
    );
    for (const el of candidates) {
      if (!el.offsetParent) continue; // not visible
      const text = (el.innerText || el.value || el.getAttribute("aria-label") || "").trim();
      if (!text || text.length > 60 || AVOID.test(text)) continue;
      if (KEEP_PATTERNS.some((re) => re.test(text))) {
        // Only click plain "Continue"/"Stay" when it's inside a dialog,
        // so we don't press random checkout buttons.
        if (/^\s*(continue|stay)\s*$/i.test(text) && !el.closest('[role="dialog"], [aria-modal="true"], .modal, dialog')) continue;
        el.click();
        chrome.storage.local.set({ lastDialogClick: Date.now(), lastDialogText: text });
        ping("dialog");
        return;
      }
    }
  }

  // Background-worker alarm (reliable even when tab is in background).
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "tick") {
      maybePing("alarm");
      clickStayButtons();
    }
  });

  // Fallback timer while the tab is in the foreground.
  setInterval(() => maybePing("timer"), 30 * 1000);

  // React quickly to idle/timeout popups.
  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(() => { pending = false; clickStayButtons(); }, 500);
  }).observe(document.documentElement, { childList: true, subtree: true });

  clickStayButtons();
})();
