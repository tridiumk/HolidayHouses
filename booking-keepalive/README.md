# Booking.com Keep Me Signed In (Chrome extension)

Stops Booking.com / the Extranet (admin.booking.com) from signing you out while you have a tab open.

## What it does
- Every few minutes (default 4) it quietly re-loads the current Booking.com page in the background with your own cookies, so the server keeps your session alive.
- Nudges the page's own idle timer (a fake mouse move), so "you've been inactive" timers reset.
- If an "Are you still there? / Stay signed in / Continue session" popup appears, it clicks the button that keeps you in. It never clicks Sign out / Log out / Cancel.

It only runs on `*.booking.com` and sends nothing anywhere else.

## Install (2 minutes)
1. Download this `booking-keepalive` folder to your computer (keep the files together).
2. In Chrome, go to `chrome://extensions`.
3. Turn on **Developer mode** (top-right).
4. Click **Load unpacked** and pick the `booking-keepalive` folder.
5. Pin it (puzzle-piece icon → pin). Click it to turn it on/off or change how often it refreshes.

## Important
- **Keep at least one Booking.com tab open** (it can be in the background). The extension can only keep the session alive while a tab exists.
- **Don't clear cookies on close**: if Chrome is set to "Clear cookies and site data when you close all windows" (Settings → Privacy → Third-party cookies / Site data), you'll be signed out every restart. Add `[*.]booking.com` under **"Allowed to save data on your device / Always allow"**.
- Tick **"Keep me signed in"** when you log in, if Booking offers it.
- Booking.com may still force a sign-out after a hard maximum (security policy, password change, new device check, 2FA re-verification). No extension can bypass that — you'll just have to log in again.
