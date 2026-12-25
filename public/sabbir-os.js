/* ---------- Entrance intro: tap to skip, ~2.8s max ---------- */
(function(){
  var el=document.getElementById('intro'); if(!el) return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.remove();return;}
  var done=false;
  function finish(){
    if(done) return; done=true;
    el.classList.add('done');
    document.documentElement.classList.add('intro-done');
    setTimeout(function(){el.remove();},620);
  }
  el.addEventListener('pointerdown',finish);
  setTimeout(finish,2350);
})();


var $=function(s){return document.querySelector(s)}, $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};

/* ---------- Data (real work only) ---------- */
var ICONS={
  overview:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',
  products:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/></svg>',
  skills:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>',
  journey:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
  hire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7l-4-4H5.6a2 2 0 0 0-1.4.6L3.6 5.6a2 2 0 0 0-.6 1.4V16a2 2 0 0 0 2 2Z"/></svg>',
  flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  layout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
  bot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>',
  pizza:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 11h.01"/><path d="M11 15h.01"/><path d="M16 16h.01"/><path d="m2 16 20 6-6-20A20 20 0 0 0 2 16"/><path d="M5.71 17.11a17.04 17.04 0 0 1 11.4-11.4"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  store:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>',
  calculator:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>',
  utensils:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
  fuel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5"/></svg>',
  github:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36.78 1.06.78 2.15v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  external:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  chevL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  chevR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>'
};
var NAV=[
  {id:'overview',label:'Overview',badge:'LIVE'},
  {id:'products',label:'Products',badge:'12'},
  {id:'skills',label:'Skills Engine',badge:''},
  {id:'journey',label:'Journey Log',badge:''},
  {id:'hire',label:'Hire Me',badge:'OPEN'}
];
var GH_PROFILE='https://github.com/Sabbirromanbai';
var PRODUCTS=[
  {id:'gashisab',name:'GasHisab',cat:'saas',catLabel:'SAAS · LPG DEALERS',icon:'flame',color:'linear-gradient(140deg,#ffb454,#ff7a45)',status:'live',statusLabel:'LIVE',
   shotUrl:'gashisab — LPG dealer dashboard',github:'https://github.com/Sabbirromanbai/GasHisab-client',live:'https://gashisab-web.sabbirbai811.workers.dev',
   slides:[{src:'/assets/products/gashisab.webp',label:'Bangla homepage + dashboard'},{src:'/assets/products/gashisab-2.webp',label:'Run your LPG business'},{src:'/assets/products/gashisab-3.webp',label:'FAQ in Bangla'}],
   desc:'LPG dealer SaaS for Bangladesh — stock, refill, customer & plant ledgers, daily hisab. Zero-training UI with plain labels.',
   stack:['React','Node.js','PostgreSQL','Cloudflare'],price:'৳499/mo · 1st month free',users:'LPG dealers, Chattogram first',
   detail:'My dream project and top career priority. Dealers track full/empty cylinders, send empties to plant for refill, and keep customer and plant ledgers fully separate. Historical prices are never overwritten, money is stored in integer poisha, and an in-app AI assistant turns dealer Bangla into hisab entries.'},
  {id:'chamber',name:'Chamber Serial Lite',cat:'saas',catLabel:'SAAS · HEALTHCARE',icon:'ticket',color:'linear-gradient(140deg,#2dd4bf,#0ea5a4)',status:'live',statusLabel:'LIVE',
   shotUrl:'chamber-serial-lite — live serial',github:'https://github.com/Sabbirromanbai/chamber-serial-lite',live:'https://chamber-serial-lite.sabbirbai811.workers.dev',
   slides:[{src:'/assets/products/chamber.webp',label:'Live serial homepage'},{src:'/assets/products/chamber-2.webp',label:'Staff + patient demo'},{src:'/assets/products/chamber-3.webp',label:'Patient serial screen'}],
   desc:'Patient serial & queue app for doctor chambers. Patients join by QR — no login, no app install.',
   stack:['Next.js','Neon DB','Cloudflare','QR Flow'],price:'৳499/mo single · ৳999/mo multiple',users:'Doctor chambers',
   detail:'Four server-enforced roles, login-free patients via per-chamber QR code, expired chambers auto-block, and manual bKash/Nagad/Rocket payment claims that I approve. Demo-led sales: show it working, then sell.'},
  {id:'pizzabari',name:'PizzaBari',cat:'app',catLabel:'FOOD DELIVERY PLATFORM',icon:'pizza',color:'linear-gradient(140deg,#fb923c,#ef4444)',status:'live',statusLabel:'LIVE',
   shotUrl:'pizzabari — pizza ordering platform',github:'https://github.com/Sabbirromanbai/Assignment-9-client',live:'https://assignment-9-client-nine.vercel.app/',
   slides:[{src:'/assets/products/pizzabari.webp',label:'Homepage'},{src:'/assets/products/pizzabari-2.webp',label:'Admin dashboard'},{src:'/assets/products/pizzabari-3.webp',label:'Sign in'},{src:'/assets/products/pizzabari-4.webp',label:'Vendor subscription'}],
   desc:'Full-stack pizza ordering platform — customers order for a chosen delivery date, vendors manage menu & orders, premium vendors get featured placement.',
   stack:['Next.js 16','React 19','TypeScript','Tailwind CSS 4'],price:'Live website',users:'Customers, vendors & admin',
   detail:'Role-based dashboards for Customers, Vendors and Admin. Customers browse and order pizzas for a chosen delivery date, vendors manage their menu and orders, and premium vendors get featured placement on the homepage through a subscription flow. Pizza mood, Deshi attitude.'},
  {id:'haatbazaar',name:'HaatBazaar',cat:'shop',catLabel:'E-COMMERCE PLATFORM',icon:'store',color:'linear-gradient(140deg,#22c55e,#f59e0b)',status:'build',statusLabel:'IN BUILD',
   shotUrl:'haatbazaar — online shop',github:'https://github.com/Sabbirromanbai/haatbazaar',live:'https://haatbazaar.vercel.app',
   slides:[{src:'/assets/products/haatbazaar.webp',label:'Storefront'},{src:'/assets/products/haatbazaar-2.webp',portrait:true,label:'Product page · mobile'},{src:'/assets/products/haatbazaar-3.webp',label:'Deal hero'}],
   desc:'Bangladeshi e-commerce website — 58 real products, 6 categories, cart, wishlist, orders, cash on delivery + bKash. Hater jinish, ghore boshe.',
   stack:['React 19','TypeScript','Tailwind CSS 4','Drizzle ORM'],price:'COD + bKash checkout',users:'Online shoppers, Bangladesh',
   detail:'A clean, simple e-commerce platform built for Bangladeshi shoppers: search, category shelves, deal slider, product details, cart and orders — all prices in taka, no dollar confusion. ৳2,500+ order-e delivery FREE, cash on delivery or bKash.'},
  {id:'stockpilot',name:'StockPilot Pro',cat:'app',catLabel:'APP · WHOLESALE / DISTRIBUTOR',icon:'box',color:'linear-gradient(140deg,#5eb1ff,#7c6cff)',status:'build',statusLabel:'IN BUILD',
   shotUrl:'stockpilot-pro — wholesale dashboard',github:GH_PROFILE,live:'https://wa.me/8801608941748?text=Hello%20Sabbir%2C%20I%20want%20a%20StockPilot%20Pro%20demo',liveLabel:'Request Demo',
   slides:[{src:'/assets/products/stockpilot.webp',label:'Dashboard'},{src:'/assets/products/stockpilot-2.webp',label:'Products'},{src:'/assets/products/stockpilot-3.webp',label:'Sales'},{src:'/assets/products/stockpilot-4.webp',label:'Invoice'}],
   desc:'Wholesale & distributor system — Flutter offline-first mobile app + web dashboard + API.',
   stack:['Flutter','Next.js','NestJS','PostgreSQL'],price:'Marketplace $79–$129 planned',users:'Wholesalers & distributors',
   detail:'Maybe the best project of my life. Full spec: offline-first Flutter app, Next.js web, NestJS + PostgreSQL backend. Regression suite passed 274/274 on the real API + database. Premium colourful mobile login with glassmorphism and animation.'},
  {id:'novaadmin',name:'NovaAdmin',cat:'template',catLabel:'TEMPLATE · FOR SALE',icon:'layout',color:'linear-gradient(140deg,#c8f169,#7fb80f)',status:'sale',statusLabel:'FOR SALE',
   shotUrl:'novaadmin — Next.js dashboard template',github:GH_PROFILE,live:'https://www.sellanycode.com/item/29222/novaadmin-nextjs-admin-dashboard-template-with-auth-billing-ui-and-command-palette',liveLabel:'View Listing',
   slides:[{src:'/assets/products/novaadmin.webp',label:'Landing page'},{src:'/assets/products/novaadmin-2.webp',label:'Dark overview'},{src:'/assets/products/novaadmin-3.webp',label:'Analytics'},{src:'/assets/products/novaadmin-4.webp',label:'Premium login'}],
   desc:'Next.js SaaS / admin dashboard template — Stripe-clean design, strong animation, premium login.',
   stack:['Next.js','TypeScript','Tailwind','Framer Motion'],price:'$49 regular · $149 extended',users:'Developers & SaaS founders',
   detail:'A sellable product, not a demo. Clean light design in the Stripe style, no childish look, no AI-slop copy. Live on SellAnyCode marketplace with more marketplaces in review.'},
  {id:'hisab360',name:'HISAB360',cat:'app',catLabel:'BUSINESS HISAB APP',icon:'calculator',color:'linear-gradient(140deg,#34d399,#0ea5e9)',status:'live',statusLabel:'LIVE',
   shotUrl:'hisab360 — shamiti & trading hisab',github:'https://github.com/Sabbirromanbai/Hisab360',live:'https://web-liart-eight-62.vercel.app/',
   slides:[{src:'/assets/products/hisab360.webp',label:'Dashboard'},{src:'/assets/products/hisab360-2.webp',portrait:true,label:'Shamiti collection'},{src:'/assets/products/hisab360-3.webp',portrait:true,label:'Jahangir Trading'}],
   desc:'Simple business hisab, clear result — Shamiti collection, trading buy/sale and ledger in one app, with Groq AI voice hisab lookup in Bangla.',
   stack:['TypeScript','Tailwind CSS','Groq AI','Vercel'],price:'Live business app',users:'Shamiti members & traders',
   detail:'A real live app used daily: Shamiti member deposits and collection trend, Jahangir Trading buy/sale with weight and due tracking, and a ledger — plus a Groq-powered AI assistant with voice that finds any hisab by Bangla name. Mobile bottom-nav, built for one-thumb use.'},
  {id:'carenova',name:'CareNova',cat:'ai',catLabel:'AI · HEALTHCARE',icon:'heart',color:'linear-gradient(140deg,#fb7185,#f472b6)',status:'live',statusLabel:'LIVE',
   shotUrl:'carenova — smart care platform',github:'https://github.com/Sabbirromanbai/carenova-client',live:'https://carenova-client.vercel.app/',
   slides:[{src:'/assets/products/carenova.webp',label:'Homepage'},{src:'/assets/products/carenova-2.webp',label:'Nova AI assistant'}],
   desc:'Healthcare platform with Nova AI assistant and Stripe Checkout payments.',
   stack:['React','Node.js','Stripe','AI Chat'],price:'Stripe Checkout (test-verified)',users:'Patients & doctors',
   detail:'Slot booking, payments and an AI assistant. Verified the hard way: tested the live site as a real user clicking through every flow, not just API tests. That lesson is now my rule for every product.'},
  {id:'aichat',name:'AI Automation Website',cat:'ai',catLabel:'AI · CLIENT SERVICE',icon:'bot',color:'linear-gradient(140deg,#facc15,#fb923c)',status:'live',statusLabel:'LIVE',
   shotUrl:'ai-automation — chatbot setup',github:'https://github.com/Sabbirromanbai/ai-automation-chatbot-website',live:'https://ai-automation-chatbot-website.pages.dev',
   slides:[{src:'/assets/products/aichat.webp',label:'Homepage + chatbot'},{src:'/assets/products/aichat-2.webp',label:'Services demo'},{src:'/assets/products/aichat-3.webp',label:'Bangla automation hero'}],
   desc:'Colourful friendly 3D website with a working AI chatbot + WhatsApp — sold to local businesses.',
   stack:['HTML/CSS/JS','AI Chatbot','3D Motion','Cloudflare'],price:'৳1,499 – ৳5,999 plans',users:'Local businesses',
   detail:'Free demo first, then the client decides. Working chatbot, WhatsApp contact, premium poster-style design. My name nowhere on it — the work speaks first.'},
  {id:'goodtogether',name:'GoodTogether',cat:'app',catLabel:'COMMUNITY PLATFORM',icon:'users',color:'linear-gradient(140deg,#2dd4bf,#059669)',status:'live',statusLabel:'LIVE',
   shotUrl:'goodtogether — community events',github:'https://github.com/Sabbirromanbai/A-client',live:'https://a-client-beta.vercel.app',
   slides:[{src:'/assets/products/goodtogether.webp',label:'Homepage'},{src:'/assets/products/goodtogether-2.webp',label:'Community impact stats'}],
   desc:'Community platform with events — find your people, join community events, and turn a little time together into lasting positive impact.',
   stack:['Next.js','TypeScript','Express.js','MongoDB','Better Auth'],price:'Community platform',users:'Volunteers & event organizers',
   detail:'Together We Make Change. Explore events, create events, join the community — with live impact numbers: 1,450+ active volunteers, 180+ events completed, 24,000+ lives impacted. Small actions, lasting impact.'},
  {id:'messmanager',name:'Mess Manager',cat:'app',catLabel:'MESS MEAL HISAB APP',icon:'utensils',color:'linear-gradient(140deg,#a3e635,#16a34a)',status:'live',statusLabel:'LIVE',
   shotUrl:'mess-manager — meal board',github:'https://github.com/Sabbirromanbai/MassManager',live:'https://massmanager-gamma.vercel.app/',
   slides:[{src:'/assets/products/messmanager.webp',label:'Mess dashboard'},{src:'/assets/products/messmanager-2.webp',label:'Meal board'},{src:'/assets/products/messmanager-3.webp',portrait:true,label:'Meal board · mobile'}],
   desc:'Runs our real mess — daily meal board, bazar hisab, meal rate and member dues, all in Bangla. Manager rotates every 2 months.',
   stack:['Next.js','TypeScript','MongoDB Atlas','Better Auth'],price:'Daily mess hisab',users:'Mess members & manager',
   detail:'Built for our own mess and used every day: who ate which meal, bazar cost, monthly meal rate, advance money and dues per member. Only the current manager edits, and meal entry happens only when a person actually eats.'},
  {id:'lpgtank',name:'Delta LPG Tank',cat:'app',catLabel:'ANDROID APP · TANK STOCK',icon:'fuel',color:'linear-gradient(140deg,#fbbf24,#059669)',status:'build',statusLabel:'APK v1.8',
   shotUrl:'delta-lpg-tank — stock app',github:GH_PROFILE,live:'https://wa.me/8801608941748?text=Hello%20Sabbir%2C%20I%20want%20the%20Delta%20LPG%20Tank%20app%20demo',liveLabel:'Request APK Demo',
   slides:[{src:'/assets/products/lpgtank.webp',portrait:true,label:'Dashboard · dark'},{src:'/assets/products/lpgtank-2.webp',portrait:true,label:'Dashboard · light'},{src:'/assets/products/lpgtank-3.webp',portrait:true,label:'Quick actions'},{src:'/assets/products/lpgtank-4.webp',portrait:true,label:'Stock summary'}],
   desc:'Android app for LPG tank stock — dip reading to liter/kg/MT, total stock, truck unload, history and reports, with live sync.',
   stack:['HTML/CSS/JS','Android APK','Live Sync','Bangla UI'],price:'Android APK v1.8',users:'LPG tank stock team',
   detail:'Enter the dip reading and the app calculates liter, kg and MT for every tank, total stock and full-cylinder equivalent — in Bangla, dark and light mode, with quick actions for new reading, truck unload, history and reports.'}
];
var FEED=[
  {icon:'pizza',color:'var(--amber)',title:'PizzaBari — food delivery platform live',sub:'customers · vendors · admin dashboards',time:'LIVE'},
  {icon:'store',color:'var(--teal)',title:'HaatBazaar — e-commerce platform in build',sub:'58 products · COD + bKash checkout',time:'NOW'},
  {icon:'flame',color:'var(--amber)',title:'GasHisab — AI assistant understands dealer Bangla',sub:'hisab entry from plain language',time:'NOW'},
  {icon:'box',color:'var(--sky)',title:'StockPilot Pro — 274/274 regression tests passed',sub:'real API + real database',time:'DEC 20'},
  {icon:'layout',color:'var(--lime)',title:'NovaAdmin listed live on SellAnyCode',sub:'$49 / $149 template for sale',time:'DEC 19'},
  {icon:'ticket',color:'var(--teal)',title:'Chamber Serial Lite — QR patient flow live',sub:'no login needed for patients',time:'LIVE'},
  {icon:'bot',color:'var(--rose)',title:'4 Fiverr gigs active & repositioned',sub:'bug-fix · Stripe · dashboards · MVP',time:'DEC 19'}
];
var SKILLS={
  frontend:[
    {name:'React / Next.js',short:'React',icon:'react',sub:['nextdotjs'],color:'#61dafb',level:88,tier:'ADVANCED',desc:'My main engine. Dashboards, SaaS screens and full products — fast, clean, component by component.',proof:'GasHisab · PizzaBari · NovaAdmin'},
    {name:'TypeScript',short:'TypeScript',icon:'typescript',color:'#5eb1ff',level:82,tier:'STRONG',desc:'Type-safe code that catches bugs before users do. No careless any — clean types, clean product.',proof:'StockPilot Pro · NovaAdmin'},
    {name:'Tailwind + DaisyUI',short:'Tailwind',icon:'tailwindcss',sub:['daisyui'],color:'#2dd4bf',level:90,tier:'EXPERT',desc:'Premium, colourful, mobile-first design at speed. Beauty first — impress at first sight.',proof:'HaatBazaar · CareNova · This portfolio'},
    {name:'Framer Motion',short:'Motion',icon:'framer',color:'#fb7185',level:80,tier:'STRONG',desc:'Animation with feeling — sliders, page transitions and micro-interactions that make products alive.',proof:'NovaAdmin · HaatBazaar · Sabbir OS'},
    {name:'HTML · CSS · JavaScript',short:'JavaScript',icon:'javascript',sub:['html5','css'],color:'#f5c86b',level:92,tier:'EXPERT',desc:'Where it all started in 2021. The foundation under everything — I know the browser deeply.',proof:'Every product I have shipped'},
    {name:'Flutter',short:'Flutter',icon:'flutter',color:'#54c5f8',level:72,tier:'GROWING',desc:'Offline-first Android apps with premium animated login — real APK built, signed and installed on device.',proof:'StockPilot Pro APK · Delta LPG Tank'},
    {name:'Figma + UI Design',short:'Figma',icon:'figma',sub:['shadcnui'],color:'#f472b6',level:74,tier:'GROWING',desc:'Planning product screens and banners before code — design system first, beauty first, no AI-slop look.',proof:'NovaAdmin · HaatBazaar · GasHisab'}
  ],
  backend:[
    {name:'Node.js / Express',short:'Node.js',icon:'nodedotjs',sub:['express'],color:'#8ee06a',level:85,tier:'ADVANCED',desc:'APIs and server logic for real businesses — orders, ledgers, roles and reports that must never break.',proof:'GasHisab · Chamber Serial Lite'},
    {name:'MongoDB / Mongoose',short:'MongoDB',icon:'mongodb',sub:['mongoose'],color:'#3fd68f',level:84,tier:'STRONG',desc:'Flexible data for fast-moving products, modelled carefully so hisab stays correct forever.',proof:'PizzaBari · Mess Manager · HISAB360'},
    {name:'PostgreSQL / Neon',short:'Postgres',icon:'postgresql',sub:['neon'],color:'#7aa5ff',level:76,tier:'GROWING',desc:'Relational power for serious SaaS data — learning deeper with every production build.',proof:'StockPilot Pro · Chamber Serial Lite'},
    {name:'REST APIs + JWT Auth',short:'APIs + Auth',icon:'jsonwebtokens',sub:['braces'],color:'#c8f169',level:86,tier:'ADVANCED',desc:'Secure login, user roles and clean APIs. Four server-enforced roles in Chamber Serial Lite alone.',proof:'Chamber Serial Lite · CareNova · GasHisab'},
    {name:'Stripe Payments',short:'Stripe',icon:'stripe',color:'#a78bfa',level:80,tier:'STRONG',desc:'Checkout, webhooks and payment flows — live-verified in test mode, ready for real customers.',proof:'CareNova · NovaAdmin · Fiverr gig'},
    {name:'NestJS',short:'NestJS',icon:'nestjs',color:'#ff5c7a',level:72,tier:'GROWING',desc:'Structured Node framework with modules, guards and RBAC — the StockPilot Pro API backbone.',proof:'StockPilot Pro · 274/274 tests'},
    {name:'Better Auth + RBAC',short:'Auth + RBAC',icon:'betterauth',sub:['shield-check','google'],color:'#ffb454',level:82,tier:'STRONG',desc:'Secure login, Google OAuth and role-based access — admin, staff, customer: everyone sees only their own data.',proof:'Mess Manager · GoodTogether · Chamber roles'},
    {name:'OOP + Modular Code',short:'OOP',icon:'oop',color:'#ffb454',level:80,tier:'STRONG',desc:'Object-oriented thinking and modular pattern — classes, services and clean structure so big products stay maintainable.',proof:'StockPilot Pro · GasHisab backend'}
  ],
  ai:[
    {name:'AI Integration',short:'AI Assistants',icon:'googlegemini',sub:['openrouter'],color:'#ffb454',level:84,tier:'STRONG',desc:'Chatbots and assistants inside real products — GasHisab AI even understands dealer Bangla hisab.',proof:'GasHisab AI · CareNova · AI Chatbot Site'},
    {name:'SaaS Product Thinking',short:'SaaS Mindset',icon:'rocket',color:'#c8f169',level:86,tier:'ADVANCED',desc:'Pricing, trials, subscriptions, retention — I build like a founder, not only like a coder.',proof:'GasHisab ৳499/mo · Chamber Serial Lite'},
    {name:'FDE Mindset',short:'FDE',icon:'compass',color:'#fb7185',level:78,tier:'GROWING',desc:'Forward Deployed Engineering: go inside a real business, find the real problem, build, measure.',proof:'LPG dealers · Doctor chambers'},
    {name:'Problem Solving',short:'Problem Solving',icon:'puzzle',color:'#c8f169',level:86,tier:'ADVANCED',desc:'Root-cause debugging, not guesswork — I fix broken AI-built apps, auth, database and deploy issues others get stuck on.',proof:'CareNova live QA · Fiverr rescue gig'},
    {name:'Automation',short:'Automation',icon:'workflow',color:'#a78bfa',level:74,tier:'LEARNING',desc:'Code-built automation inside real products — no n8n/Zapier shortcuts, real code that runs the business.',proof:'GasHisab AI · AI Chatbot Website'},
  ],
  devops:[
    {name:'Docker',short:'Docker',icon:'docker',color:'#2496ed',level:68,tier:'LEARNING',desc:'Containers, Dockerfile and Compose — hands-on course project and practice builds for GasHisab deployment.',proof:'Docker course project · GasHisab server'},
    {name:'CI/CD Pipeline',short:'CI/CD',icon:'githubactions',color:'#2088ff',level:68,tier:'LEARNING',desc:'Push code, robot checks, robot deploys. My live sites already deploy from GitHub pushes — now formalising the pipeline.',proof:'GitHub → Vercel deploys · This portfolio'},
    {name:'Cloudflare Workers',short:'Cloudflare',icon:'cloudflare',color:'#f6821f',level:82,tier:'STRONG',desc:'Live, fast and awake — GasHisab and Chamber Serial Lite run on Cloudflare Workers in production.',proof:'GasHisab live · Chamber live'},
    {name:'Vercel + Render',short:'Vercel · Render',icon:'vercel',sub:['render'],color:'#e8f1ff',level:84,tier:'STRONG',desc:'Frontend on Vercel, API on Render — env vars, domains, SSL and cold-start handling, verified live.',proof:'This portfolio · CareNova · Mess Manager'},
    {name:'Git / GitHub Workflow',short:'GitHub',icon:'github',sub:['git'],color:'#e8f1ff',level:85,tier:'ADVANCED',desc:'Clean commits, safe pushes, verified code only. My whole journey is versioned like software.',proof:'github.com/Sabbirromanbai'},
    {name:'npm + VS Code',short:'npm · VS Code',icon:'npm',color:'#ff6b6b',level:88,tier:'ADVANCED',desc:'Daily driver tools — package management and editor workflow across every single project.',proof:'Every project setup'}
  ]
};
var SKILL_MODES={frontend:'FRONTEND ENGINE',backend:'BACKEND ENGINE',ai:'AI + PRODUCT ENGINE',devops:'DEVOPS ENGINE'};
var TOOLS=['React','Next.js','TypeScript','Tailwind','DaisyUI','Flutter','Figma','Framer Motion','Node.js','Express','NestJS','MongoDB','Mongoose','PostgreSQL','Neon','Better Auth','RBAC','JWT','REST APIs','OOP','Problem Solving','Stripe','SSLCommerz','AI Integration','Docker','CI/CD','Cloudflare','Vercel','Render','GitHub','npm','Automation'];
var JOURNEY=[
  {ver:'v1.0',date:'2021',phase:'FIRST CODE',color:'#2dd4bf',
   title:'Started programming in 2021 — JavaScript first',
   desc:'Programming journey started in <b>2021</b>, self-taught from zero: <b>HTML, CSS, JavaScript</b>, then React, Next.js, Node and databases. I learned by building real things for real people — like <b>Mess Manager</b>, which still runs our mess hisab every single day.',
   tags:['Since 2021','JavaScript first','Self-taught','Build to learn'],stat:'2021',statLabel:'CODING<br>STARTED',
   imgs:[{src:'/assets/journey/coding.webp',label:'Learning JavaScript — first code since 2021'},{src:'/assets/products/messmanager.webp',label:'Mess Manager — built for our real mess'},{src:'/assets/products/messmanager-2.webp',label:'Daily meal board'},{src:'/assets/products/messmanager-3.webp',portrait:true,label:'Meal board · mobile'}]},
  {ver:'v1.1',date:'2023',phase:'THE START',color:'#5eb1ff',
   title:'HSC done — Humanities',
   desc:'No CSE degree, no shortcut. A <b>humanities student from Bangladesh</b> who decided one thing clearly: I will build products, not wait for permission. Kachalong Government College is where the road begins.',
   tags:['Humanities','Bangladesh','No shortcut','Big dream'],stat:'2023',statLabel:'HSC DONE<br>HUMANITIES',
   imgs:[{src:'/assets/journey/college.webp',label:'কাচালং সরকারি কলেজ — Kachalong Government College'}]},
  {ver:'v2.0',date:'BUILD MODE',phase:'REAL PRODUCTS',color:'#c8f169',
   title:'Shipped products for real businesses',
   desc:'<b>GasHisab</b> for LPG dealers, <b>Chamber Serial Lite</b> for doctor chambers, <b>CareNova</b> with AI + Stripe payments. Each one taught me what tutorials never teach: real users, real problems, real hisab that must never break.',
   tags:['GasHisab','Chamber Serial Lite','CareNova','AI + Stripe'],stat:'12',statLabel:'REAL PRODUCTS<br>SHIPPED & LIVE',
   imgs:[{src:'/assets/products/gashisab.webp',label:'GasHisab — LPG dealer SaaS'},{src:'/assets/products/chamber.webp',label:'Chamber Serial Lite — live serial'},{src:'/assets/products/carenova.webp',label:'CareNova — AI healthcare'}]},
  {ver:'v2.1',date:'SELL MODE',phase:'MAKE IT EARN',color:'#ffb454',
   title:'Templates, e-commerce & freelancing',
   desc:'<b>NovaAdmin</b> template live for sale, <b>HaatBazaar</b> e-commerce with 58 real products, <b>StockPilot Pro</b> wholesale system — and <b>4 Fiverr gigs</b> active. This chapter taught me how products actually make money.',
   tags:['NovaAdmin $49/$149','HaatBazaar','StockPilot Pro','4 Fiverr gigs'],stat:'274',statLabel:'TESTS PASSED<br>STOCKPILOT PRO',
   imgs:[{src:'/assets/products/novaadmin.webp',label:'NovaAdmin — template for sale'},{src:'/assets/products/haatbazaar.webp',label:'HaatBazaar — e-commerce platform'},{src:'/assets/products/stockpilot.webp',label:'StockPilot Pro — wholesale dashboard'}]},
  {ver:'v2.2',date:'DEC 2026',phase:'RECOGNITION',color:'#fb7185',
   title:'Hired — and global training next',
   desc:'Marked <b>hired in Team Maestros</b>, and selected for <b>Itransition Intern Developer training</b> from February 2027 after a 95% placement test. Proof that a self-taught builder from Bangladesh can stand on a global stage.',
   tags:['Team Maestros · Hired','Itransition · Feb 2027','95% placement test'],stat:'95%',statLabel:'PLACEMENT TEST<br>ITRANSITION',
   imgs:[{src:'/assets/journey/hired.webp',label:'Hired — team celebration'},{src:'/assets/products/pizzabari.webp',label:'PizzaBari — food delivery platform'},{src:'/assets/products/hisab360.webp',label:'HISAB360 — live business hisab'},{src:'/assets/products/goodtogether.webp',label:'GoodTogether — community platform'}]},
  {ver:'v3.0',date:'NEXT',phase:'THE DESTINATION',color:'#f5c86b',future:true,
   title:'AI-powered web engineer → SaaS founder',
   desc:'Forward Deployed Engineering mindset: <b>go inside a real business, find the real problem, build, deploy, measure the result.</b> The goal is clear — paying customers, recurring revenue, and Bangladeshi problems solved by Bangladeshi products.',
   tags:['FDE mindset','Paying customers','Recurring revenue','SaaS founder'],stat:'∞',statLabel:'AMBITION<br>STILL LOADING…',
   imgs:[{src:'/assets/products/gashisab-2.webp',label:'GasHisab — run your LPG business'},{src:'/assets/products/aichat.webp',label:'AI automation website — live chatbot'},{src:'/assets/sabbir.webp',label:'Sabbir Roman — next chapter loading'}]}
];

