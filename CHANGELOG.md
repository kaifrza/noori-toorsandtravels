# Noori Tours and Travels site: changelog

## v25 (inclusions always in 2 columns)
- FIX: on phones 360 px wide or narrower, package inclusions fell back to one column and left the right half empty. Now they stay in 2 equal columns on every width (down to 320 px); font and padding shrink a little on very small screens
- Safety for long text: a long inclusion wraps inside its column (words are never cut off or pushed outside the card); an inclusion longer than about 30 characters automatically takes the full row, and short ones fill the gaps around it

## v24 (footer slimmed down, hotel row gap)
- Footer is now short and clean: name + tagline, phone numbers as small pills, address, "Open in Google Maps" link, copyright line. Removed from the footer: Quick links (the header already has navigation), the logo (already in the header) and the WhatsApp button (the floating button is on every page). The footer is roughly a third of its v23 height on phones
- FIX: package card: a hotel with a group pill (e.g. Haya Group) no longer shows a large empty gap between the pill and the distance line. Cause: a leftover line break plus the tall Urdu line height. The hotel text is now a tight stack (city/nights, name, group pill, distance)

## v23 (package card balance + new footer)
- FIX: package card: the 8 inclusion tiles (2-column boxes, about 200 px) outweighed the 2 hotels. Now hotels are the focus (bigger 92x70 photo, framed row, larger hotel name) and inclusions are a quiet, compact checklist in one soft panel (about half the height, no boxes, smaller muted text). All 8 inclusions stay visible
- NEW: footer redesigned: gold top line; logo, tagline and a short about text; Quick links column; Contact column with tappable phone numbers, address, WhatsApp and Google Maps buttons; bottom bar with (c) year and brand. Works in English and Urdu (RTL) and light/dark theme; on phones it collapses to one column
- New texts live in the X object in js/app.js (f_about, f_links, f_contact, f_wa, f_made)

## v22 (gallery videos fix)
- FIX: videos added from the admin panel stopped playing ("This video could not be loaded"). Cause: in v21 the link filter in js/remote.js got a host allow-list (pixcdn, Google, Dropbox, YouTube, Vimeo, Wikimedia, supabase.co only). A direct video link on any other host (Cloudflare R2, Backblaze, S3, Cloudinary, GitHub, own server...) was thrown away, so the player had nothing to play. Now any https host is allowed; links stay https-only, without credentials, quotes or brackets
- FIX: links pasted with a trailing space/new line, spaces inside, "//host" or "www." are repaired instead of dropped; http:// links are upgraded to https://
- FIX: gallery items saved with another field name (link, video, href, file) or a single-text "mirrors" are accepted
- NEW: each direct video link is tried without and with referrer (some hosts block one of them)
- NEW: if a video still cannot play, the message shows the reason (unsupported format / link blocked or not public / empty link) and the host
- Service-worker image cache bumped to `noori-img-v22`

## v21 (SEO, privacy and reliability)
- NEW: absolute social-preview URLs, canonical URLs and TravelAgency structured data
- NEW: `robots.txt` and XML sitemap
- NEW: form consent checkbox, input limits, submit loading state and duplicate-submit prevention
- NEW: Google Maps search link now opens with the configured office address
- FIX: clean-URL page swaps now update canonical, social URL and page metadata
- FIX: external live-content URLs are restricted to approved media hosts
- FIX: service-worker image cache bumped to `noori-img-v21`

## v20 (refresh 404 fix + loading skeleton)
- FIX: refreshing a page that showed a clean URL (/about) could give a 404 on hosts that do not serve extensionless URLs. Now the site tests the host once per visit: clean URLs are used only if the host serves them (directly, or through the new 404.html); otherwise the address bar keeps the page name (packages.html) so refresh always works
- NEW: 404.html. Redirects /about, /packages ... to the real page, and shows a branded "page not found" screen for anything else
- NEW: loading skeleton. (1) First visit: shimmer layout (header, hero, cards) while the site starts, instead of a blank screen. (2) Page change on a slow network: if a page takes longer than 160 ms, a skeleton of hero and cards shows until it arrives. (3) Hotel, trip and gallery photos show a shimmer until they finish loading
- Skeleton colours follow light/dark theme (--sk1, --sk2)
- Pages and footer fade in softly after start

## v19 (page changes without reload)
- NEW: moving between pages no longer reloads the site. Header, footer, language and theme stay in place; only the page content (<main>) is swapped, with a short fade (browser View Transition where supported)
- NEW: pages are prefetched (on touch/hover and once the browser is idle; skipped when Data Saver is on), so the switch is instant
- NEW: address bar shows clean URLs: /packages, /about, /contact?trip=..., and the home page as the site root. Direct visits to /about.html are cleaned up to /about. The real files are still *.html, so it works on GitHub Pages with no setup
- Back/forward buttons work; if anything fails (offline, fetch error) the link just opens as a normal page
- Faster first paint: the "wait for fonts" safety limit lowered from 800 ms to 400 ms
- FIX: after sending the contact form, the trip dropdown label now resets with the form (known issue #3)
- Code: tab filters and the contact form are bound by bindPage() in js/app.js, called again after every page swap

## v18 (mobile)
- FIX: Urdu text sat too high inside buttons, badges, group pills and inclusion boxes. Fixed at the font level (Gulzar ascent/descent override), so every Urdu button, pill and tab is centred
- Inclusions are now a tidy 2-column grid of equal tiles (tick + text) instead of ragged pills
- One type scale for the whole site (mobile): section title 1.6rem (was 2.2rem, which looked too big), card/item title 1.25rem, intro line .98rem, small labels .74rem, price 1.9rem. Section spacing tightened. Urdu has its own slightly smaller sizes
- Urdu dates now use the same Latin digits as price and days (were Urdu-script digits)
- Hotel distance text no longer leaves a single word alone on the last line

## v17 (mobile only)
- Mobile hero: photo now shows clearly at the top and fades into green; heading, text and buttons sit on solid green (no more dark murky photo behind the text). Buttons are equal width. Heading slightly smaller so it fits in 3-4 lines
- Mobile trust strip: three compact columns (label above value) instead of three stacked lines
- "Why travel with us" (home page): each point is a card with an SVG icon (checklist, hotel, chat)
- Desktop layout not touched (comes later)

## v16
- Home hero: full-width Kaaba photo with dark overlay and text on top (photo still linked online, fallback images/hero.jpg); Wikimedia credit text removed
- Package cards redesigned: departure date as heading, big price, badge ("Next departure" on the first trip, "In N days" on others), Madinah/Makkah rows with gold group pill, inclusions as compact chips, one main "Request a seat" button and a quiet WhatsApp button
- Contact page: Call and WhatsApp buttons, each phone number as a tappable row, address with "Open in Google Maps" button
- Each page now has its own title and description (English and Urdu titles); Open Graph / Twitter tags and images/og-image.jpg for link previews
- Text is selectable and copyable again (phone numbers, address); only photo/video drag-save and long-press menu stay blocked
- Version number no longer shown in the footer (kept in <html data-version>)
- New texts live in the X object in js/app.js (online content replaces T completely)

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
