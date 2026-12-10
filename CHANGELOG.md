# Noori Tours and Travels site: changelog

## v15
- Floating WhatsApp button made smaller (less padding, smaller text and icon); back-to-top button moved closer to match

## v14
- Seat requests: the Contact form now saves requests to the secure online database (name, phone, people, trip). Only the admin panel can read them. Web3Forms is no longer used
- After sending, the visitor gets a one-tap WhatsApp button to message the office
- "Request a seat" button on every trip card opens the form with that trip already chosen
- Seats counter: if the admin sets total and booked seats for a trip, the card shows "N seats left" (gold at 5 or less, red when full)

## v13
- FIX: pages no longer show a half-built screen when you move between pages. The page stays hidden until text, header and fonts are ready, then fades in (measured layout shift: 0)
- FIX: removed load-time slide-up animations (header drop, hero, scroll reveal, floating hero photo); only gentle fades remain
- Live content: the saved copy shows at once and the page never waits for the network; newer online content swaps in only if it changed

## v12
- Live content: new js/remote.js reads trips, hotels, gallery, texts and contact from the secure online database (written only by the admin panel, 2-step login). Falls back to the browser copy, then to js/content.js
- Online data is sanitized before use (no HTML, only safe photo/video links)
- BUG FIX: today's date now uses local time (was UTC)
- app.js now loads through remote.js (all 6 pages)

## v11
- Added about.md: project guide for developers and AI assistants (no feature changes)

## v10
- New js/media.js: any video link now plays in our own player (Drive, Dropbox, OneDrive, YouTube with our controls, HLS .m3u8, any direct mp4/webm host)
- Vimeo opens in its own player; every source can fall back to its host player
- `mirrors` per item: if one cloud fails or hits its limit, the next link is tried automatically
- hls.js self-hosted in js/vendor (loaded only when an HLS video is opened)
- Images accept Drive / Dropbox / OneDrive / direct links too

## v9
- Custom video player (play/pause, seek with buffer bar, time, mute, speed, fullscreen, keyboard, loading spinner), English + Urdu labels
- Drive videos play through it using the direct Drive link; if Drive refuses (quota/private) it falls back to the Drive player automatically
- Per item: player:"drive" forces the Drive player; local mp4/webm and any direct video URL also work (ready for the admin panel)

## v8
- Responsive pass for phones, landscape phones, tablets, laptops, desktops and 4K (tested on 19 screen sizes x 6 pages x English/Urdu)
- BUG FIX: header was not pinning (it lived inside a wrapper), so it never came back on scroll up; now it does
- Notch/safe-area support, touch targets 44px, no sticky hover on touch, sticky footer on short pages
- Bigger container + scaled text on 1600px+ screens, better hero/card layouts on tablets

## v7
- Urdu font changed to Gulzar (Nastaliq, SIL OFL), self-hosted in /fonts, loads only in Urdu mode; Google font link for Noto Nastaliq removed
- Fixed Urdu-mode horizontal overflow (hidden spam-trap field)

## v6
- Back-to-top button (with scroll progress ring) above the WhatsApp button; it drops down when WhatsApp hides
- Enquiry form: package dropdown is now a custom select matching the site (keyboard + Urdu/RTL ready)
- Hotel photos fetched online (with local fallback) and distances updated from booking listings
- sw.js: caches all cross-origin images (hotel photos, Drive thumbnails, hero) so they do not reload each visit (needs https hosting)
- Header reappears after 4px of upward scroll

## v5
- Fixed layout break on small phones (header, hero buttons, footer links were wider than the screen)
- Header now follows the page when scrolling down and slides back in the moment you scroll up (Instagram style)
- Gallery items come from Google Drive share links; GALLERY_API hook ready for the future admin panel
- First items added: 1 video + 1 photo from Drive

## v4
- Header hides on scroll down, shows on scroll up (menu open = always visible)
- New Gallery page + home preview: photos and videos with lightbox (swipe, arrows, Esc), filters
- Gallery data: `GALLERY` in js/content.js, files in media/gallery/ (see README.txt there)
- Version shown in footer (`VERSION` in js/content.js)

## v3
- Clear active page in navigation, floating WhatsApp hides on scroll, WhatsApp 9975233862
- Hero photo linked from Wikimedia Commons (local fallback), About page text

## v2
- Language + theme toggles in header, SVG icons (no emoji), SVG logo, animations

## v1
- Merged trips (multiple dates), hotels page with photos, dark/light theme, logo