/* ---------- Nav ---------- */
function navHTML(mobile){
  return NAV.map(function(n){
    var short={overview:'Home',products:'Products',skills:'Skills',journey:'Journey',hire:'Hire Me'};
    return '<button class="'+(mobile?'':'nav-btn ')+'nav-item'+(n.id==='overview'?' active':'')+'" data-view="'+n.id+'">'+ICONS[n.id]+'<span>'+(mobile?short[n.id]:n.label)+'</span>'+(!mobile&&n.badge?'<span class="badge">'+n.badge+'</span>':'')+'</button>';
  }).join('');
}
$('#sideNav').innerHTML=navHTML(false);
$('#bottomNav').innerHTML=navHTML(true);
function goto(view){
  $$('.view').forEach(function(v){v.classList.toggle('on',v.id==='view-'+view)});
  $$('.nav-item').forEach(function(b){b.classList.toggle('active',b.dataset.view===view)});
  $('#crumbView').textContent=view;
  window.scrollTo({top:0,behavior:'smooth'});
  if(view==='skills')animateBars();
  if(view==='journey'&&window.__journeyWake)window.__journeyWake();
  if(view==='hire'&&window.__hireWake)window.__hireWake();
}
document.addEventListener('click',function(e){
  var nav=e.target.closest('[data-view]'); if(nav){goto(nav.dataset.view);return}
  var go=e.target.closest('[data-goto]'); if(go){goto(go.dataset.goto);return}
  if(e.target.closest('.slide-btn,.shot-dots a,.shot-dots button,.prod-links a'))return;
  var op=e.target.closest('[data-open-product]'); if(op){if(op._dragged&&Date.now()-op._dragged<350)return;openProduct(op.dataset.openProduct);return}
});

