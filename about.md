# Noori Tours and Travels: Website Guide (about.md)

> AI assistant ke liye: koi bhi kaam karne se pehle ye poori file padho, phir jis file ko badalna hai use kholo. Code aur ye file alag bolein to code sahi maana jaye.

## 1. Owner ke rules (hamesha follow karo)
- Owner Hinglish mein baat karta hai. Developer bhi hai.
- Code downloadable files / zip mein do (sirf inline ya hosted link nahi).
- Emoji ko icon ki tarah kabhi use mat karo. SVG icons use karo (`IC` object, `js/app.js`).
- Har update par zip ka naya version: `noori-tours-site-vNN.zip`.
- Har update par `VERSION` (`js/content.js`), `CHANGELOG.md` aur zaroorat ho to ye file update karo.

## 2. Business
- Noori Tours and Travels: Hajj aur Umrah services, Wakad, Pune.
- Tagline: "Your Journey… Our Priority…"
- WhatsApp: 919975233862
- Phones: 7709966592, 9422569896, 9975233862, 8856810310
- Address: So. No. 177/1/2, Adarsh Colony, Nr. Moraya Shop, Opp. Police St., Wakad Road, Wakad, Pune - 411027

## 3. Tech stack
- Static site: plain HTML, CSS, JavaScript. Koi framework, build step, npm, backend ya database nahi.
- Scripts normal `<script>` hain (ES modules nahi). Order zaroori: `content.js` -> `media.js` -> `remote.js` (remote.js hi `app.js` ko load karta hai).
- External: Google Fonts (Cormorant Garamond, Source Sans 3), Wikimedia (hero photo), pixcdn.co (hotel photos), Web3Forms (form), Google Drive (gallery), YouTube/Vimeo (zaroorat par).
- Self-hosted: Gulzar Urdu font (SIL OFL), hls.js (Apache 2.0).
- Run: `python3 -m http.server 8000`, phir `http://localhost:8000`. Service worker ke liye localhost ya HTTPS chahiye.

## 4. Files
```
index.html      Home: full-width hero, trust strip, 3 upcoming trips, why us, gallery preview (6), CTA
packages.html   Sab upcoming trips, filter All / Umrah / Hajj
hotels.html     HOTELS ke sab hotels
gallery.html    Photos/videos, filter All / Photos / Videos, WhatsApp share button
about.html      Website ka "About us" page (ye about.md se alag hai)
contact.html    Inquiry form, phones, office address (Google Maps link)
css/style.css   Poora design
js/content.js   Saara data aur English + Urdu text (default / backup copy)
js/remote.js    Live content Supabase se padhta hai, phir app.js start karta hai
js/media.js     Video/image link resolver aur custom video player
js/app.js       Header, footer, rendering, language, theme, lightbox, form, scroll effects
js/vendor/      hls.min.js + license
404.html        Redirect + page not found
sw.js           Cross-origin image cache
images/         logo.svg, logo-light.svg (abhi kahin use nahi), favicon.svg, hero.jpg (fallback), og-image.jpg (WhatsApp/social preview), hotel fallbacks
fonts/          Gulzar woff2 + license
media/gallery/  Local media folder, README.txt (link add karne ka tareeqa)
CHANGELOG.md    Version history
```

## 5. System kaise kaam karta hai
1. Har HTML page mein sirf structure hai: `#hdr`, `<main>`, `#ftr`. Head mein chhota script theme pehle set karta hai.
2. `app.js` header aur footer inject karta hai. Menu badalna ho to `links` array.
3. `apply()` language (`lang`, `dir`) set karta hai, har `data-i18n="key"` element mein `T[lang][key]` bharta hai, `{next}` aur `{from}` replace karta hai, phir `render()`.
4. `render()` page par jo container mile use bharta hai: `#pkgGrid`, `#galGrid`, `#galPreview`, `#hotelGrid`, `#pkgSelect`, `#phones`, `#callBtn`, `#waBtn`, `#addrText`, `#mapBtn`.
5. `localStorage` keys: `lang` (`en`/`ur`), `theme` (`light`/`dark`). Theme default system setting se.

### Page navigation (v19)
- Links `.html` files ko hi point karte hain (index.html, packages.html ...). `app.js` unpar click pakad kar page ka HTML fetch karta hai, sirf `<main>` badalta hai, `history.pushState` se clean URL dikhata hai (`/packages`, home = `./`). Header/footer/lang/theme reload nahi hote.
- `go()` swap karta hai, phir `setNav()`, `bindPage()`, `apply()`, `reveal()` chalte hain. Naya page-specific kaam (button/form handler) `bindPage()` mein daalo, top-level par nahi, warna dusre page par chalne ke baad kaam nahi karega.
- Naya page add karna ho to `PAGES` array (app.js) mein naam daalo aur `links` mein bhi.
- Pages prefetch hote hain (`getPage` cache). Koi bhi error aaye to normal page load hota hai.
- Clean URL (`/about`) tabhi use hota hai jab host use refresh par chala sake. `probe()` (app.js) har visit par `hotels` fetch karke check karta hai: seedha mile, ya `404.html` (jisme `<meta name="noori-404">` hai) mile, to `CLEAN=true`. Warna address bar mein `packages.html` hi rehta hai, to refresh par 404 kabhi nahi aata. Result `localStorage` (`noori_clean:<folder>`) mein rehta hai.
- `404.html`: `/about` jaise path ko `about.html` par bhejta hai, baaki ko "page not found" dikhata hai.
- Loading skeleton: pehli visit par CSS (`html.boot body::before`), slow page change par `SK` (app.js, 160 ms ke baad), photos par `.ld` class (load hone par lagti hai). Colours `--sk1/--sk2`.

