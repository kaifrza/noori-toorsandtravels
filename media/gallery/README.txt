GALLERY: photos aur videos kisi bhi cloud se. Sab videos humare apne player mein chalti hain.

Kaise add karein
  js/content.js ke GALLERY array mein ek line add karo (naya item upar rakho, wo pehle dikhega):
    {type:"video", url:"<koi bhi video link>", cap:{en:"Group at Madinah", ur:"مدینہ میں گروپ"}},
    {type:"image", url:"<koi bhi photo link>"},
  cap aur poster (thumbnail link) optional hain.

Kaun-kaun si cloud / link chalti hai
  Google Drive      share link (Anyone with the link)         -> apne player mein, fail ho to Drive player
  Dropbox           share link (www.dropbox.com/...)           -> apne player mein
  OneDrive          share link (1drv.ms / onedrive.live.com)   -> apne player mein (personal OneDrive best)
  YouTube           watch / youtu.be / shorts link             -> apne controls ke saath (YouTube ka player andar chalta hai)
  Vimeo             vimeo.com/123456                            -> Vimeo ka apna player (unki shart ki wajah se)
  HLS               .m3u8 link (Bunny Stream, Cloudflare Stream, Mux) -> apne player mein
  Direct file       .mp4 / .webm / .mov ka seedha link: Cloudflare R2 (r2.dev ya apna domain), Backblaze B2, AWS S3,
                    Cloudinary, Firebase Storage, Supabase, GitHub raw, apna server, ya is folder ki file (src:"media/gallery/x.mp4")
  Mega / Telegram / WhatsApp links seedha play nahi hote (unka seedha file link nahi milta).

Mirrors (free storage ka fayda)
    {type:"video", url:"<link 1>", mirrors:["<link 2>", "<link 3>"]}
  Pehla link na chale (limit khatam, file hat gayi) to site apne aap agla link try karti hai.
  Ek hi video ko 2-3 free clouds par rakh kar bharosa badhao.

Player ko forcibly alag chalana ho
  player:"embed"  -> us host ka apna player (jahan available ho: Drive, YouTube, Vimeo)

Tips
  - Video: MP4 (H.264 + AAC), 30-90 second, jitni chhoti utni tez.
  - Photo: JPG/WebP, 1600px chaudai se zyada nahi.
  - Customers ki photo/video lagane se pehle unki ijazat lo.
  - Admin panel aane par js/content.js mein GALLERY_API = "https://.../gallery.json" set karo; wahan se yehi items aayenge.