/* ---------- Clock (Dhaka) ---------- */
function tickClock(){
  try{$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour12:false})}catch(e){}
}
tickClock();setInterval(tickClock,1000);
document.addEventListener('visibilitychange',function(){document.body.classList.toggle('tab-hidden',document.hidden)});

/* ---------- Theme ---------- */
function toggleTheme(){document.body.classList.toggle('light');toast(document.body.classList.contains('light')?'Light mode on':'Dark premium mode on')}
$('#themeBtn').addEventListener('click',toggleTheme);
$('#themeBtnSide').addEventListener('click',toggleTheme);

/* ---------- Toast ---------- */
var toastTimer;
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('on')},2600)}

/* ---------- Counters ---------- */
$$('[data-count]').forEach(function(el){
  var target=+el.dataset.count,start=null;
  function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1100,1);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);
});

/* ---------- Terminal typing ---------- */
var TERM=[
  ['p','$ whoami'],['o','sabbir_roman — AI-powered web engineer'],
  ['p','$ cat mission.txt'],['o','Build SaaS products that solve Bangladeshi problems.'],
  ['p','$ ls products/'],['o','gashisab/  pizzabari/  haatbazaar/  hisab360/  +8 more'],
  ['p','$ status'],['o','● available for remote work — let\'s build']
];
(function(){
  var body=$('#termBody'),li=0;
  function typeLine(){
    if(li>=TERM.length){body.innerHTML+='<div><span class="p">$ </span><span class="cursor"></span></div>';return}
    var cls=TERM[li][0],text=TERM[li][1],div=document.createElement('div');
    div.className=cls;body.appendChild(div);li++;
    if(cls==='o'){div.textContent=text;setTimeout(typeLine,340);return}
    var i=0;(function ch(){div.textContent=text.slice(0,++i);if(i<text.length)setTimeout(ch,34);else setTimeout(typeLine,300)})();
  }
  setTimeout(typeLine,500);
})();

