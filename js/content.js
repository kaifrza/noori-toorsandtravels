// ====== CLIENT CONTENT (sirf yahi file badalni hai) ======
const WHATSAPP = "919975233862"; // WhatsApp number (country code 91 + number)
const CONTACT = {
  phones: ["7709966592","9422569896","9975233862","8856810310"],
  address: "So. No. 177/1/2, Adarsh Colony, Nr. Moraya Shop, Opp. Police St., Wakad Road, Wakad, Pune - 411027"
};
/* ===== TRIPS: har batch ek object. Naya trip = ek object add karo. Purani date apne aap hide ho jati hai. =====
   date: "YYYY-MM-DD", price: number (INR), hotels: [{id, nights, group?}]  (id = HOTELS ka key) */
const VERSION = "v25";
/* ===== GALLERY: photos + videos from ANY cloud =====
   Paste the share link as url. All videos play in our own player. Supported:
   Google Drive, Dropbox, OneDrive, YouTube, Vimeo (its own player), HLS (.m3u8), and direct file links
   (Cloudflare R2, Backblaze B2, S3, Cloudinary, Firebase, GitHub, your own server...).
   {type:"video", url:"<any link>", cap:{en:"..", ur:".."}, poster:"<thumbnail link, optional>"}
   {type:"video", url:"<link 1>", mirrors:["<link 2>","<link 3>"]}   <- tried in order if one host fails or hits its limit
   {type:"image", url:"<any image link>"}
   Details: media/gallery/README.txt. Later the admin panel can serve these same items from GALLERY_API. */
