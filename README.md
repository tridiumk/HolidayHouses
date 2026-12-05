# HolidayHouses — Guest Guide

Static site (no build step) deployed on Vercel. Each property has an unguessable URL:

| Property | Path |
|---|---|
| 66A Sunrise Blvd | `/sunrise-o7gt09` |
| 2/12 Markwell Ave | `/markwell-4r9d6z` |
| 3/31 Watson Ave | `/watson-d6tq6x` |

- `public/<slug>/index.html` — property info + "If this happens" for each property.
- `public/assets/things-to-do.js` — shared "Things to do" list (edit once, shows on all three).
- The root `/` shows only a "use the link from your host" message.
- Search engines are blocked (`robots.txt`, `noindex` meta tags and `X-Robots-Tag` header in `vercel.json`).

Anything highlighted yellow (`TODO:`) still needs real details.

## Booking.com keep-alive Chrome extension
`booking-keepalive/` (also zipped as `booking-keepalive.zip`) — a Chrome extension that stops Booking.com / the Extranet signing you out. Not part of the website; see `booking-keepalive/README.md` for install steps.