/* ---------- Chart ---------- */
var SERIES={
  learn:{label:'LEARN phase',data:[4,8,12,18,24,30,38,45,52,58]},
  build:{label:'BUILD phase',data:[30,38,44,52,58,66,72,78,82,86]},
  ship:{label:'SHIP phase',data:[55,62,68,74,80,85,90,94,98,104]}
};
var chart=$('#chart'),tip=$('#chartTip');
function drawChart(key){
  var d=SERIES[key].data,W=640,H=240,P=18,max=115;
  var pts=d.map(function(v,i){return [P+i*(W-2*P)/(d.length-1),H-24-(v/max)*(H-60)]});
  var line=pts.map(function(p,i){return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' ');
  var area=line+' L'+pts[pts.length-1][0]+' '+(H-10)+' L'+pts[0][0]+' '+(H-10)+' Z';
  var grid=[0.25,0.5,0.75].map(function(f){var y=H-24-f*(H-60);return '<line x1="'+P+'" x2="'+(W-P)+'" y1="'+y+'" y2="'+y+'" stroke="var(--line)" stroke-dasharray="4 6"/>' }).join('');
  chart.innerHTML='<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f169" stop-opacity=".38"/><stop offset="1" stop-color="#c8f169" stop-opacity="0"/></linearGradient></defs>'
    +grid+'<path d="'+area+'" fill="url(#cg)"/>'
    +'<path id="chartLine" d="'+line+'" fill="none" stroke="#c8f169" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
    +pts.map(function(p,i){return '<circle class="cpt" data-i="'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="14" fill="transparent"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="var(--bg)" stroke="#c8f169" stroke-width="3" pointer-events="none"/>' }).join('');
  var path=chart.querySelector('#chartLine'),len=path.getTotalLength();
  path.style.strokeDasharray=len;path.style.strokeDashoffset=len;
  path.getBoundingClientRect();path.style.transition='stroke-dashoffset 1.1s cubic-bezier(.2,.8,.25,1)';path.style.strokeDashoffset='0';
  $('#chartVal').textContent=d[d.length-1];
  $('#chartDelta').textContent='▲ '+SERIES[key].label;
  chart.querySelectorAll('.cpt').forEach(function(c){
    function show(){
      var i=+c.dataset.i,r=chart.getBoundingClientRect();
      tip.textContent=SERIES[key].label.split(' ')[0]+' · index '+d[i];
      tip.style.left=(pts[i][0]/W*r.width)+'px';tip.style.top=(pts[i][1]/H*r.height)+'px';tip.style.opacity='1';
      $('#chartVal').textContent=d[i];
    }
    c.addEventListener('mouseenter',show);c.addEventListener('click',show);
    c.addEventListener('mouseleave',function(){tip.style.opacity='0';$('#chartVal').textContent=d[d.length-1]});
  });
}
drawChart('build');
$('#rangeSeg').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  $$('#rangeSeg button').forEach(function(x){x.classList.toggle('active',x===b)});
  drawChart(b.dataset.range);
});

/* ---------- Feed + ticker ---------- */
$('#feed').innerHTML=FEED.map(function(f){
  return '<div class="feed-item"><div class="feed-ic" style="color:'+f.color+'">'+ICONS[f.icon]+'</div><div><b>'+f.title+'</b><span>'+f.sub+'</span></div><time>'+f.time+'</time></div>';
}).join('');
var tickItems=TOOLS.concat(['SaaS Founder','AI Engineer','Remote','Bangladesh']);
var tickHTML=tickItems.map(function(t){return '<span><i>◆</i>'+t+'</span>'}).join('');
$('#ticker').innerHTML=tickHTML+tickHTML;

/* ---------- Products (real screenshots) ---------- */
function sliderHTML(p,eager){
  var n=p.slides.length;
  return '<div class="shot slider" data-slider aria-label="'+p.name+' screenshots slider">'
    +'<div class="shot-bar"><i style="background:#fb7185"></i><i style="background:#ffb454"></i><i style="background:#2dd4bf"></i>'
    +'<span class="shot-url">'+p.shotUrl+'</span><span class="shot-live '+p.status+'">'+p.statusLabel+'</span></div>'
    +'<div class="shot-frame slider-frame"><div class="slider-track">'
    +p.slides.map(function(sl,i){
        return '<figure class="slide'+(sl.portrait?' portrait':'')+'"><img src="'+sl.src+'" alt="'+p.name+' real screenshot — '+sl.label+'" '+(eager&&i===0?'':'loading="lazy" ')+'decoding="async"><figcaption>'+sl.label+'</figcaption></figure>';
      }).join('')
    +'</div>'
    +'<span class="slide-counter"><b>1</b> / '+n+'</span>'
    +(n>1?'<button class="slide-btn prev" aria-label="Previous '+p.name+' screenshot">'+ICONS.chevL+'</button>'
         +'<button class="slide-btn next" aria-label="Next '+p.name+' screenshot">'+ICONS.chevR+'</button>':'')
    +'<span class="shot-dots"></span><span class="shot-progress"><i></i></span>'
    +'</div></div>';
}
function linksHTML(p){
  return '<div class="prod-links">'
    +'<a class="link-btn" href="'+p.github+'" target="_blank" rel="noopener" aria-label="'+p.name+' on GitHub">'+ICONS.github+'GitHub</a>'
    +(p.live?'<a class="link-btn live-link" href="'+p.live+'" target="_blank" rel="noopener" aria-label="'+p.name+' '+(p.liveLabel||'live website')+'">'+ICONS.external+(p.liveLabel||'Live site')+'</a>':'')
    +'</div>';
}
function renderProducts(filter){
  var list=PRODUCTS.filter(function(p){return filter==='all'||p.cat===filter});
  $('#productGrid').innerHTML=list.length?list.map(function(p,idx){
    return '<article class="prod inview" data-open-product="'+p.id+'" aria-label="'+p.name+' — '+p.catLabel+'">'
      +sliderHTML(p,idx<2)
      +'<div class="prod-body">'
      +'<div class="prod-top"><div class="prod-ic" style="background:'+p.color+'">'+ICONS[p.icon]+'</div>'
      +'<div><div class="cat">'+p.catLabel+'</div><h3>'+p.name+'</h3></div>'
      +'<span class="status '+p.status+'">'+p.statusLabel+'</span></div>'
      +'<p>'+p.desc+'</p>'
      +'<div class="stack-label">'+(p.stackLabel||'TECH STACK')+'</div>'
      +'<div class="stack">'+p.stack.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>'
      +'<div class="prod-foot"><span>'+p.price+'</span>'+linksHTML(p)
      +'<button class="open" data-open-product="'+p.id+'" aria-label="Open '+p.name+' details">Open product →</button></div>'
      +'</div></article>';
  }).join(''):'<div class="empty">No product in this filter yet — try another.</div>';
  initSliders($('#productGrid'));
}
renderProducts('all');
$('#prodFilters').addEventListener('click',function(e){
  var b=e.target.closest('.chip');if(!b)return;
  $$('#prodFilters .chip').forEach(function(x){x.classList.toggle('active',x===b)});
  renderProducts(b.dataset.filter);
});

/* ---------- Product modal ---------- */
function openProduct(id){
  var p=PRODUCTS.filter(function(x){return x.id===id})[0];if(!p)return;
  var sheet=$('#modalSheet');
  sheet.innerHTML=
    '<button class="icon-btn close" id="modalClose" aria-label="Close">✕</button>'
    +'<div class="sheet-shot">'+sliderHTML(p,true)+'</div>'
    +'<div class="prod-top"><div class="prod-ic" style="background:'+p.color+';width:56px;height:56px;border-radius:17px">'+ICONS[p.icon]+'</div>'
    +'<div><div class="cat">'+p.catLabel+'</div><h3 style="margin:2px 0 0">'+p.name+'</h3></div>'
    +'<span class="status '+p.status+'">'+p.statusLabel+'</span></div>'
    +'<p>'+p.detail+'</p>'
    +'<div class="spec"><div><span>CATEGORY</span><b>'+p.catLabel+'</b></div><div><span>STATUS</span><b>'+p.statusLabel+'</b></div>'
    +'<div><span>PRICING</span><b>'+p.price+'</b></div><div><span>BUILT FOR</span><b>'+p.users+'</b></div></div>'
    +'<div class="stack-label">'+(p.stackLabel||'TECH STACK')+'</div>'
    +'<div class="stack" style="margin-bottom:18px">'+p.stack.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>'
    +linksHTML(p)
    +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn lime" id="modalHire">I want something like this →</button><button class="btn" id="modalBack">Back to products</button></div>';
  $('#modalOverlay').classList.add('on');
  initSliders(sheet);
  $('#modalClose').addEventListener('click',closeModal);
  $('#modalBack').addEventListener('click',function(){closeModal();goto('products')});
  $('#modalHire').addEventListener('click',function(){closeModal();goto('hire');toast('Tell me your idea — free demo first')});
}
function closeModal(){$('#modalOverlay').classList.remove('on')}
$('#modalOverlay').addEventListener('click',function(e){if(e.target===this)closeModal()});

var BRAND_ICONS={"react":{"c":"#61DAFB","d":"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"},"nextdotjs":{"c":"currentColor","d":"M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"},"typescript":{"c":"#3178C6","d":"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"},"tailwindcss":{"c":"#06B6D4","d":"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"},"daisyui":{"c":"#FFD232","d":"M12 0c-1.56 0-3.137.721-4.095 2.122a5 5 0 0 0-.857-.081c-1.353-.006-2.62.565-3.53 1.476C2.415 4.62 1.81 6.241 2.121 7.905.722 8.863 0 10.44 0 12s.721 3.137 2.122 4.095c-.31 1.664.294 3.286 1.395 4.388 1.102 1.101 2.724 1.706 4.388 1.395C8.863 23.278 10.44 24 12 24s3.137-.721 4.095-2.122c1.664.31 3.286-.294 4.388-1.395 1.101-1.102 1.706-2.724 1.395-4.388C23.278 15.137 24 13.56 24 12s-.721-3.137-2.122-4.095c.31-1.664-.294-3.286-1.395-4.388-1.102-1.101-2.724-1.706-4.388-1.395C15.137.722 13.56 0 12 0m0 .962c1.18 0 2.345.471 3.123 1.447a5 5 0 0 0-.64.315 4.97 4.97 0 0 1-4.965 0 5 5 0 0 0-.64-.315C9.654 1.433 10.82.962 12 .962M7.026 2.99q.196 0 .397.023a5 5 0 0 0-.229.67 4.97 4.97 0 0 1-3.511 3.511 5 5 0 0 0-.67.229c-.138-1.238.352-2.393 1.185-3.225.743-.743 1.742-1.214 2.828-1.208m10.011 0c1.062.013 2.037.479 2.765 1.208.833.832 1.323 1.987 1.185 3.225a5 5 0 0 0-.67-.229 4.97 4.97 0 0 1-3.511-3.511 5 5 0 0 0-.229-.67 4 4 0 0 1 .46-.023m-8.667.252q.333.124.668.315a5.94 5.94 0 0 0 5.924 0q.335-.191.668-.315a4.5 4.5 0 0 1 .247.69 5.94 5.94 0 0 0 4.19 4.191q.37.101.691.247a4.5 4.5 0 0 1-.315.668 5.94 5.94 0 0 0 0 5.924q.191.335.315.668a4.5 4.5 0 0 1-.69.247 5.94 5.94 0 0 0-4.191 4.19q-.101.37-.247.691a4.5 4.5 0 0 1-.668-.315 5.94 5.94 0 0 0-5.924 0 4.5 4.5 0 0 1-.668.315 4.5 4.5 0 0 1-.247-.69 5.94 5.94 0 0 0-4.19-4.191 4.5 4.5 0 0 1-.691-.247q.124-.333.315-.668a5.94 5.94 0 0 0 0-5.924 4.5 4.5 0 0 1-.315-.668q.322-.146.69-.247a5.94 5.94 0 0 0 4.191-4.19q.101-.37.247-.691M2.41 8.877q.13.323.314.64a4.97 4.97 0 0 1 0 4.965 5 5 0 0 0-.315.64C1.433 14.346.962 13.18.962 12s.471-2.345 1.447-3.123m19.18 0c.977.778 1.448 1.943 1.448 3.123s-.471 2.345-1.447 3.123a5 5 0 0 0-.315-.64 4.97 4.97 0 0 1 0-4.965q.183-.319.315-.64m-14.907 1.57a.417.417 0 0 0-.296.714l.117.117c-.13.228-.203.492-.203.774 0 .87.7 1.569 1.569 1.569s1.568-.7 1.568-1.569-.7-1.568-1.568-1.568c-.282 0-.546.073-.775.203l-.116-.117a.42.42 0 0 0-.296-.123m10.748 0a.42.42 0 0 0-.295.123l-.12.12a1.57 1.57 0 0 0-.781-.206c-.869 0-1.569.7-1.569 1.568 0 .87.7 1.569 1.569 1.569s1.569-.7 1.569-1.569c0-.279-.073-.54-.2-.767l.123-.123a.417.417 0 0 0-.296-.715m-9.904.237a.627.627 0 0 1 .627.627.627.627 0 0 1-.627.627.627.627 0 0 1-.628-.627.627.627 0 0 1 .628-.627m8.365 0a.627.627 0 0 1 .628.627.627.627 0 0 1-.628.627.627.627 0 0 1-.627-.627.627.627 0 0 1 .627-.627m-7.187 1.17a.314.314 0 0 1 .313.314.314.314 0 0 1-.313.314.314.314 0 0 1-.314-.314.314.314 0 0 1 .314-.314m8.365 0a.314.314 0 0 1 .314.314.314.314 0 0 1-.314.314.314.314 0 0 1-.314-.314.314.314 0 0 1 .314-.314m-8.757.758a.21.21 0 0 1 .21.209.21.21 0 0 1-.21.209.21.21 0 0 1-.21-.21.21.21 0 0 1 .21-.208m8.366 0a.21.21 0 0 1 .209.209.21.21 0 0 1-.21.209.21.21 0 0 1-.209-.21.21.21 0 0 1 .21-.208m-5.551.48a.32.32 0 0 0-.232.082.32.32 0 0 0-.023.453c.296.328.737.524 1.18.524.441 0 .882-.196 1.178-.524a.32.32 0 0 0-.023-.453.32.32 0 0 0-.453.023c-.145.16-.486.312-.703.312s-.558-.152-.703-.312a.32.32 0 0 0-.221-.106m-8.115 3.485q.319.134.67.229a4.97 4.97 0 0 1 3.511 3.511q.095.351.229.67c-1.238.138-2.393-.352-3.225-1.185-.833-.832-1.323-1.987-1.185-3.225m17.974 0c.138 1.238-.352 2.393-1.185 3.225-.832.833-1.987 1.323-3.225 1.185a5 5 0 0 0 .229-.67 4.97 4.97 0 0 1 3.511-3.511 5 5 0 0 0 .67-.229M12 20.612c.857 0 1.714.222 2.482.664q.318.183.64.315c-.777.976-1.942 1.447-3.122 1.447s-2.345-.471-3.123-1.447q.323-.132.64-.315A5 5 0 0 1 12 20.612"},"framer":{"c":"currentColor","d":"M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"},"javascript":{"c":"#F7DF1E","d":"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"},"html5":{"c":"#E34F26","d":"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"},"css":{"c":"#8B5CF6","d":"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63"},"nodedotjs":{"c":"#7BC950","d":"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"},"express":{"c":"currentColor","d":"M12.262 16.666h1.146l6.975-9.325H19.22zm9.778 1.441v.004l-4.334-5.706-.557.74 4.873 6.682H.945V4.173h9.505l5.026 6.7.574-.772-4.374-5.928h.003l-.719-.945H0v17.544h24zM10.917 8.705a3.8 3.8 0 0 0-1.292-1.183q-.796-.45-1.916-.45c-.746 0-1.37.14-1.906.424a3.76 3.76 0 0 0-1.31 1.12 4.9 4.9 0 0 0-.75 1.581 7.17 7.17 0 0 0 0 3.696c.148.567.402 1.101.75 1.573a3.5 3.5 0 0 0 1.31 1.066q.803.39 1.906.389 1.77 0 2.739-.868.966-.867 1.328-2.457h-1.139q-.271 1.084-.977 1.734-.704.651-1.952.65-.812 0-1.392-.342a3.1 3.1 0 0 1-.957-.869 3.5 3.5 0 0 1-.551-1.182 5 5 0 0 1-.17-1.133 9 9 0 0 0-.015-.286 4.5 4.5 0 0 1 .015-.829c.047-.418.147-.83.296-1.223A3.7 3.7 0 0 1 5.54 9.05a2.9 2.9 0 0 1 .922-.742q.541-.28 1.246-.28c.47 0 .869.093 1.23.28q.541.281.922.742.379.461.587 1.057t.225 1.246H5.625l.004.957h6.182a7.3 7.3 0 0 0-.18-1.924 4.9 4.9 0 0 0-.715-1.68z"},"mongodb":{"c":"#47A248","d":"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"},"postgresql":{"c":"#7AA5FF","d":"M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z"},"jsonwebtokens":{"c":"#FB5FA8","d":"M10.2 0v6.456L12 8.928l1.8-2.472V0zm3.6 6.456v3.072l2.904-.96L20.52 3.36l-2.928-2.136zm2.904 2.112l-1.8 2.496 2.928.936 6.144-1.992-1.128-3.432zM17.832 12l-2.928.936 1.8 2.496 6.144 1.992 1.128-3.432zm-1.128 3.432l-2.904-.96v3.072l3.792 5.232 2.928-2.136zM13.8 17.544L12 15.072l-1.8 2.472V24h3.6zm-3.6 0v-3.072l-2.904.96L3.48 20.64l2.928 2.136zm-2.904-2.112l1.8-2.496L6.168 12 .024 13.992l1.128 3.432zM6.168 12l2.928-.936-1.8-2.496-6.144-1.992-1.128 3.432zm1.128-3.432l2.904.96V6.456L6.408 1.224 3.48 3.36Z"},"stripe":{"c":"#9B8CFF","d":"M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z"},"googlegemini":{"c":"#A78BFA","d":"M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"},"cloudflare":{"c":"#F38020","d":"M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727"},"git":{"c":"#F05032","d":"M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z"},"github":{"c":"currentColor","d":"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"},"nestjs":{"c":"#E0234E","d":"M14.131.047c-.173 0-.334.037-.483.087.316.21.49.49.576.806.007.043.019.074.025.117a.681.681 0 0 1 .013.112c.024.545-.143.614-.26.936-.18.415-.13.861.086 1.22a.74.74 0 0 0 .074.137c-.235-1.568 1.073-1.803 1.314-2.293.019-.428-.334-.713-.613-.911a1.37 1.37 0 0 0-.732-.21zM16.102.4c-.024.143-.006.106-.012.18-.006.05-.006.112-.012.161-.013.05-.025.1-.044.149-.012.05-.03.1-.05.149l-.067.142c-.02.025-.031.05-.05.075l-.037.055a2.152 2.152 0 0 1-.093.124c-.037.038-.068.081-.112.112v.006c-.037.031-.074.068-.118.1-.13.099-.278.173-.415.266-.043.03-.087.056-.124.093a.906.906 0 0 0-.118.099c-.043.037-.074.074-.111.118-.031.037-.068.08-.093.124a1.582 1.582 0 0 0-.087.13c-.025.05-.043.093-.068.142-.019.05-.037.093-.05.143a2.007 2.007 0 0 0-.043.155c-.006.025-.006.056-.012.08-.007.025-.007.05-.013.075 0 .05-.006.105-.006.155 0 .037 0 .074.006.111 0 .05.006.1.019.155.006.05.018.1.03.15.02.049.032.098.05.148.013.03.031.062.044.087l-1.426-.552c-.241-.068-.477-.13-.719-.186l-.39-.093c-.372-.074-.75-.13-1.128-.167-.013 0-.019-.006-.031-.006A11.082 11.082 0 0 0 8.9 2.855c-.378.025-.756.074-1.134.136a12.45 12.45 0 0 0-.837.174l-.279.074c-.092.037-.18.08-.266.118l-.205.093c-.012.006-.024.006-.03.012-.063.031-.118.056-.174.087a2.738 2.738 0 0 0-.236.118c-.043.018-.086.043-.124.062a.559.559 0 0 1-.055.03c-.056.032-.112.063-.162.094a1.56 1.56 0 0 0-.148.093c-.044.03-.087.055-.124.086-.006.007-.013.007-.019.013-.037.025-.08.056-.118.087l-.012.012-.093.074c-.012.007-.025.019-.037.025-.031.025-.062.056-.093.08-.006.013-.019.02-.025.025-.037.038-.074.069-.111.106-.007 0-.007.006-.013.012a1.742 1.742 0 0 0-.111.106c-.007.006-.007.012-.013.012a1.454 1.454 0 0 0-.093.1c-.012.012-.03.024-.043.036a1.374 1.374 0 0 1-.106.112c-.006.012-.018.019-.024.03-.05.05-.093.1-.143.15l-.018.018c-.1.106-.205.211-.317.304-.111.1-.229.192-.347.273a3.777 3.777 0 0 1-.762.421c-.13.056-.267.106-.403.149-.26.056-.527.161-.756.18-.05 0-.105.012-.155.018l-.155.037-.149.056c-.05.019-.099.044-.148.068-.044.031-.093.056-.137.087a1.011 1.011 0 0 0-.124.106c-.043.03-.087.074-.124.111-.037.043-.074.08-.105.124-.031.05-.068.093-.093.143a1.092 1.092 0 0 0-.087.142c-.025.056-.05.106-.068.161-.019.05-.037.106-.056.161-.012.05-.025.1-.03.15 0 .005-.007.012-.007.018-.012.056-.012.13-.019.167C.006 7.95 0 7.986 0 8.03a.657.657 0 0 0 .074.31v.006c.019.037.044.075.069.112.024.037.05.074.08.111.031.031.068.069.106.1a.906.906 0 0 0 .117.099c.149.13.186.173.378.272.031.019.062.031.1.05.006 0 .012.006.018.006 0 .013 0 .019.006.031a1.272 1.272 0 0 0 .08.298c.02.037.032.074.05.111.007.013.013.025.02.031.024.05.049.093.073.137l.093.13c.031.037.069.08.106.118.037.037.074.068.118.105 0 0 .006.006.012.006.037.031.074.062.112.087a.986.986 0 0 0 .136.08c.043.025.093.05.142.069a.73.73 0 0 0 .124.043c.007.006.013.006.025.012.025.007.056.013.08.019-.018.335-.024.65.026.762.055.124.328-.254.6-.688-.036.428-.061.93 0 1.079.069.155.44-.329.763-.862 4.395-1.016 8.405 2.02 8.826 6.31-.08-.67-.905-1.041-1.283-.948-.186.458-.502 1.047-1.01 1.413.043-.41.025-.83-.062-1.24a4.009 4.009 0 0 1-.769 1.562c-.588.043-1.177-.242-1.487-.67-.025-.018-.031-.055-.05-.08-.018-.043-.037-.087-.05-.13a.515.515 0 0 1-.037-.13c-.006-.044-.006-.087-.006-.137v-.093a.992.992 0 0 1 .031-.13c.013-.043.025-.086.044-.13.024-.043.043-.087.074-.13.105-.298.105-.54-.087-.682a.706.706 0 0 0-.118-.062c-.024-.006-.055-.018-.08-.025l-.05-.018a.847.847 0 0 0-.13-.031.472.472 0 0 0-.13-.019 1.01 1.01 0 0 0-.136-.012c-.031 0-.062.006-.093.006a.484.484 0 0 0-.137.019c-.043.006-.086.012-.13.024a1.068 1.068 0 0 0-.13.044c-.043.018-.08.037-.124.056-.037.018-.074.043-.118.062-1.444.942-.582 3.148.403 3.787-.372.068-.75.148-.855.229l-.013.012c.267.161.546.298.837.416.397.13.818.247 1.004.297v.006a5.996 5.996 0 0 0 1.562.112c2.746-.192 4.996-2.281 5.405-5.033l.037.161c.019.112.043.23.056.347v.006c.012.056.018.112.025.162v.024c.006.056.012.112.012.162.006.068.012.136.012.204v.1c0 .03.007.067.007.098 0 .038-.007.075-.007.112v.087c0 .043-.006.08-.006.124 0 .025 0 .05-.006.08 0 .044-.006.087-.006.137-.006.018-.006.037-.006.055l-.02.143c0 .019 0 .037-.005.056-.007.062-.019.118-.025.18v.012l-.037.174v.018l-.037.167c0 .007-.007.02-.007.025a1.663 1.663 0 0 1-.043.168v.018c-.019.062-.037.118-.05.174-.006.006-.006.012-.006.012l-.056.186c-.024.062-.043.118-.068.18-.025.062-.043.124-.068.18-.025.062-.05.117-.074.18h-.007c-.024.055-.05.117-.08.173a.302.302 0 0 1-.019.043c-.006.006-.006.013-.012.019a5.867 5.867 0 0 1-1.742 2.082c-.05.031-.099.069-.149.106-.012.012-.03.018-.043.03a2.603 2.603 0 0 1-.136.094l.018.037h.007l.26-.037h.006c.161-.025.322-.056.483-.087.044-.006.093-.019.137-.031l.087-.019c.043-.006.086-.018.13-.024.037-.013.074-.02.111-.031.62-.15 1.221-.354 1.798-.595a9.926 9.926 0 0 1-3.85 3.142c.714-.05 1.426-.167 2.114-.366a9.903 9.903 0 0 0 5.857-4.68 9.893 9.893 0 0 1-1.667 3.986 9.758 9.758 0 0 0 1.655-1.376 9.824 9.824 0 0 0 2.61-5.268c.21.98.272 1.99.18 2.987 4.474-6.241.371-12.712-1.346-14.416-.006-.013-.012-.019-.012-.031-.006.006-.006.006-.006.012 0-.006 0-.006-.007-.012 0 .074-.006.148-.012.223a8.34 8.34 0 0 1-.062.415c-.03.136-.068.273-.105.41-.044.13-.093.266-.15.396a5.322 5.322 0 0 1-.185.378 4.735 4.735 0 0 1-.477.688c-.093.111-.192.21-.292.31a3.994 3.994 0 0 1-.18.155l-.142.124a3.459 3.459 0 0 1-.347.241 4.295 4.295 0 0 1-.366.211c-.13.062-.26.118-.39.174a4.364 4.364 0 0 1-.818.223c-.143.025-.285.037-.422.05a4.914 4.914 0 0 1-.297.012 4.66 4.66 0 0 1-.422-.025 3.137 3.137 0 0 1-.421-.062 3.136 3.136 0 0 1-.415-.105h-.007c.137-.013.273-.025.41-.05a4.493 4.493 0 0 0 .818-.223c.136-.05.266-.112.39-.174.13-.062.248-.13.372-.204.118-.08.235-.161.347-.248.112-.087.217-.18.316-.279.105-.093.198-.198.291-.304.093-.111.18-.223.26-.334.013-.019.026-.044.038-.062.062-.1.124-.199.18-.298a4.272 4.272 0 0 0 .334-.775c.044-.13.075-.266.106-.403.025-.142.05-.278.062-.415.012-.142.025-.285.025-.421 0-.1-.007-.199-.013-.298a6.726 6.726 0 0 0-.05-.415 4.493 4.493 0 0 0-.092-.415c-.044-.13-.087-.267-.137-.397-.05-.13-.111-.26-.173-.384-.069-.124-.137-.248-.211-.366a6.843 6.843 0 0 0-.248-.34c-.093-.106-.186-.212-.285-.317a3.878 3.878 0 0 0-.161-.155c-.28-.217-.57-.421-.862-.607a1.154 1.154 0 0 0-.124-.062 2.415 2.415 0 0 0-.589-.26Z"},"flutter":{"c":"#54C5F8","d":"M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"},"figma":{"c":"#F24E1E","d":"M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"},"rocket":{"c":"#C8F169","stroke":1,"body":"<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" /><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\" /><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\" /><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\" />"},"compass":{"c":"#FB7185","stroke":1,"body":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />"},"shield-check":{"c":"#2DD4BF","stroke":1,"body":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />"},"braces":{"c":"#C8F169","stroke":1,"body":"<path d=\"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1\" /><path d=\"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1\" />"},"layers":{"c":"#C8F169","stroke":1,"body":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />"},"docker":{"c":"#2496ED","d":"M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z"},"githubactions":{"c":"#2088FF","d":"M10.984 13.836a.5.5 0 0 1-.353-.146l-.745-.743a.5.5 0 1 1 .706-.708l.392.391 1.181-1.18a.5.5 0 0 1 .708.707l-1.535 1.533a.504.504 0 0 1-.354.146zm9.353-.147l1.534-1.532a.5.5 0 0 0-.707-.707l-1.181 1.18-.392-.391a.5.5 0 1 0-.706.708l.746.743a.497.497 0 0 0 .706-.001zM4.527 7.452l2.557-1.585A1 1 0 0 0 7.09 4.17L4.533 2.56A1 1 0 0 0 3 3.406v3.196a1.001 1.001 0 0 0 1.527.85zm2.03-2.436L4 6.602V3.406l2.557 1.61zM24 12.5c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3h-2.08a3.503 3.503 0 0 1-3.46 3 3.502 3.502 0 0 1-3.46-3h-.558c-.972 0-1.85-.399-2.482-1.042V17c0 1.654 1.346 3 3 3h.04c.244-1.693 1.7-3 3.46-3 1.93 0 3.5 1.57 3.5 3.5S13.43 24 11.5 24a3.502 3.502 0 0 1-3.46-3H8c-2.206 0-4-1.794-4-4V9.899A5.008 5.008 0 0 1 0 5c0-2.757 2.243-5 5-5s5 2.243 5 5a5.005 5.005 0 0 1-4.952 4.998A2.482 2.482 0 0 0 7.482 12h.558c.244-1.693 1.7-3 3.46-3a3.502 3.502 0 0 1 3.46 3h2.08a3.503 3.503 0 0 1 3.46-3c1.93 0 3.5 1.57 3.5 3.5zm-15 8c0 1.378 1.122 2.5 2.5 2.5s2.5-1.122 2.5-2.5-1.122-2.5-2.5-2.5S9 19.122 9 20.5zM5 9c2.206 0 4-1.794 4-4S7.206 1 5 1 1 2.794 1 5s1.794 4 4 4zm9 3.5c0-1.378-1.122-2.5-2.5-2.5S9 11.122 9 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm9 0c0-1.378-1.122-2.5-2.5-2.5S18 11.122 18 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm-13 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm2 0a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm12 0c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3.002c-.007.001-.013.005-.021.005l-.506.017h-.017a.5.5 0 0 1-.016-.999l.506-.017c.018-.002.035.006.052.007A3.503 3.503 0 0 1 20.5 17c1.93 0 3.5 1.57 3.5 3.5zm-1 0c0-1.378-1.122-2.5-2.5-2.5S18 19.122 18 20.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5z"},"vercel":{"c":"#ffffff","d":"m12 1.608 12 20.784H0Z"},"render":{"c":"#46e3b7","d":"M18.263.007c-3.121-.147-5.744 2.109-6.192 5.082-.018.138-.045.272-.067.405-.696 3.703-3.936 6.507-7.827 6.507-1.388 0-2.691-.356-3.825-.979a.2024.2024 0 0 0-.302.178V24H12v-8.999c0-1.656 1.338-3 2.987-3h2.988c3.382 0 6.103-2.817 5.97-6.244-.12-3.084-2.61-5.603-5.682-5.75"},"mongoose":{"c":"#ff6b6b","d":"M14.014 7.37a9.162 9.162 0 0 0-.808.025c-.218.017-.434.072-.65.11.229.118.456.213.68.315.225.103.436.232.629.387-.253-.097-.499-.208-.752-.298a8.046 8.046 0 0 0-1.624-.421c-.273-.037-.546-.073-.819.005-.276.078-.354.18-.38.458-.04.46.098.887.281 1.298a4.432 4.432 0 0 0 1.185 1.573c.391.335.825.598 1.305.787.136.053.274.103.411.155l-.009.032c-.263-.072-.532-.126-.787-.22a4.14 4.14 0 0 1-1.222-.73 4.16 4.16 0 0 1-1.007-1.22 3.43 3.43 0 0 1-.43-1.609l-.012.005C4.891 7.488.402 11.595.035 11.94l-.034.014c-.002.005 0 .01.003.016L0 11.974l.005-.002c.004.008.01.016.013.024.087-.019.173-.042.26-.054l.069-.01c.324-.115.655-.205.997-.253.484-.069.985-.159 1.48-.156.468.002.943.074 1.402.153.129.022.255.052.38.087.335.075.65.21.933.391l.06.03c.403.19.758.47 1.038.811.052.057.141.116.187.178.096.114.142.236.303.363v-1.737h2.01l.939 1.733.942-1.733h2.07v3.357l.343-.226s.375-1 2.116-1.14l1.996-.064c-.308-.637-.307-.637-.159-.83.147-.19 1.28-.314 1.48-.433l2.912-.588c.007-.022.015.012.03.007.072-.022.147-.037.25-.061l.66-.16c.042-.025.093-.034.14-.05.308-.107.577-.245.726-.573.145-.319.339-.616.41-.967.022-.111.003-.208-.078-.288-.097-.096-.222-.138-.35-.171-.421-.173-.84-.35-1.264-.513-.261-.101-.529-.185-.795-.27a30.574 30.574 0 0 0-.794-.243c-.244-.072-.49-.138-.736-.205-.24-.066-.48-.133-.72-.192-.282-.07-.565-.13-.847-.195-.215-.05-.428-.102-.644-.146-.234-.047-.47-.089-.706-.13-.302-.053-.602-.112-.905-.153-.366-.05-.734-.082-1.101-.125-.345-.04-.691-.065-1.038-.07zm-3.303.767a.154.154 0 0 1 .056.007c.42.13.83.277 1.216.491.365.203.695.45.979.756.012.013.02.028.036.05l-.645-.293-.021.026.37.551-.022.022a1.986 1.986 0 0 0-.665-.322l-.02.02.633.74-.416-.136-.017.02c.163.27.376.505.58.775-.354-.2-.665-.42-.956-.669a4.488 4.488 0 0 1-1.01-1.185c-.107-.19-.201-.385-.222-.606a.468.468 0 0 1 .011-.15.123.123 0 0 1 .113-.097zm5.424.668c.154.002.311-.006.464.015.278.037.555.092.832.14.158.027.317.052.474.086.297.064.594.133.89.2.196.046.392.092.587.14l-.329.161c-.365.027-.731.055-1.097.057a3.268 3.268 0 0 1-.675-.074c-.28-.058-.514-.196-.652-.466-.02-.04-.09-.063-.14-.078-.18-.054-.362-.1-.544-.168.063-.005.126-.014.19-.013zm3.223 2.635.005.02c-.08.022-.16.042-.239.067-.455.14-.916.266-1.363.428-.28.101-.544.25-.81.388-.233.119-.315.322-.287.575.019.162.04.324.055.488a1.786 1.786 0 0 1-.288-.701c-.035-.169.058-.273.18-.365.238-.178.496-.318.777-.41.35-.117.702-.233 1.059-.325.251-.065.513-.09.77-.133.048-.008.094-.021.141-.032zM9.141 13.955v2.676h1.869l.064-.066v-2.61l-.97 1.495z"},"betterauth":{"c":"#FFFFFF","d":"M0 3.39v17.22h5.783V15.06h6.434V8.939H5.783V3.39ZM12.217 8.94h5.638v6.122h-5.638v5.548H24V3.391H12.217Z"},"openrouter":{"c":"#94A3B8","d":"M16.778 1.844v1.919q-.569-.026-1.138-.032-.708-.008-1.415.037c-1.93.126-4.023.728-6.149 2.237-2.911 2.066-2.731 1.95-4.14 2.75-.396.223-1.342.574-2.185.798-.841.225-1.753.333-1.751.333v4.229s.768.108 1.61.333c.842.224 1.789.575 2.185.799 1.41.798 1.228.683 4.14 2.75 2.126 1.509 4.22 2.11 6.148 2.236.88.058 1.716.041 2.555.005v1.918l7.222-4.168-7.222-4.17v2.176c-.86.038-1.611.065-2.278.021-1.364-.09-2.417-.357-3.979-1.465-2.244-1.593-2.866-2.027-3.68-2.508.889-.518 1.449-.906 3.822-2.59 1.56-1.109 2.614-1.377 3.978-1.466.667-.044 1.418-.017 2.278.02v2.176L24 6.014Z"},"neon":{"c":"#34D59A","d":"M24 0V24l-9.365-8.045V24H0V0ZM2.942 21.087h8.751V9.563l9.365 8.204V2.919L2.942 2.914Z"},"shadcnui":{"c":"#ffffff","d":"M22.219 11.784 11.784 22.219c-.407.407-.407 1.068 0 1.476.407.407 1.068.407 1.476 0L23.695 13.26c.407-.408.407-1.069 0-1.476-.408-.407-1.069-.407-1.476 0ZM20.132.305.305 20.132c-.407.407-.407 1.068 0 1.476.408.407 1.069.407 1.476 0L21.608 1.781c.407-.407.407-1.068 0-1.476-.408-.407-1.069-.407-1.476 0Z"},"npm":{"c":"#CB3837","d":"M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"},"google":{"c":"#4285F4","d":"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"},"oop":{"c":"#ffb454","stroke":1,"body":"<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"8\" rx=\"2\"/><path d=\"M11 7h6a2 2 0 0 1 2 2v4M13 17H7a2 2 0 0 1-2-2v-4\"/>"},"puzzle":{"c":"#c8f169","stroke":1,"body":"<path d=\"M14 3v4a2 2 0 0 0 2 2h4v4a2 2 0 0 1-2 2h-4v6H8v-4a2 2 0 0 0-2-2H2V9h4a2 2 0 0 0 2-2V3z\"/>"},"workflow":{"c":"#7aa5ff","stroke":1,"body":"<rect x=\"3\" y=\"3\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M6 9v6a3 3 0 0 0 3 3h6M18 15V9a3 3 0 0 0-3-3H9\"/>"}};
function brandSVG(name){
  var ic=BRAND_ICONS[name];if(!ic)return '';
  var tile=(name==='javascript'||name==='typescript')?' tile':'';
  var spin=(name==='react')?' spin':'';
  if(ic.stroke)return '<svg class="blogo'+tile+spin+'" viewBox="0 0 24 24" fill="none" stroke="'+ic.c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic.body+'</svg>';
  return '<svg class="blogo'+tile+spin+'" viewBox="0 0 24 24" fill="'+ic.c+'" aria-hidden="true"><path d="'+ic.d+'"/></svg>';
}
function orbHTML(s,extra){
  var subs=(s.sub||[]).map(function(n,i){
    return '<span class="sub-badge'+(i>0?' b2':'')+'" title="'+n+'">'+brandSVG(n)+'</span>';
  }).join('');
  return '<span class="orb '+(extra||'')+'" style="--c:'+s.color+'">'+brandSVG(s.icon)+subs+'</span>';
}
/* ---------- Skills constellation: planets in orbit, no meters ---------- */
var skillMode='frontend';
var ORBIT_CFG=[
  {r:.415,a:-1.35,speed:.00021},
  {r:.275,a:-.25,speed:-.00034},
  {r:.425,a:.85,speed:.00019},
  {r:.285,a:2.15,speed:-.00031},
  {r:.405,a:3.45,speed:.00023}
];
var orbit={t:0,last:0,paused:false,sel:0,holdUntil:0,started:false};
var SKILL_REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function gemsHTML(level,color){
  var on=Math.round(level/20),out='<div class="gems"><span>POWER</span>';
  for(var i=0;i<5;i++)out+='<i class="gem'+(i<on?' on':'')+'" style="animation-delay:'+(i*90)+'ms"></i>';
  return out+'</div>';
}
function selectSkill(i,user){
  orbit.sel=i;
  if(user)orbit.holdUntil=Date.now()+9000;
  var s=SKILLS[skillMode][i];
  $$('#orbitNodes .orbit-node').forEach(function(n,j){n.classList.toggle('sel',j===i)});
  $$('#skillModules .module').forEach(function(n,j){n.classList.toggle('sel',j===i)});
  var insp=$('#skillInspector');
  insp.style.setProperty('--c',s.color);
  insp.innerHTML='<div class="insp-in">'
    +'<div class="insp-kicker">'+SKILL_MODES[skillMode]+' · PLANET 0'+(i+1)+'</div>'
    +'<div class="insp-top">'+orbHTML(s,'insp-orb')
    +'<div><h3>'+s.name+'</h3><span class="tier" style="background:'+s.color+'">★ '+s.tier+'</span></div></div>'
    +'<p>'+s.desc+'</p>'
    +gemsHTML(s.level,s.color)
    +'<div class="proof-label">PROVEN IN REAL PRODUCTS</div>'
    +'<div class="proof-chips">'+s.proof.split(' · ').map(function(p){return '<span>'+p+'</span>'}).join('')+'</div>'
    +'</div>';
  drawOrbit();
}
function renderSkills(){
  var list=SKILLS[skillMode];
  $('#orbitStage').dataset.mode=skillMode;$('#orbitStage').dataset.count=list.length;
  $('#orbitLines').innerHTML=list.map(function(s){
    return '<line stroke="'+s.color+'" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round"/>';
  }).join('');
  $('#orbitNodes').innerHTML=list.map(function(s,i){
    return '<button class="orbit-node" data-skill="'+i+'" aria-label="Inspect skill '+s.name+'">'
      +'<span class="orb-inner" style="animation-delay:'+(i*110)+'ms">'
      +orbHTML(s)
      +'<span class="orb-label">'+s.short+'</span></span></button>';
  }).join('');
  $('#skillModules').innerHTML=list.map(function(s,i){
    return '<button class="module" data-skill="'+i+'" style="--c:'+s.color+';animation-delay:'+(i*90)+'ms" aria-label="Inspect skill '+s.name+'">'
      +'<span class="num">0'+(i+1)+'</span>'
      +orbHTML(s)
      +'<h3>'+s.name+'</h3>'
      +'<span class="m-tier">★ '+s.tier+'</span>'
      +'<span class="m-proof">'+s.proof+'</span></button>';
  }).join('');
  $$('#orbitNodes .orbit-node, #skillModules .module').forEach(function(b){
    b.addEventListener('click',function(){selectSkill(+b.dataset.skill,true)});
  });
  orbit.t=0;
  selectSkill(0,false);
}
function drawOrbit(){
  var stage=$('#orbitStage');if(!stage)return;
  var W=stage.clientWidth,H=stage.clientHeight,cx=W/2,cy=H/2;
  var nodes=$$('#orbitNodes .orbit-node'),lines=$$('#orbitLines line');
  var svg=$('#orbitLines');svg.setAttribute('viewBox','0 0 '+W+' '+H);
  nodes.forEach(function(node,i){
    var n=nodes.length,cfg=n>5?{r:(i%2?.29:.405),a:-1.5+(Math.PI*2*i/n),speed:(i%2?-1:1)*.00022}:ORBIT_CFG[i],a=cfg.a+orbit.t*cfg.speed;
    var x=cx+Math.cos(a)*W*cfg.r, y=cy+Math.sin(a)*H*cfg.r*.8;
    var depth=(Math.sin(a)+1)/2;
    var scale=(.8+depth*.34)*(i===orbit.sel?1.1:1);
    node.style.transform='translate(-50%,-50%) translate('+(x-cx).toFixed(1)+'px,'+(y-cy).toFixed(1)+'px) scale('+scale.toFixed(3)+')';
    node.style.opacity=i===orbit.sel?1:(.68+depth*.32).toFixed(2);
    node.style.zIndex=i===orbit.sel?24:3+Math.round(depth*12);
    if(lines[i]){
      lines[i].setAttribute('x1',cx);lines[i].setAttribute('y1',cy);
      lines[i].setAttribute('x2',x);lines[i].setAttribute('y2',y);
      lines[i].setAttribute('opacity',i===orbit.sel?.85:.16);
    }
  });
}
function orbitLoop(ts){
  var view=$('#view-skills');
  if(!view.classList.contains('on')||document.hidden){orbit.started=false;orbit.last=0;return}
  requestAnimationFrame(orbitLoop);
  var dt=Math.min(ts-(orbit.last||ts),50);orbit.last=ts;
  if(!orbit.paused&&!SKILL_REDUCED)orbit.t+=dt;
  drawOrbit();
}
function animateBars(){ /* entering skills view: wake the constellation */
  if(!orbit.started){orbit.started=true;requestAnimationFrame(orbitLoop)}
  drawOrbit();
}
renderSkills();
animateBars();
document.addEventListener('visibilitychange',function(){if(!document.hidden&&$('#view-skills').classList.contains('on'))animateBars()});
var orbitStageEl=$('#orbitStage');
orbitStageEl.addEventListener('pointerenter',function(){orbit.paused=true});
orbitStageEl.addEventListener('pointerleave',function(){orbit.paused=false});
orbitStageEl.addEventListener('focusin',function(){orbit.paused=true});
orbitStageEl.addEventListener('focusout',function(){orbit.paused=false});
window.addEventListener('resize',drawOrbit);
/* auto-tour: planets take turns in the inspector */
setInterval(function(){
  if(SKILL_REDUCED||orbit.paused||document.hidden)return;
  if(!$('#view-skills').classList.contains('on'))return;
  if(Date.now()<orbit.holdUntil)return;
  selectSkill((orbit.sel+1)%SKILLS[skillMode].length,false);
},3400);
$('#skillSeg').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b||b.dataset.mode===skillMode)return;
  $$('#skillSeg button').forEach(function(x){x.classList.toggle('active',x===b)});
  skillMode=b.dataset.mode;
  orbit.holdUntil=Date.now()+5000;
  renderSkills();
});
/* toolbox: two rivers flowing opposite ways */
(function(){
  var TOOL_ICONS={'React':'react','Next.js':'nextdotjs','TypeScript':'typescript','Tailwind':'tailwindcss','Node.js':'nodedotjs','Express':'express','MongoDB':'mongodb','PostgreSQL':'postgresql','NestJS':'nestjs','Flutter':'flutter','Stripe':'stripe','Better Auth':'shield-check','JWT':'jsonwebtokens','Framer Motion':'framer','Figma':'figma','Cloudflare':'cloudflare','GitHub':'github','REST APIs':'braces','DaisyUI':'daisyui','Mongoose':'mongoose','Neon':'neon','RBAC':'shield-check','OOP':'oop','Problem Solving':'puzzle','SSLCommerz':'stripe','AI Integration':'googlegemini','Docker':'docker','CI/CD':'githubactions','Vercel':'vercel','Render':'render','npm':'npm','Automation':'workflow'};
  function row(list,rev){
    var chips=list.map(function(t){
      return '<span class="mq-chip">'+brandSVG(TOOL_ICONS[t])+t+'</span>';
    }).join('');
    return '<div class="marquee"><div class="mq-track'+(rev?' rev':'')+'">'+chips+chips+'</div></div>';
  }
  $('#toolMarquee').innerHTML=row(TOOLS.slice(0,Math.ceil(TOOLS.length/2)),false)+row(TOOLS.slice(Math.ceil(TOOLS.length/2)),true);
})();

