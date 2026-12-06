/* Handy Glass & Door — Google tag + lead tracking.
   Google Ads: AW-16544169892 + AW-10895484557. GA4: G-8XYVMDCZXR. */
(function(){
  var ADS_ID="AW-16544169892";
  var LEAD_LABEL="AW-16544169892/V6n9CKDk0LUZEKT_79A9"; // "Enviar formulario de clientes potenciales"
  var LEAD_LABEL_530="AW-10895484557/aUgdCN6MycYdEI3Nr8so"; // Cuenta 530: "Submit lead form (1)" (creada 6 dic 2026)
  var GA4_ID="G-8XYVMDCZXR";
  // Optional extra Google Ads conversion labels; fill in when created in Google Ads.
  var LABELS={call:"AW-10895484557/y-UCCOGMycYdEI3Nr8so",whatsapp:"AW-10895484557/V29BCI2wxbMdEI3Nr8so",text:"",booking:"AW-10895484557/iczaCLam8s0ZEI3Nr8so"}; // call = cuenta 530 "Click to call" (creada 6 dic 2026); booking = cuenta 530 "Registro"

  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=window.gtag||gtag;
  gtag("js",new Date());
  gtag("config",ADS_ID);
  gtag("config","AW-10895484557"); // 2nd Google Ads account (campaign "Search Sliding Glass Door Repair")
  if(GA4_ID)gtag("config",GA4_ID);

  // Keep Google Ads click ids (gclid/gbraid/wbraid) when a visitor goes to the booking form.
  var CLICK_KEYS=["gclid","gbraid","wbraid"];
  try{var qs=new URLSearchParams(location.search);CLICK_KEYS.forEach(function(k){var v=qs.get(k);if(v)sessionStorage.setItem("hgd_"+k,v);});}catch(e){}
  function withClickIds(url){
    try{var u=new URL(url,location.href);CLICK_KEYS.forEach(function(k){var v=sessionStorage.getItem("hgd_"+k);if(v&&!u.searchParams.get(k))u.searchParams.set(k,v);});return u.toString();}catch(e){return url;}
  }
  var lang=(document.documentElement.lang||"en").slice(0,2);
  function ev(name,params){params=params||{};params.page_language=lang;params.page_path=location.pathname;window.gtag("event",name,params);}
  function lead(kind){ev("generate_lead",{lead_type:kind});window.gtag("event","conversion",{send_to:LEAD_LABEL});window.gtag("event","conversion",{send_to:LEAD_LABEL_530,value:1.0,currency:"USD"});}
  function contact(kind){ev("contact_click",{method:kind});if(LABELS[kind])window.gtag("event","conversion",{send_to:LABELS[kind],value:1.0,currency:"USD"});}

  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
    var h=a.getAttribute("href")||"";
    if(a.id==="sendWa"||a.id==="sendSms"){lead(a.id==="sendWa"?"designer_whatsapp":"designer_text");return;}
    if(h.indexOf("tel:")===0)contact("call");
    else if(h.indexOf("sms:")===0)contact("text");
    else if(h.indexOf("wa.me/")>-1||h.indexOf("api.whatsapp.com")>-1)contact("whatsapp");
    else if(h.indexOf("book.hgdslidingdoor-repair.com")>-1||h.indexOf("hgd-online-booking.handyglassanddoor.chatgpt.site")>-1||h.indexOf("book.housecallpro.com")>-1){a.href=withClickIds(a.href);contact("booking");}
  },true);

  document.addEventListener("submit",function(e){
    var f=e.target;if(!f||!f.id)return;
    if(f.id==="est")lead("estimate_form");
    else if(f.id==="qform")ev("designer_estimate_created",{});
  },true);

  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("#dlPdf,#dlHtml");
    if(b)ev("designer_estimate_download",{format:b.id==="dlPdf"?"pdf":"html"});
  },true);
})();