## 6. Data (`js/content.js`)

### Naya trip
`PACKAGES` mein object add karo:
```js
{id:"u-YYYY-MM-DD", type:"umrah", /* ya "hajj" */ date:"YYYY-MM-DD", price:120000, days:16,
 en:{name:"Umrah Package"}, ur:{name:"عمرہ پیکیج"},
 flight:{en:"...", ur:"..."},
 hotels:[{id:"manarat",nights:10},{id:"hayah",nights:6,group:"optional"}],
 inc:["air","visa","stay","meal","ziyarat","bus","laundry","guide"]}
```
- Beeti hui date apne aap hide hoti hai; trips date ke hisab se sort hote hain.
- `hotels[].id` ka `HOTELS` mein hona zaroori hai.
- `inc` ki har key `T.en` aur `T.ur` dono mein honi chahiye.
- Abhi 2 trips: 14 Dec 2026 aur 20 Dec 2026, dono ₹1,20,000, 16 din.

### Hotel
`HOTELS.key = {city:"makkah"|"madinah", name, img, imgLocal, dist:{en,ur}}`
Abhi: Manarat Al Misk (Makkah), Hayah Al Masi (Madinah).

### Text / translation
Har nayi key `T.en` aur `T.ur` dono mein daalo. Dhyan: online content `T` ko poora replace karta hai, isliye v16 ke naye texts (hero eyebrow, card badges, Call / Maps button, page titles) `js/app.js` ke `X` object mein hain; `t()` pehle `T`, phir `X` dekhta hai. Dhyan: `hero_h`, `hero_p`, `t2`, `s_p` mein flight/route ya services text mein likhe hain, data se nahi aate.

### Live content (v12, Supabase)
- Admin panel (alag app, `noori-admin`) content ko Supabase table `site_content` mein publish karta hai. Website sirf padhti hai (public key, RLS se read-only).
- Order: online copy -> browser mein saved copy (`noori_content_v1`) -> `js/content.js` defaults. Page network ka intezaar nahi karta: saved copy turant dikhti hai, naya content aane par (agar badla ho) badal jata hai. Pehli visit par 0.7 sec tak intezaar, phir content.js. `<html class="boot">` page ko tab tak chhupata hai jab tak app.js taiyaar na ho (4 sec ka safety timeout).
- Online content khali ({}) ho to `content.js` hi dikhta hai. `content.js` ko delete mat karo, wahi backup hai.
- `SITE.WHATSAPP / VERSION / GALLERY_API` strings `remote.js` banata hai; baaki data (`CONTACT`, `GALLERY`, `HOTELS`, `PACKAGES`, `T`) usi jagah badal jata hai.
- Supabase project: `kivtknsecelojjpcdhew` (ap-south-1). Key `remote.js` mein hai, ye public key hai aur secret nahi.

### Seat requests (v14)
- Contact form `submit_seat_request` (Supabase function) ko call karta hai. Table `seat_requests` ko sirf admin padh/badal sakta hai (RLS + 2-step). Visitor sirf bhej sakta hai.
- Function phone ko 10-digit mein theek karta hai, 10 minute mein same phone+trip dobara ho to ignore, ek minute mein 20 se zyada ho to rok deta hai.
- Trip par `seats` (total) aur `booked` ho to card par "N seats left" dikhta hai. Ye admin panel ke trip editor se set hota hai.
- Web3Forms ab use nahi hota.

## 7. Gallery aur video player (`js/media.js`)
- `GALLERY` item: `{type:"video"|"image", url, mirrors?:[], cap?:{en,ur}, poster?, player?:"embed"}`
- `norm()` (app.js) -> `resolveVideo()` / `resolveImage()`.
- Sources: Google Drive, Dropbox, OneDrive, YouTube, Vimeo (apna player), HLS `.m3u8`, direct mp4/webm.
- `mirrors` sirf videos ke liye: source fail ho to agla try hota hai. Sab fail hon to host ka embed, warna error + link.
- Lightbox: swipe, arrows, Esc. Player: play, seek, mute, speed, fullscreen, keyboard (Space/K, arrows, M, F).
- `GALLERY_API` (abhi khali): JSON array ya `{items:[...]}` URL. Ye future admin panel ke liye hai. Fail ho to local `GALLERY` rehta hai.