/* ---------- Journey: cinematic road, real images, play tour ---------- */
var J_REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#journeyLog').innerHTML=JOURNEY.map(function(j,i){
  var imgs=j.imgs.map(function(im,k){
    return '<img src="'+im.src+'" alt="'+im.label+'" loading="lazy" decoding="async" class="'+(k===0?'on':'')+'" data-label="'+im.label+'">';
  }).join('');
  var dots=j.imgs.length>1?'<div class="j-dots">'+j.imgs.map(function(_,k){
    return '<button data-jdot="'+k+'" class="'+(k===0?'on':'')+'" aria-label="Show image '+(k+1)+' of '+j.ver+'"><i></i></button>';
  }).join('')+'</div>':'';
  return '<article class="j-card '+(i%2?'right':'left')+(j.future?' future':'')+'" data-jcard="'+i+'" style="--c:'+j.color+'">'
    +'<div class="j-node" aria-hidden="true">'+j.ver+'</div>'
    +'<div class="j-media" data-jmedia title="Tap to see the next real image">'+imgs
    +'<span class="j-media-shine"></span>'
    +'<span class="j-ver-badge"><b>'+j.ver+'</b> · '+j.date+'</span>'
    +'<span class="j-shot-label" data-jlabel>'+j.imgs[0].label+'</span>'+dots+'</div>'
    +'<div class="j-body">'
    +'<div class="j-phase">CHAPTER 0'+(i+1)+' · '+j.phase+'</div>'
    +'<h3>'+j.title+'</h3><p>'+j.desc+'</p>'
    +'<div class="j-tags">'+j.tags.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>'
    +'<div class="j-proof"><b>'+j.stat+'</b><span>'+j.statLabel+'</span>'
    +(j.future?'<button class="btn lime" data-goto="hire">Write it with me →</button>':'')
    +'</div></div></article>';
}).join('');
$('#jPills').innerHTML=JOURNEY.map(function(j,i){
  return '<button class="j-pill" data-jpill="'+i+'" style="--c:'+j.color+'">'+j.ver+' · '+j.date+'</button>';
}).join('');
/* filmstrip: first real screenshot of every product, looping */
(function(){
  var figs=PRODUCTS.map(function(p){
    return '<figure><img src="'+p.slides[0].src+'" alt="'+p.name+' — real screenshot" loading="lazy" decoding="async"><figcaption>'+p.name.toUpperCase()+' · '+p.statusLabel+'</figcaption></figure>';
  }).join('');
  $('#jFilm').innerHTML=figs+figs;
})();
var jCards=$$('#journeyLog .j-card'),jPills=$$('#jPills .j-pill'),jActive=-1;
function jSetActive(i){
  if(i===jActive)return;jActive=i;
  jCards.forEach(function(c,k){c.classList.toggle('active',k===i)});
  jPills.forEach(function(p,k){p.classList.toggle('on',k===i)});
}
function jShowImage(card,k){
  var imgs=card.querySelectorAll('.j-media img'),dots=card.querySelectorAll('[data-jdot]'),label=card.querySelector('[data-jlabel]');
  k=((k%imgs.length)+imgs.length)%imgs.length;
  imgs.forEach(function(im,j){im.classList.toggle('on',j===k)});
  dots.forEach(function(d,j){d.classList.toggle('on',j===k)});
  if(label)label.textContent=imgs[k].dataset.label;
  card._jimg=k;
}
jCards.forEach(function(card){
  card._jimg=0;
  var media=card.querySelector('[data-jmedia]');
  media.addEventListener('click',function(e){
    if(e.target.closest('[data-jdot]'))return;
    jShowImage(card,card._jimg+1);
  });
  card.querySelectorAll('[data-jdot]').forEach(function(d){
    d.addEventListener('click',function(){jShowImage(card,+d.dataset.jdot)});
  });
});
/* active chapter's images crossfade like a living slideshow */
setInterval(function(){
  if(J_REDUCED||document.hidden||!$('#view-journey').classList.contains('on'))return;
  if(jActive<0)return;
  var card=jCards[jActive];
  if(card.querySelectorAll('.j-media img').length>1)jShowImage(card,card._jimg+1);
},3400);
/* scroll-drawn road + travelling photo orb + active chapter sync */
var jTicking=false;
function jScroll(){
  jTicking=false;
  if(!$('#view-journey').classList.contains('on'))return;
  var road=$('#jRoad'),r=road.getBoundingClientRect(),vh=window.innerHeight;
  var total=Math.max(road.offsetHeight,1);
  var passed=Math.min(Math.max((vh*0.58-r.top)/total,0),1);
  $('#jFill').style.height=(passed*100)+'%';
  $('#jOrb').style.top=(passed*100)+'%';
  $('#jPct').textContent=Math.round(passed*100)+'%';
  var best=0,bestDist=1e9;
  jCards.forEach(function(c,i){
    var cr=c.getBoundingClientRect(),d=Math.abs(cr.top+cr.height/2-vh/2);
    if(d<bestDist){bestDist=d;best=i}
  });
  jSetActive(best);
}
window.addEventListener('scroll',function(){
  if(!jTicking){jTicking=true;requestAnimationFrame(jScroll)}
},{passive:true});
window.addEventListener('resize',jScroll);
/* staggered cinematic reveal */
if('IntersectionObserver' in window&&!J_REDUCED){
  var jIO=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');jIO.unobserve(en.target)}
    });
  },{threshold:.16,rootMargin:'0px 0px -8% 0px'});
  jCards.forEach(function(c){jIO.observe(c)});
}else jCards.forEach(function(c){c.classList.add('in')});
/* chapter pills jump the road */
jPills.forEach(function(p,i){
  p.addEventListener('click',function(){
    jStopTour();
    jCards[i].scrollIntoView({behavior:J_REDUCED?'auto':'smooth',block:'center'});
  });
});
/* play tour: the road travels itself */
var jTour={on:false,timer:null,idx:0};
function jStopTour(){
  if(!jTour.on)return;
  jTour.on=false;clearTimeout(jTour.timer);
  var b=$('#jPlay');b.classList.remove('playing');
  b.querySelector('span').textContent='Play tour';
}
function jTourStep(){
  if(!jTour.on)return;
  if(jTour.idx>=jCards.length){
    jStopTour();toast('Tour complete — the next chapter is yours to write');
    return;
  }
  jSetActive(jTour.idx);
  jCards[jTour.idx].scrollIntoView({behavior:J_REDUCED?'auto':'smooth',block:'center'});
  jTour.idx++;
  jTour.timer=setTimeout(jTourStep,3800);
}
$('#jPlay').addEventListener('click',function(){
  if(jTour.on){jStopTour();return}
  jTour.on=true;jTour.idx=0;
  this.classList.add('playing');
  this.querySelector('span').textContent='Stop tour';
  toast('Playing the journey — sit back and watch the road');
  jTourStep();
});
window.addEventListener('wheel',function(){if(jTour.on)jStopTour()},{passive:true});
/* hero counters replay every time the journey opens */
function jCounters(){
  $$('[data-jcount]').forEach(function(el){
    var target=+el.dataset.jcount,start=null;
    if(J_REDUCED){el.textContent=target;return}
    function step(ts){
      if(!start)start=ts;
      var p=Math.min((ts-start)/1200,1);
      el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}
window.__journeyWake=function(){
  jCounters();
  setTimeout(jScroll,90);setTimeout(jScroll,480);
};

/* ---------- Command palette ---------- */
var COMMANDS=NAV.map(function(n){return{label:'Go to '+n.label,hint:'PAGE',run:function(){goto(n.id)}}})
  .concat(PRODUCTS.map(function(p){return{label:'Open product: '+p.name,hint:p.catLabel,run:function(){openProduct(p.id)}}}))
  .concat([{label:'Toggle light / dark theme',hint:'SYSTEM',run:toggleTheme},
           {label:'Copy my email',hint:'CONTACT',run:copyEmail},
           {label:'Open GitHub profile',hint:'LINK',run:function(){window.open('https://github.com/Sabbirromanbai','_blank')}},
           {label:'WhatsApp Sabbir — 01608-941748',hint:'CONTACT',run:function(){window.open('https://wa.me/8801608941748?text=Hello%20Sabbir%2C%20I%20have%20a%20project%20idea','_blank')}},
           {label:'Call Sabbir — +880 1608-941748',hint:'CONTACT',run:function(){var a=document.createElement('a');a.href='tel:+8801608941748';document.body.appendChild(a);a.click();a.remove()}},
           {label:'Open LinkedIn profile',hint:'CONTACT',run:function(){window.open('https://www.linkedin.com/in/md-sabbir-hossen-9000593b6/','_blank')}}]);
function renderPalette(q){
  var list=COMMANDS.filter(function(c){return c.label.toLowerCase().indexOf(q.toLowerCase())>-1});
  $('#paletteList').innerHTML=list.length?list.map(function(c,i){
    return '<button class="cmd'+(i===0?' sel':'')+'" data-cmd="'+COMMANDS.indexOf(c)+'">'+c.label+'<span>'+c.hint+'</span></button>';
  }).join(''):'<div style="padding:18px;color:var(--muted);font-weight:700">Nothing found. Try “GasHisab” or “Hire”.</div>';
  $$('#paletteList .cmd').forEach(function(b){b.addEventListener('click',function(){closePalette();COMMANDS[+b.dataset.cmd].run()})});
}
function openPalette(){$('#paletteOverlay').classList.add('on');$('#paletteInput').value='';renderPalette('');setTimeout(function(){$('#paletteInput').focus()},60)}
function closePalette(){$('#paletteOverlay').classList.remove('on')}
$('#searchBtn').addEventListener('click',openPalette);
$('#cmdBtnSide').addEventListener('click',openPalette);
$('#paletteInput').addEventListener('input',function(){renderPalette(this.value)});
$('#paletteInput').addEventListener('keydown',function(e){
  if(e.key==='Enter'){var first=$('#paletteList .cmd');if(first)first.click()}
});
$('#paletteOverlay').addEventListener('click',function(e){if(e.target===this)closePalette()});
document.addEventListener('keydown',function(e){
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}
  if(e.key==='Escape'){closePalette();closeModal()}
});

/* ---------- Copy email ---------- */
function copyEmail(){
  var email='sabbirbai811@gmail.com';
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(email).then(function(){toast('Email copied: '+email)},function(){toast(email)});
  }else toast(email);
}
$('#copyEmail').addEventListener('click',copyEmail);

setTimeout(function(){toast('Welcome to Sabbir OS — press ⌘K to explore')},1400);


/* ---------- v9 Hire Me: mission control ---------- */
var MISSIONS=[
  {id:'website',num:'MISSION 01',color:'#5eb1ff',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
   title:'Website / Landing',short:'A premium online presence for your business — colourful, fast and mobile-first.',
   stageTitle:'A website people remember',url:'your-business — premium website',
   desc:'Like HaatBazaar and PizzaBari: clean design that impresses at first sight, with a working AI chatbot and WhatsApp so customers can reach you in one tap.',
   points:['Premium, colourful, mobile-first design','AI chatbot + WhatsApp button built in','E-commerce, landing page or business site','Free demo before you decide anything'],
   chips:['E-COMMERCE','LANDING PAGE','AI CHATBOT','WHATSAPP'],
   cta:'Start my website →',subject:'Website project for Sabbir',
   imgs:[{src:'/assets/products/haatbazaar.webp',label:'HaatBazaar — e-commerce storefront'},{src:'/assets/products/pizzabari.webp',label:'PizzaBari — ordering platform'},{src:'/assets/products/aichat.webp',label:'AI automation website — live chatbot'}]},
  {id:'saas',num:'MISSION 02',color:'#c8f169',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
   title:'Your SaaS, built',short:'Auth, payments, database, dashboard, deploy — the full product, like GasHisab.',
   stageTitle:'Your product, end to end',url:'your-saas — dashboard + payments',
   desc:'The same engine behind GasHisab, Chamber Serial Lite and StockPilot Pro: secure login, user roles, payments, a real database and an admin dashboard — deployed live and verified.',
   points:['Secure login + user roles (RBAC)','Stripe payments + webhooks','Admin dashboard / CRM included','MongoDB / PostgreSQL backend, deployed live'],
   chips:['SAAS MVP','DASHBOARD','STRIPE','DATABASE'],
   cta:'Build my product →',subject:'SaaS MVP project for Sabbir',
   imgs:[{src:'/assets/products/gashisab.webp',label:'GasHisab — LPG dealer SaaS'},{src:'/assets/products/chamber.webp',label:'Chamber Serial Lite — live serial'},{src:'/assets/products/stockpilot.webp',label:'StockPilot Pro — wholesale dashboard'},{src:'/assets/products/novaadmin.webp',label:'NovaAdmin — dashboard template'}]},
  {id:'rescue',num:'MISSION 03',color:'#ffb454',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
   title:'Fix my AI-built app',short:'Built with Lovable, Bolt, v0 or Cursor — and now it is broken? I fix & deploy it.',
   stageTitle:'Broken app? Rescue mission',url:'your-app — fixed & deployed',
   desc:'AI builders are fast, but real users find real bugs. I debug like a real developer, fix the root cause, deploy it live and verify by clicking through every flow.',
   points:['Bug fix by a real developer, root cause first','Deploy live, verified clicking through','Honest report of what was wrong','Polish: speed, design and mobile fixes'],
   chips:['BUG FIX','DEPLOY','LOVABLE · BOLT · V0','CURSOR'],
   cta:'Rescue my app →',subject:'Fix my app Sabbir',
   imgs:[{src:'/assets/products/carenova.webp',label:'CareNova — AI healthcare, live-verified'},{src:'/assets/products/hisab360.webp',label:'HISAB360 — live business hisab'},{src:'/assets/products/messmanager.webp',label:'Mess Manager — used every day'}]}
];
(function(){
  var stage=$('#hireStage');if(!stage)return;
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cardsWrap=$('#missionCards'),body=$('#stageBody'),urlEl=$('#stageUrl'),labelEl=$('#stageLabel'),
      dotsWrap=$('#stageDots'),bar=$('#stageBar'),media=$('#stageMedia'),
      imgA=$('#stageImgA'),imgB=$('#stageImgB');
  var cur=1,shot=0,front=imgA,back=imgB,timer=null,paused=false,DELAY=3400;
  var check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5L19.5 6.5"/></svg>';
  var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';

  cardsWrap.innerHTML=MISSIONS.map(function(m,i){
    return '<button class="mission-card" type="button" data-mission="'+i+'" aria-pressed="false" style="--c:'+m.color+'">'
      +'<span class="mission-top"><span class="mission-ic">'+m.icon+'</span>'
      +'<span><span class="mission-num">'+m.num+'</span><br><span class="mission-state">SELECT</span></span></span>'
      +'<h4>'+m.title+'</h4><p>'+m.short+'</p>'
      +'<span class="mission-go">Open this mission '+arrow+'</span></button>';
  }).join('');

  var mq=$('#hireMarquee');
  if(mq){
    var words=['SAAS PRODUCTS','E-COMMERCE','AI CHATBOTS','DASHBOARDS','STRIPE PAYMENTS','ADMIN PANELS','BUG FIX + DEPLOY','LANDING PAGES','REMOTE · WORLDWIDE'];
    var half=words.map(function(w){return '<span><i>✦</i>'+w+'</span>'}).join('');
    mq.innerHTML=half+half;
  }

  function hireVisible(){var v=$('#view-hire');return v&&v.classList.contains('on')&&!document.hidden}
  function progress(wait){
    bar.style.transition='none';bar.style.transform='scaleX(0)';
    if(reduced||paused||!hireVisible())return;
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      bar.style.transition='transform '+DELAY+'ms linear';bar.style.transform='scaleX(1)';
    })});
  }
  function schedule(){
    clearTimeout(timer);
    if(reduced||paused||!hireVisible())return;
    timer=setTimeout(function(){showShot(shot+1);schedule()},DELAY);
  }
  function showShot(k){
    var m=MISSIONS[cur];
    shot=((k%m.imgs.length)+m.imgs.length)%m.imgs.length;
    back.src=m.imgs[shot].src;back.alt=m.imgs[shot].label;
    back.classList.add('on');front.classList.remove('on');
    var t=front;front=back;back=t;
    labelEl.textContent=m.imgs[shot].label;
    dotsWrap.querySelectorAll('button').forEach(function(d,j){d.classList.toggle('on',j===shot)});
    progress();
  }
  function select(i,announce){
    cur=i;shot=0;
    var m=MISSIONS[i];
    stage.style.setProperty('--c',m.color);
    cardsWrap.querySelectorAll('.mission-card').forEach(function(c,j){
      var on=j===i;
      c.classList.toggle('sel',on);
      c.setAttribute('aria-pressed',on?'true':'false');
      c.querySelector('.mission-state').textContent=on?'● ACTIVE':'SELECT';
    });
    urlEl.textContent=m.url;
    dotsWrap.innerHTML=m.imgs.map(function(_,j){
      return '<button type="button" aria-label="Screenshot '+(j+1)+'"><i></i></button>';
    }).join('');
    dotsWrap.querySelectorAll('button').forEach(function(d,j){
      d.addEventListener('click',function(){showShot(j);schedule()});
    });
    body.innerHTML='<div class="stage-in">'
      +'<div class="stage-kicker">'+m.num+' · '+m.title.toUpperCase()+'</div>'
      +'<h3>'+m.stageTitle+'</h3><p>'+m.desc+'</p>'
      +'<ul class="stage-list">'+m.points.map(function(pt,j){
          return '<li style="animation-delay:'+(j*90)+'ms">'+check+'<span>'+pt+'</span></li>';
        }).join('')+'</ul>'
      +'<div class="stage-chips">'+m.chips.map(function(c){return '<span>'+c+'</span>'}).join('')+'</div>'
      +'<div class="stage-cta"><a class="btn mission-btn" href="mailto:sabbirbai811@gmail.com?subject='+encodeURIComponent(m.subject)+'">'+m.cta+'</a>'
      +'<button class="btn" type="button" data-goto="products">See proof first</button></div></div>';
    /* first shot paints instantly, later shots crossfade */
    front.src=m.imgs[0].src;front.alt=m.imgs[0].label;
    front.classList.add('on');back.classList.remove('on');
    labelEl.textContent=m.imgs[0].label;
    dotsWrap.querySelectorAll('button').forEach(function(d,j){d.classList.toggle('on',j===0)});
    progress();schedule();
    if(announce)toast(m.title+' — mission loaded');
  }
  cardsWrap.addEventListener('click',function(e){
    var card=e.target.closest('[data-mission]');if(!card)return;
    var i=+card.dataset.mission;
    if(i!==cur)select(i,true);
    if(window.innerWidth<1020)stage.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  });
  media.addEventListener('pointerenter',function(){paused=true;clearTimeout(timer);bar.style.transition='none'});
  media.addEventListener('pointerleave',function(){paused=false;progress();schedule()});
  media.addEventListener('focusin',function(){paused=true;clearTimeout(timer)});
  media.addEventListener('focusout',function(){paused=false;progress();schedule()});
  document.addEventListener('visibilitychange',function(){if(hireVisible()){progress();schedule()}else clearTimeout(timer)});
  select(1,false);

  /* rotating hero word */
  var word=$('#hireWord');
  if(word&&!reduced){
    var words=['SaaS product','website','dashboard','AI experience','online shop'],wi=0;
    setInterval(function(){
      if(!hireVisible())return;
      word.classList.add('swap');
      setTimeout(function(){wi=(wi+1)%words.length;word.textContent=words[wi];word.classList.remove('swap')},320);
    },3000);
  }

  /* counters + process line every time Hire opens */
  window.__hireWake=function(){
    $$('[data-hcount]').forEach(function(el){
      var target=+el.dataset.hcount,start=null;
      if(reduced){el.textContent=target;return}
      function step(ts){
        if(!start)start=ts;
        var p=Math.min((ts-start)/1300,1);
        el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
        if(p<1)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    var proc=$('#hireProcess');
    if(proc){proc.classList.remove('in');requestAnimationFrame(function(){requestAnimationFrame(function(){proc.classList.add('in')})})}
    progress();schedule();
  };
})();

/* ---------- Premium motion: reveal, tilt, glow, role rotator ---------- */
var REDUCED=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=window.matchMedia('(hover:hover) and (pointer:fine)').matches;

/* rotating role under the photo */
(function(){
  var el=$('#roleWord');if(!el)return;
  var roles=['SaaS FOUNDER IN THE MAKING','AI-POWERED WEB ENGINEER','PRODUCT BUILDER · BANGLADESH','REMOTE DEVELOPER · WORLDWIDE'],i=0;
  setInterval(function(){
    el.classList.add('swap');
    setTimeout(function(){i=(i+1)%roles.length;el.textContent=roles[i];el.classList.remove('swap')},320);
  },2800);
})();

/* staggered reveal on scroll / view switch */
var revealIO=('IntersectionObserver' in window&&!REDUCED)?new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(en.isIntersecting){en.target.classList.add('in');revealIO.unobserve(en.target)}
  });
},{threshold:.01,rootMargin:'0px 0px 14% 0px'}):null;
function armReveal(scope){
  var els=(scope||document).querySelectorAll('.kpi,.panel,.contact-strip,.ticker,.sec-head,.prod,.log-item,.feed-item,.hire-hero,.mission-card,.hire-stage,.hire-process,.hire-final,.contact-card');
  var seen={};
  els.forEach(function(el){
    if(el.classList.contains('rv'))return;
    if(el.closest('.hero'))return;
    el.classList.add('rv');
    var key=el.parentNode?(el.parentNode.id||el.parentNode.className):'x';
    seen[key]=(seen[key]||0)+1;
    el.style.animationDelay=Math.min((seen[key]-1)*70,350)+'ms';
    el.addEventListener('animationend',function h(ev){
      if(ev.target!==el||ev.animationName!=='rv-in')return;
      el.classList.remove('rv','in');el.style.animationDelay='';el.removeEventListener('animationend',h);
    });
    if(revealIO)revealIO.observe(el);else el.classList.add('in');
  });
}
armReveal(document);
function revealFallback(){
  document.querySelectorAll('.rv:not(.in)').forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.height&&r.top<innerHeight*1.05&&r.bottom>-40)el.classList.add('in');
  });
}
setTimeout(revealFallback,500);setTimeout(revealFallback,1400);
addEventListener('scroll',function(){requestAnimationFrame(revealFallback)},{passive:true});
document.addEventListener('click',function(e){if(e.target.closest('[data-view],[data-goto]')){setTimeout(revealFallback,120);setTimeout(revealFallback,700)}});
/* product cards re-render on filter — arm the new ones */
new MutationObserver(function(){armReveal($('#productGrid'))}).observe($('#productGrid'),{childList:true});