const GALLERY_API = "";
const GALLERY = [
 {type:"video", url:"https://drive.google.com/file/d/1BLXOpc9GROKW_dKQHfO45QVV6Scpsjaf/view?usp=drivesdk"},
 {type:"image", url:"https://drive.google.com/file/d/1_tTOI4BfzKTfUG_v8L7du2YHK_-oEih5/view?usp=drivesdk"}
];
/* HOTELS: img = online photo (hotel booking CDN), imgLocal = fallback if the link ever breaks. dist = distance text (en/ur). */
const HOTELS = {
  manarat:{city:"makkah", name:"Manarat Al Misk",
    img:"https://pixcdn.co/photos/700x500/16876/1687657/1687657912.webp", imgLocal:"images/hotel-manarat-al-misk.jpg",
    dist:{en:"About 1 km, 13 min walk from Haram", ur:"حرم سے تقریباً 1 کلومیٹر، 13 منٹ پیدل"}},
  hayah:{city:"madinah", name:"Hayah Al Masi",
    img:"https://pixcdn.co/photos/700x500/15897/1589779/1589779714.webp", imgLocal:"images/hotel-hayah-al-masi.jpg",
    dist:{en:"Under 1 km, about 14 min walk from Masjid an-Nabawi", ur:"مسجد نبوی سے 1 کلومیٹر سے کم، تقریباً 14 منٹ پیدل"}}
};
const PACKAGES = [
 {id:"u-2026-12-14", type:"umrah", date:"2026-12-14", price:120000, days:16,
  en:{name:"Umrah Package"}, ur:{name:"عمرہ پیکیج"},
  flight:{en:"flyadeal direct flight, BOM–JED / JED–BOM", ur:"فلائی ایڈیل ڈائریکٹ فلائٹ، BOM–JED / JED–BOM"},
  hotels:[{id:"manarat",nights:10},{id:"hayah",nights:6,group:"Qtafat Group"}],
  inc:["air","visa","stay","meal","ziyarat","bus","laundry","guide"]},
 {id:"u-2026-12-20", type:"umrah", date:"2026-12-20", price:120000, days:16,
  en:{name:"Umrah Package"}, ur:{name:"عمرہ پیکیج"},
  flight:{en:"flyadeal direct flight", ur:"فلائی ایڈیل ڈائریکٹ فلائٹ"},
  hotels:[{id:"manarat",nights:10},{id:"hayah",nights:6,group:"Haya Group"}],
  inc:["air","visa","stay","meal","ziyarat","bus","laundry","guide"]}
];
const T = {
 en:{brand:"Noori Tours and Travels",tag:"Your Journey… Our Priority…",n_home:"Home",n_pk:"Packages",n_ht:"Hotels",top:"Back to top",n_gl:"Gallery",n_ab:"About",n_ct:"Contact",
  hero_h:"Umrah packages from Pune, with direct flights to Jeddah.",
  hero_p:"Hotels close to the Haram, visa, meals and an experienced guide included. Next departure: {next}.",
  cta_inq:"Send an inquiry",cta_view:"See trips",
  t1_b:"Next departure:",t1:"{next}",t2_b:"Flight:",t2:"flyadeal direct, Mumbai–Jeddah",t3_b:"Price:",t3:"from {from}",
  ft_h:"Upcoming trips",ft_sub:"We send groups at different times. Every batch has its own date and hotels.",all_pk:"View all trips",
  tba:"to be announced",no_trips:"New departure dates will be announced soon. Please call us.",
  gl_h:"Our guests and their journeys",gl_sub:"Moments from our Umrah trips, shared with our guests' permission.",gl_all:"All",gl_ph:"Photos",gl_vd:"Videos",
  gl_empty:"Photos and videos from our trips will appear here soon.",gl_more:"View gallery",gl_close:"Close",gl_prev:"Previous",gl_next:"Next",gl_share:"Travelled with us? Send us your photos on WhatsApp",gl_play:"Play video",vp_label:"Video player",vp_play:"Play",vp_pause:"Pause",vp_seek:"Seek",vp_mute:"Mute / unmute",vp_speed:"Playback speed",vp_full:"Full screen",vp_err:"This video could not be loaded. Please try again later.",vp_open:"Open video in a new tab",
  ht_h:"Our hotels",ht_sub:"Hotels can change from trip to trip. Check the trip card for your date.",
  wy_h:"Why travel with us",wy_sub:"Umrah is a trip of a lifetime. We plan every detail.",
  w1_h:"Clear inclusions",w1:"Air ticket, visa, hotels, meals, ziyarat and transport are listed upfront.",
  w2_h:"Hotels near the Haram",w2:"Comfortable stays near the Haram in both Makkah and Madinah.",
  w3_h:"Always reachable",w3:"Call or WhatsApp us before, during and after your trip.",
  band_h:"Ready to book your Umrah?",band_p:"Send your details and we will call you back.",
  pk_h:"Our packages",pk_sub:"Each batch has its own departure date and hotels. Call or WhatsApp to confirm seats.",
  f_all:"All",f_umrah:"Umrah",f_hajj:"Hajj",inq:"Inquire on WhatsApp",
  dep:"Departure",days:"days",hotels:"Hotels",inc_h:"Inclusions",fl:"Flight",
  makkah:"Makkah",madinah:"Madinah",nights:"nights",
  air:"Air ticket",visa:"Visa",stay:"Accommodation",meal:"Indian buffet meal",ziyarat:"Local ziyarat",bus:"Travel in luxury buses",laundry:"Unlimited laundry",guide:"Experienced guide",
  ab_h:"About us",ab_sub:"Hajj & Umrah services from Pune, with care at every step.",
  s_h:"Who we are",s_p:"Noori Tours and Travels is a Hajj and Umrah service based in Wakad, Pune. We organise group Umrah trips from Mumbai to Jeddah on direct flights and look after the whole journey: visa, air ticket, hotels, Indian buffet meals, local ziyarat and travel by luxury bus. An experienced guide stays with your group from departure to return, so you can focus on your ibadah.",
  l_h:"How we work",l_p:"We do not run a single fixed trip. We send groups at different times, and every batch has its own departure date, hotels and price. All of it is listed openly on our Packages page, and hotels can change from one trip to another, so please check the card for your date. Questions? Call or WhatsApp us any time before, during or after your trip.",
  ct_h:"Contact us",ct_sub:"Send an inquiry or call us directly.",
  i_phone:"Phone",i_addr:"Office",
  f_name:"Full name",f_phone:"Phone / WhatsApp",f_type:"Package",f_people:"Number of people",f_msg:"Message (optional)",f_send:"Send inquiry",f_consent:"I agree that Noori Tours may use these details to respond to my inquiry.",
  s_ok:"Sent. We will contact you soon.",s_err:"Could not send. Please call or message us on WhatsApp.",s_wait:"Sending…",
  wa:"WhatsApp us",wa_msg:"Assalamu alaikum, I want details about",other:"Not sure yet",rights:"All rights reserved."},
 ur:{brand:"نوری ٹورز اینڈ ٹریولز",tag:"آپ کا سفر… ہماری ترجیح…",n_home:"ہوم",n_pk:"پیکیجز",n_ht:"ہوٹل",top:"اوپر جائیں",n_gl:"گیلری",n_ab:"ہمارے بارے میں",n_ct:"رابطہ",
  hero_h:"پونے سے عمرہ پیکیجز، جدہ کے لیے ڈائریکٹ فلائٹ کے ساتھ۔",
  hero_p:"حرم کے قریب ہوٹل، ویزا، کھانا اور تجربہ کار گائیڈ شامل ہیں۔ اگلی روانگی: {next}۔",
  cta_inq:"معلومات حاصل کریں",cta_view:"سفر دیکھیں",
  t1_b:"اگلی روانگی:",t1:"{next}",t2_b:"فلائٹ:",t2:"فلائی ایڈیل ڈائریکٹ، ممبئی–جدہ",t3_b:"قیمت:",t3:"{from} سے",
  ft_h:"آنے والے سفر",ft_sub:"ہم مختلف اوقات میں گروپ بھیجتے ہیں۔ ہر گروپ کی اپنی تاریخ اور ہوٹل ہوتے ہیں۔",all_pk:"تمام سفر دیکھیں",
  tba:"جلد اعلان کیا جائے گا",no_trips:"نئی روانگی کی تاریخیں جلد بتائی جائیں گی۔ براہ کرم کال کریں۔",
  gl_h:"ہمارے مہمان اور ان کے سفر",gl_sub:"ہمارے عمرہ سفر کے لمحات، مہمانوں کی اجازت سے۔",gl_all:"سب",gl_ph:"تصاویر",gl_vd:"ویڈیوز",
  gl_empty:"ہمارے سفر کی تصاویر اور ویڈیوز جلد یہاں نظر آئیں گی۔",gl_more:"گیلری دیکھیں",gl_close:"بند کریں",gl_prev:"پچھلا",gl_next:"اگلا",gl_share:"ہمارے ساتھ سفر کیا؟ اپنی تصاویر واٹس ایپ پر بھیجیں",gl_play:"ویڈیو چلائیں",vp_label:"ویڈیو پلیئر",vp_play:"چلائیں",vp_pause:"روکیں",vp_seek:"آگے پیچھے کریں",vp_mute:"آواز بند / چالو",vp_speed:"رفتار",vp_full:"فل سکرین",vp_err:"یہ ویڈیو لوڈ نہیں ہو سکی۔ براہ کرم بعد میں دوبارہ کوشش کریں۔",vp_open:"ویڈیو نئے ٹیب میں کھولیں",
  ht_h:"ہمارے ہوٹل",ht_sub:"ہوٹل ہر سفر کے ساتھ بدل سکتے ہیں۔ اپنی تاریخ کا کارڈ دیکھیں۔",
  wy_h:"ہمارے ساتھ کیوں",wy_sub:"عمرہ زندگی کا اہم سفر ہے۔ ہم ہر چیز کا خیال رکھتے ہیں۔",
  w1_h:"واضح سہولیات",w1:"ہوائی ٹکٹ، ویزا، ہوٹل، کھانا، زیارات اور ٹرانسپورٹ پہلے سے درج ہیں۔",
  w2_h:"حرم کے قریب ہوٹل",w2:"مکہ اور مدینہ دونوں میں حرم کے قریب آرام دہ رہائش۔",
  w3_h:"ہر وقت رابطہ",w3:"سفر سے پہلے، دوران اور بعد میں کال یا واٹس ایپ کریں۔",
  band_h:"عمرہ بک کرنے کے لیے تیار ہیں؟",band_p:"اپنی تفصیل بھیجیں، ہم آپ کو کال کریں گے۔",
  pk_h:"ہمارے پیکیجز",pk_sub:"ہر گروپ کی اپنی روانگی کی تاریخ اور ہوٹل ہوتے ہیں۔ سیٹ کنفرم کرنے کے لیے کال یا واٹس ایپ کریں۔",
  f_all:"سب",f_umrah:"عمرہ",f_hajj:"حج",inq:"واٹس ایپ پر معلومات لیں",
  dep:"روانگی",days:"دن",hotels:"ہوٹل",inc_h:"شامل سہولیات",fl:"فلائٹ",
  makkah:"مکہ",madinah:"مدینہ",nights:"راتیں",
  air:"ہوائی ٹکٹ",visa:"ویزا",stay:"رہائش",meal:"انڈین بوفے کھانا",ziyarat:"مقامی زیارات",bus:"لگژری بسوں میں سفر",laundry:"لامحدود لانڈری",guide:"تجربہ کار گائیڈ",
  ab_h:"ہمارے بارے میں",ab_sub:"پونے سے حج اور عمرہ خدمات، ہر قدم پر خیال کے ساتھ۔",
  s_h:"ہم کون ہیں",s_p:"نوری ٹورز اینڈ ٹریولز پونے کے واکڑ علاقے میں قائم حج اور عمرہ خدمات کا ادارہ ہے۔ ہم ممبئی سے جدہ تک ڈائریکٹ فلائٹ کے ساتھ گروپ عمرہ کا انتظام کرتے ہیں اور پورے سفر کا خیال رکھتے ہیں: ویزا، ہوائی ٹکٹ، ہوٹل، انڈین بوفے کھانا، مقامی زیارات اور لگژری بس کا سفر۔ ایک تجربہ کار گائیڈ روانگی سے واپسی تک آپ کے گروپ کے ساتھ رہتا ہے تاکہ آپ سکون سے عبادت پر توجہ دے سکیں۔",
  l_h:"ہمارا طریقہ",l_p:"ہم صرف ایک مقررہ سفر نہیں چلاتے۔ ہم مختلف اوقات میں گروپ بھیجتے ہیں اور ہر گروپ کی اپنی روانگی کی تاریخ، ہوٹل اور قیمت ہوتی ہے۔ سب کچھ ہمارے پیکیجز کے صفحے پر کھلے طور پر درج ہے۔ ہوٹل ہر سفر کے ساتھ بدل سکتے ہیں، اس لیے اپنی تاریخ کا کارڈ ضرور دیکھیں۔ کوئی سوال ہو تو سفر سے پہلے، دوران یا بعد میں کسی بھی وقت کال یا واٹس ایپ کریں۔",
  ct_h:"ہم سے رابطہ کریں",ct_sub:"معلومات بھیجیں یا ہمیں براہ راست کال کریں۔",
  i_phone:"فون",i_addr:"دفتر",
  f_name:"پورا نام",f_phone:"فون / واٹس ایپ",f_type:"پیکیج",f_people:"افراد کی تعداد",f_msg:"پیغام (اختیاری)",f_send:"بھیجیں",f_consent:"میں اجازت دیتا/دیتی ہوں کہ نوری ٹورز میری انکوائری کا جواب دینے کے لیے یہ تفصیلات استعمال کرے۔",
  s_ok:"بھیج دیا گیا۔ ہم جلد رابطہ کریں گے۔",s_err:"بھیجا نہیں جا سکا۔ براہ کرم کال یا واٹس ایپ کریں۔",s_wait:"بھیجا جا رہا ہے…",
  wa:"واٹس ایپ کریں",wa_msg:"السلام علیکم، مجھے اس پیکیج کی تفصیل چاہیے:",other:"ابھی طے نہیں",rights:"جملہ حقوق محفوظ ہیں۔"}
};