## 8. Baaki features
- Inquiry form: Supabase `submit_seat_request` ko POST, `botcheck` spam trap, custom dropdown (`enhanceSelect`).
- WhatsApp: floating button aur har trip card par pre-filled message.
- Header scroll down par jata, scroll up par aata hai. Back-to-top button progress ring ke saath.
- Scroll reveal animation; reduced-motion ka khayal.
- Photos/videos: drag-save aur long-press menu band (sirf deterrent). Text select aur copy ho sakta hai (v16).
- `sw.js`: sirf dusre domain ki images cache (max 150). Purana cache hatane ke liye `CACHE` naam badlo.
- `VERSION` footer mein nahi dikhta (v16); `<html data-version>` mein hai, DevTools se dekh sakte ho.
- Package card (v16): date heading, bada price, "Next departure" / "In N days" badge, hotel rows (group gold pill), inclusions chips, ek main button + WhatsApp.
- Home hero (v16, mobile reworked in v17: photo on top fading into green, text below): full-width Kaaba photo (Wikimedia link, `?width=1600`), credit text hata diya; online photo fail ho to `images/hero.jpg`.
- Har page ka alag title (`X.pt` + HTML) aur meta description; Open Graph tags HTML head mein.

## 9. Design rules
- **Type scale (mobile, v18)**: har cheez ka ek role hai, naya element banao to wahi size lo. h1 = page title (inner pages 2rem, home hero ~2.1-2.4rem) | h2 = section title 1.6rem | h3 = card / item title 1.25rem (trip ki date bhi isi size mein) | `.sub` = h2 ke neeche ek line intro .98rem | label = chhota uppercase tag .74rem (`.dep .pk-lbl .sc .eyebrow .ci .trust b`) | price = figure 1.9rem. Urdu mein sizes thode chhote (h2 1.45rem, h3 1.15rem) aur labels uppercase/letter-spacing ke bina. Section padding 44px. Desktop sizes abhi purane hain (baad mein isi scale par laane hain).
- **Urdu text centering (v18)**: Gulzar font ka ink box mein upar baith jata tha (buttons, pills, badges). `css/style.css` ke `@font-face` mein `ascent-override:170%; descent-override:100%` laga hai, isse sab jagah ek saath theek hota hai (Chrome/Android/Firefox). Agar iPhone Safari mein ab bhi thoda upar dikhe to Safari ke liye alag padding-fix chahiye.
- Urdu mein tareekh ke digits Latin hain (`ur-IN-u-nu-latn`) taaki price, din aur tareekh ek jaise dikhein.
- Inclusions: 2-column barabar tiles (`.chips`), tick icon + text.
- Colors CSS variables mein (`:root`): green `#0E3B2E`, gold `#B8913A`, stone `#F1F4F1`. Dark theme: `html[data-theme=dark]`.
- Urdu RTL hai: `left/right` ki jagah `inset-inline`, `margin-inline` use karo.
- Mobile menu breakpoint 760px. Touch targets 44px (bahut chhoti screen par 40px).
- `#hdr,#ftr{display:contents}` mat hatao, warna sticky header toot jayega.
- CSS mein baad ke rules pehle walon ko override karte hain; badalne se pehle poori file mein selector search karo.

## 10. Pending / known issues (code padh kar mile)
1. (v14 mein fix) Contact form ab Supabase mein save karta hai, Web3Forms ki zaroorat nahi.
2. 20 Dec 2026 ke baad koi trip nahi; naye dates add na hue to "to be announced" dikhega.
3. (v19 mein fix) Form submit ke baad dropdown ka label ab reset hota hai.
4. (v12 mein fix) "Aaj" ki date ab local time se banti hai.
5. (v12) Online data `remote.js` mein sanitize hota hai (< > " hat jate hain, URL sirf https / media/ / images/). `js/content.js` ka data developer ka hota hai, wo sanitize nahi hota.
6. (v16 mein fix) Har page ka alag title aur description.
7. (v16 mein fix) Phone number / address ab copy ho sakta hai.
8. `og:image` abhi relative path (`images/og-image.jpg`) hai. WhatsApp preview ke liye full URL chahiye (`https://<domain>/images/og-image.jpg`); site ka live domain milte hi 6 HTML pages mein badalna hai. `og:url` aur canonical bhi tab add karo.
9. Contact page par Google Maps embed nahi hai (pin sahi nahi aaya to bura lagta hai). Office ka exact Maps link milne par add karna hai.

## 11. Kaam ke baad check
- 6 pages, English + Urdu, light + dark.
- Page badalte waqt reload na ho (header jagah par rahe), back button chale, address bar mein .html na dikhe, contact page par "Request a seat" se trip pehle se chuni ho.
- Mobile aur desktop width.
- Gallery lightbox aur video, contact form, WhatsApp links.
- Browser console mein errors.

## 12. v21 improvements
- Canonical, Open Graph, Twitter metadata aur XML sitemap har public page ke liye set hain.
- Contact form mein consent checkbox aur stricter name, phone, people aur message limits hain.
- Live Supabase content sirf approved media hosts ke URLs accept karta hai.
- Deployment se pehle workflow index.html aur required public pages verify karta hai.