/* 3D tilt + spotlight tracking on cards */
if(FINE&&!REDUCED){
  var tiltEl=null;
  document.addEventListener('pointermove',function(e){
    var el=e.target.closest?e.target.closest('.tilt,.prod,.kpi'):null;
    if(tiltEl&&tiltEl!==el){tiltEl.style.transform='';tiltEl=null}
    if(!el)return;
    tiltEl=el;
    var r=el.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.setProperty('--mx',(x*100)+'%');
    el.style.setProperty('--my',(y*100)+'%');
    var lift=el.classList.contains('prod')?-4:-2;
    el.style.transform='perspective(900px) rotateX('+((0.5-y)*6).toFixed(2)+'deg) rotateY('+((x-0.5)*7).toFixed(2)+'deg) translateY('+lift+'px)';
  },{passive:true});
  document.addEventListener('pointerleave',function(){if(tiltEl){tiltEl.style.transform='';tiltEl=null}});
}

/* smooth screenshot sliders: autoplay + arrows + dots + swipe/drag */
var sliderSeq=0;
var REDUCED_SLIDER=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function initSliders(scope){
  if(typeof sliderSeq!=='number'||isNaN(sliderSeq))sliderSeq=0;
  (scope||document).querySelectorAll('[data-slider]').forEach(function(el){
    if(el._sliderReady)return;el._sliderReady=true;
    var track=el.querySelector('.slider-track'),
        slides=el.querySelectorAll('.slide'),
        dotsWrap=el.querySelector('.shot-dots'),
        counter=el.querySelector('.slide-counter b'),
        bar=el.querySelector('.shot-progress i'),
        n=slides.length,idx=0,timer=null,paused=false,visible=false,seq=sliderSeq++,
        delay=5600+(seq%3)*800,firstWait=delay+(seq%4)*1100;
    if(n<2)return;
    for(var i=0;i<n;i++){
      var d=document.createElement('button');
      d.setAttribute('aria-label','Go to screenshot '+(i+1));
      d.innerHTML='<i></i>';
      (function(k){d.addEventListener('click',function(e){e.stopPropagation();go(k);restart()})})(i);
      dotsWrap.appendChild(d);
    }
    var dots=dotsWrap.querySelectorAll('button');
    function paint(){
      dots.forEach(function(d,j){d.classList.toggle('on',j===idx)});
      slides.forEach(function(sl,j){
        var was=sl.classList.contains('on');
        sl.classList.toggle('on',j===idx);
        if(was&&j!==idx){sl.classList.add('leaving');setTimeout(function(){sl.classList.remove('leaving')},700)}
        else if(j===idx)sl.classList.remove('leaving');
      });
      if(counter)counter.textContent=idx+1;
    }
    function progress(wait){
      if(!bar)return;
      bar.style.transition='none';bar.style.transform='scaleX(0)';
      if(REDUCED_SLIDER||paused||!visible)return;
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        bar.style.transition='transform '+(wait||delay)+'ms linear';bar.style.transform='scaleX(1)';
      })});
    }
    function go(k){idx=((k%n)+n)%n;paint();progress()}
    function restart(wait){
      clearTimeout(timer);
      if(REDUCED_SLIDER||paused||!visible||document.hidden)return;
      timer=setTimeout(function(){go(idx+1);restart()},wait||delay);
    }
    function pause(){paused=true;clearTimeout(timer);if(bar){bar.style.transition='none'}}
    function resume(){paused=false;progress();restart()}
    var prev=el.querySelector('.slide-btn.prev'),next=el.querySelector('.slide-btn.next');
    if(prev)prev.addEventListener('click',function(e){e.stopPropagation();go(idx-1);restart()});
    if(next)next.addEventListener('click',function(e){e.stopPropagation();go(idx+1);restart()});
    if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      el.addEventListener('pointerenter',pause);
      el.addEventListener('pointerleave',resume);
    }
    el.addEventListener('focusin',pause);
    el.addEventListener('focusout',resume);
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(en){
        var was=visible;visible=en[0].isIntersecting&&en[0].intersectionRatio>=.35;
        if(visible&&!was){
          slides.forEach(function(sl){var im=sl.querySelector('img');if(im)im.loading='eager'});
          progress(firstWait);restart(firstWait);
        }else if(!visible){clearTimeout(timer);if(bar)bar.style.transition='none'}
      },{threshold:[0,.35,.6]}).observe(el);
    }else{visible=true}
    document.addEventListener('visibilitychange',function(){
      if(document.hidden)clearTimeout(timer);
      else if(visible&&!paused){progress();restart()}
    });
    /* swipe / drag with live follow + smooth snap */
    var frame=el.querySelector('.slider-frame'),startX=null,dx=0;
    frame.addEventListener('pointerdown',function(e){
      if(e.target.closest('.slide-btn,.shot-dots'))return;
      startX=e.clientX;dx=0;pause();
      try{frame.setPointerCapture(e.pointerId)}catch(err){}
    });
    frame.addEventListener('pointermove',function(e){
      if(startX===null)return;
      dx=e.clientX-startX;
    });
    function endDrag(){
      if(startX===null)return;
      var moved=Math.abs(dx)>8;
      if(dx<-42)go(idx+1);else if(dx>42)go(idx-1);else paint();
      if(moved){
        var card=el.closest('[data-open-product]');
        if(card)card._dragged=Date.now();
      }
      startX=null;dx=0;resume();
    }
    frame.addEventListener('pointerup',endDrag);
    frame.addEventListener('pointercancel',endDrag);
    paint();
    if(visible){progress(firstWait);restart(firstWait)}
  });
}
initSliders(document);

/* cursor glow that follows with lag */
if(FINE&&!REDUCED){
  var glow=$('#glow'),gx=innerWidth/2,gy=innerHeight/3,tx=gx,ty=gy;
  document.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;glow.style.opacity='1'},{passive:true});
  (function loop(){
    gx+=(tx-gx)*.08;gy+=(ty-gy)*.08;
    glow.style.transform='translate('+(gx-260)+'px,'+(gy-260)+'px)';
    requestAnimationFrame(loop);
  })();
}

/* ---------- v10 smooth motion: progress, parallax, magnetic ---------- */
(function(){
  var bar=$('#scrollBar'),ticking=false;
  function paintBar(){ticking=false;if(!bar)return;var max=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(scrollY/max,1):0)+')'}
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(paintBar)}},{passive:true});
  paintBar();
  if(REDUCED)return;
  var pxEls=$$('[data-px]'),py=scrollY,running=false;
  function pxLoop(){
    py+=(scrollY-py)*.07;
    var mid=py+innerHeight/2,settled=Math.abs(scrollY-py)<.4;
    pxEls.forEach(function(el){
      if(el.getClientRects().length===0)return;
      var r=el.getBoundingClientRect(),c=r.top+scrollY+r.height/2;
      var off=Math.max(-26,Math.min(26,(mid-c)*parseFloat(el.dataset.px||0.03)));
      el.style.transform='translateY('+off.toFixed(2)+'px)';
    });
    if(!settled)requestAnimationFrame(pxLoop);else running=false;
  }
  function wake(){if(!running){running=true;requestAnimationFrame(pxLoop)}}
  addEventListener('scroll',wake,{passive:true});
  addEventListener('resize',wake);
  document.addEventListener('click',function(e){if(e.target.closest('[data-view],[data-goto]'))setTimeout(wake,80)});
  wake();
  if(FINE){
    document.addEventListener('pointermove',function(e){
      var el=e.target.closest?e.target.closest('.btn.lime,.btn.wa-btn,.contact-card'):null;
      $$('.magnet-on').forEach(function(m){if(m!==el){m.classList.remove('magnet-on');m.style.transform=''}});
      if(!el)return;
      var r=el.getBoundingClientRect();
      var dx=(e.clientX-(r.left+r.width/2))/r.width,dy=(e.clientY-(r.top+r.height/2))/r.height;
      el.classList.add('magnet-on');
      el.style.transform='translate('+(dx*7).toFixed(1)+'px,'+(dy*6-3).toFixed(1)+'px)';
    },{passive:true});
    document.addEventListener('pointerleave',function(){$$('.magnet-on').forEach(function(m){m.classList.remove('magnet-on');m.style.transform=''})});
  }
})();

/* ---------- v11 FIRE homepage: real 3D photo tilt + colour particles ---------- */
(function(){
  var hero=$('#heroMain'),card=$('#photoCard'),p3=$('#photo3d');
  if(!hero||!card||!p3||REDUCED)return;
  var trx=0,try_=0,rx=0,ry=0,hovering=false,t0=performance.now();
  function loop(now){
    if(!hovering&&!FINE){ /* touch: gentle auto-sway so the 3D still lives */
      var t=(now-t0)/1000;
      trx=Math.sin(t*.7)*4.5;try_=Math.sin(t*.55)*7;
    }
    rx+=(trx-rx)*.07;ry+=(try_-ry)*.07;
    p3.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  if(FINE){
    hero.addEventListener('pointermove',function(e){
      var hr=hero.getBoundingClientRect(),cr=card.getBoundingClientRect();
      hero.style.setProperty('--hx',(((e.clientX-hr.left)/hr.width)*100).toFixed(1)+'%');
      hero.style.setProperty('--hy',(((e.clientY-hr.top)/hr.height)*100).toFixed(1)+'%');
      var x=(e.clientX-(cr.left+cr.width/2))/cr.width;
      var y=(e.clientY-(cr.top+cr.height/2))/cr.height;
      x=Math.max(-1.15,Math.min(1.15,x));y=Math.max(-1.15,Math.min(1.15,y));
      hovering=true;try_=x*15;trx=-y*12;
      p3.style.setProperty('--sx',((x+.5)*100).toFixed(1)+'%');
      p3.style.setProperty('--sy',((y+.5)*100).toFixed(1)+'%');
    },{passive:true});
    hero.addEventListener('pointerleave',function(){hovering=false;trx=0;try_=0});
  }
  /* rising colour particles inside the hero */
  var cv=$('#heroFx');if(!cv||!cv.getContext)return;
  var ctx=cv.getContext('2d'),W=0,H=0,dots=[],COLS=['200,241,105','45,212,191','139,124,255','245,200,107','94,177,255','251,113,133'];
  function size(){
    var r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);
    W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  }
  function spawn(seed){
    return{x:Math.random()*W,y:seed?Math.random()*H:H+8,r:1+Math.random()*2.6,
      s:.22+Math.random()*.65,ph:Math.random()*6.28,sw:.4+Math.random()*1.1,
      c:COLS[(Math.random()*COLS.length)|0],a:.25+Math.random()*.55};
  }
  size();
  var N=Math.max(22,Math.min(48,Math.round(W/20))); /* v12 lightweight */
  for(var i=0;i<N;i++)dots.push(spawn(true));
  addEventListener('resize',size);
  (function draw(now){
    requestAnimationFrame(draw);
    if(document.hidden||!hero.offsetParent)return;
    ctx.clearRect(0,0,W,H);
    var t=now/1000;
    for(var j=0;j<dots.length;j++){
      var d=dots[j];
      d.y-=d.s;d.x+=Math.sin(t*d.sw+d.ph)*.35;
      if(d.y<-10)dots[j]=d=spawn(false);
      var tw=.55+.45*Math.sin(t*2.2+d.ph*3);
      ctx.beginPath();
      ctx.fillStyle='rgba('+d.c+','+(d.a*tw).toFixed(3)+')';
      ctx.shadowColor='rgba('+d.c+',.7)';ctx.shadowBlur=5;
      ctx.arc(d.x,d.y,d.r,0,6.283);ctx.fill();
    }
    ctx.shadowBlur=0;
  })(performance.now());
})();
