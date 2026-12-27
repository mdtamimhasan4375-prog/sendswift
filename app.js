"use strict";
/* SendSwift — original fictional remittance brand. Front-end only:
   accounts, transfers, recipients and alerts live in this browser's
   localStorage. Passwords are kept only as salted hashes, never in
   plain text and never sent anywhere. Card details are validated in
   the form and are not stored at all. */

const CORRIDORS=[
 {code:"USD",country:"United States",region:"Americas",rate:119.85,fixed:2.99,pct:0.008,speed:8,limit:10000,methods:["bank","wallet","cash","home"],img:"images/new-york.jpg"},
 {code:"GBP",country:"United Kingdom",region:"Europe",rate:151.40,fixed:1.99,pct:0.007,speed:6,limit:8000,methods:["bank","wallet","cash","home"],img:"images/london.jpg"},
 {code:"EUR",country:"Germany",region:"Europe",rate:128.90,fixed:2.49,pct:0.0075,speed:12,limit:9000,methods:["bank","wallet","cash"],img:"images/paris.jpg"},
 {code:"AED",country:"United Arab Emirates",region:"Middle East",rate:32.64,fixed:9.99,pct:0.006,speed:5,limit:40000,methods:["bank","wallet","cash","home"],img:"images/dubai.jpg"},
 {code:"SAR",country:"Saudi Arabia",region:"Middle East",rate:31.95,fixed:12.99,pct:0.006,speed:9,limit:40000,methods:["bank","wallet","cash","home"],img:"images/airport-sunset.jpg"},
 {code:"QAR",country:"Qatar",region:"Middle East",rate:32.90,fixed:10.99,pct:0.0065,speed:10,limit:35000,methods:["bank","wallet","cash"],img:"images/dubai.jpg"},
 {code:"KWD",country:"Kuwait",region:"Middle East",rate:389.50,fixed:1.49,pct:0.005,speed:15,limit:3000,methods:["bank","wallet","cash","home"],img:"images/euro-notes.jpg"},
 {code:"MYR",country:"Malaysia",region:"Asia-Pacific",rate:25.42,fixed:7.99,pct:0.007,speed:7,limit:20000,methods:["bank","wallet","cash"],img:"images/singapore.jpg"},
 {code:"SGD",country:"Singapore",region:"Asia-Pacific",rate:88.75,fixed:3.49,pct:0.006,speed:5,limit:12000,methods:["bank","wallet","cash","home"],img:"images/singapore.jpg"},
 {code:"AUD",country:"Australia",region:"Asia-Pacific",rate:74.60,fixed:4.99,pct:0.008,speed:18,limit:10000,methods:["bank","wallet","cash"],img:"images/travel-map.jpg"},
 {code:"CAD",country:"Canada",region:"Americas",rate:83.20,fixed:3.99,pct:0.008,speed:14,limit:12000,methods:["bank","wallet","cash","home"],img:"images/new-york.jpg"},
 {code:"JPY",country:"Japan",region:"Asia-Pacific",rate:0.762,fixed:499,pct:0.007,speed:20,limit:1500000,methods:["bank","wallet","cash"],img:"images/travel-map.jpg"}
];
const METHODS={
 bank:{label:"Bank deposit",icon:"🏦",desc:"Straight into any Bangladeshi bank account",feeMul:1,speedNote:"Minutes to a few hours"},
 wallet:{label:"Mobile wallet",icon:"📱",desc:"To a mobile wallet number in Bangladesh",feeMul:0.8,speedNote:"Usually under 10 minutes"},
 cash:{label:"Cash pickup",icon:"💵",desc:"Collect cash at 2,400+ payout points",feeMul:1.2,speedNote:"Ready to collect in minutes"},
 home:{label:"Home delivery",icon:"🏠",desc:"Cash delivered to the doorstep, 64 districts",feeMul:1.8,speedNote:"Same day in major cities"}
};
const PROMOS={SWIFT0:{off:1,label:"First transfer — fee fully waived"},FAMILY50:{off:0.5,label:"Family offer — 50% off the fee"},EID25:{off:0.25,label:"Eid offer — 25% off the fee"}};
const LOCATIONS=[
 {name:"SendSwift Payout — Motijheel",city:"Dhaka",type:"Cash pickup",address:"12 Dilkusha C/A, Motijheel, Dhaka 1000",hours:"Sat–Thu 9:00–21:00, Fri 15:00–21:00",phone:"09612-345601",limit:"৳5,00,000"},
 {name:"SendSwift Payout — Uttara",city:"Dhaka",type:"Cash pickup",address:"House 7, Road 13, Sector 6, Uttara, Dhaka 1230",hours:"Every day 9:00–22:00",phone:"09612-345602",limit:"৳5,00,000"},
 {name:"SendSwift Payout — Mirpur 10",city:"Dhaka",type:"Cash pickup",address:"Shah Ali Plaza, Mirpur 10, Dhaka 1216",hours:"Sat–Thu 9:00–21:00",phone:"09612-345603",limit:"৳3,00,000"},
 {name:"SendSwift Home Delivery Hub — Dhanmondi",city:"Dhaka",type:"Home delivery",address:"House 42, Road 8, Dhanmondi, Dhaka 1205",hours:"Every day 8:00–22:00",phone:"09612-345604",limit:"৳2,00,000"},
 {name:"SendSwift Payout — Agrabad",city:"Chattogram",type:"Cash pickup",address:"Agrabad C/A, Chattogram 4100",hours:"Sat–Thu 9:00–21:00",phone:"09612-345605",limit:"৳5,00,000"},
 {name:"SendSwift Payout — GEC Circle",city:"Chattogram",type:"Cash pickup",address:"GEC Circle, Chattogram 4203",hours:"Every day 9:00–22:00",phone:"09612-345606",limit:"৳3,00,000"},
 {name:"SendSwift Payout — Zindabazar",city:"Sylhet",type:"Cash pickup",address:"Zindabazar, Sylhet 3100",hours:"Sat–Thu 9:00–21:00",phone:"09612-345607",limit:"৳5,00,000"},
 {name:"SendSwift Home Delivery Hub — Sylhet Sadar",city:"Sylhet",type:"Home delivery",address:"Bandar Bazar, Sylhet 3100",hours:"Every day 8:00–21:00",phone:"09612-345608",limit:"৳2,00,000"},
 {name:"SendSwift Payout — Sonadanga",city:"Khulna",type:"Cash pickup",address:"Sonadanga, Khulna 9100",hours:"Sat–Thu 9:00–20:00",phone:"09612-345609",limit:"৳3,00,000"},
 {name:"SendSwift Payout — Shaheb Bazar",city:"Rajshahi",type:"Cash pickup",address:"Shaheb Bazar, Rajshahi 6000",hours:"Sat–Thu 9:00–20:00",phone:"09612-345610",limit:"৳3,00,000"},
 {name:"SendSwift Payout — Station Road",city:"Barishal",type:"Cash pickup",address:"Station Road, Barishal 8200",hours:"Sat–Thu 9:00–20:00",phone:"09612-345611",limit:"৳2,50,000"},
 {name:"SendSwift Payout — Jail Road",city:"Rangpur",type:"Cash pickup",address:"Jail Road, Rangpur 5400",hours:"Sat–Thu 9:00–20:00",phone:"09612-345612",limit:"৳2,50,000"},
 {name:"SendSwift Payout — Kandirpar",city:"Cumilla",type:"Cash pickup",address:"Kandirpar, Cumilla 3500",hours:"Sat–Thu 9:00–21:00",phone:"09612-345613",limit:"৳3,00,000"},
 {name:"SendSwift Home Delivery Hub — Narail Sadar",city:"Narail",type:"Home delivery",address:"Narail Sadar, Narail 7500",hours:"Every day 8:00–20:00",phone:"09612-345614",limit:"৳1,50,000"},
 {name:"SendSwift Payout — Bhairab Bazar",city:"Kishoreganj",type:"Cash pickup",address:"Bhairab Bazar, Kishoreganj 2350",hours:"Sat–Thu 9:00–20:00",phone:"09612-345615",limit:"৳2,00,000"},
 {name:"SendSwift Payout — Cox's Bazar Sadar",city:"Cox's Bazar",type:"Cash pickup",address:"Main Road, Cox's Bazar 4700",hours:"Every day 9:00–21:00",phone:"09612-345616",limit:"৳2,50,000"}
];
const STAGES=[
 {t:"Transfer received",d:"We have your transfer and payment."},
 {t:"Identity verified",d:"Sender and recipient details checked."},
 {t:"Sent to Bangladesh",d:"Funds are on their way to our payout partner."},
 {t:"Out for payout",d:"Being credited or prepared for collection."},
 {t:"Delivered",d:"Your family has the money. Thank you for using SendSwift."}
];

/* ---------- storage helpers ---------- */
const store={
 get(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch(e){return f;}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function hashPw(pw,salt){let h1=0xdeadbeef^salt.length,h2=0x41c6ce57;const s=salt+"::"+pw;
 for(let r=0;r<4000;r++){for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677);}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);}
 return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0");}
const users=()=>store.get("ss_users",[]);
const session=()=>store.get("ss_session",null);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s.email)||null:null;};
const transfers=()=>store.get("ss_transfers",[]);
const saveTransfers=t=>store.set("ss_transfers",t);

/* ---------- formatting ---------- */
const fmtBDT=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const fmtNum=(n,d=2)=>Number(n).toLocaleString("en-IN",{minimumFractionDigits:d,maximumFractionDigits:d});
const corridor=code=>CORRIDORS.find(c=>c.code===code)||CORRIDORS[0];

/* ---------- quote engine ---------- */
function quote(code,amount,method,promoCode){
 const c=corridor(code);amount=Math.max(0,Number(amount)||0);
 let fee=(c.fixed+amount*c.pct)*(METHODS[method]?METHODS[method].feeMul:1);
 if(amount>=3000)fee*=0.75;else if(amount>=1000)fee*=0.85;
 const promo=PROMOS[(promoCode||"").trim().toUpperCase()]||null;
 const feeBefore=fee;if(promo)fee*=(1-promo.off);
 const receive=amount*c.rate;
 const bankRate=c.rate*0.965,bankFee=feeBefore*2.2+c.fixed,bankReceive=amount*bankRate;
 const savings=Math.max(0,receive-bankReceive+(bankFee-fee)*c.rate);
 return{c,amount,fee,feeBefore,total:amount+fee,rate:c.rate,receive,promo,bankReceive,bankFee,savings,speed:c.speed};
}

/* ---------- toast ---------- */
function toast(msg,kind){
 let w=$("#toastWrap");if(!w){w=document.createElement("div");w.id="toastWrap";document.body.appendChild(w);}
 const t=document.createElement("div");t.className="toast"+(kind?" "+kind:"");t.textContent=msg;w.appendChild(t);
 setTimeout(()=>{t.style.opacity="0";setTimeout(()=>t.remove(),300);},4200);
}

/* ---------- header / footer ---------- */
function renderChrome(){
 const page=location.pathname.split("/").pop()||"index.html";
 const user=currentUser();
 const links=[["send.html","Send money"],["rates.html","Rates"],["track.html","Track"],["locations.html","Locations"],["faq.html","Help"],["about.html","About"]];
 const header=$("#siteHeader");
 if(header)header.innerHTML=`
 <div class="topbar"><div class="wrap"><span>🎉 First transfer fee-free with code <b>SWIFT0</b></span><span>USD → BDT today <b>৳119.85</b> · 2,400+ payout points in Bangladesh</span></div></div>
 <header><div class="nav">
  <a class="logo" href="index.html"><i>⚡</i>Send<span>Swift</span></a>
  <nav>${links.map(l=>`<a href="${l[0]}" class="${page===l[0]?"active":""}">${l[1]}</a>`).join("")}</nav>
  <div class="nav-actions">
   <button class="icon-btn" id="themeBtn" title="Switch colour theme" aria-label="Switch colour theme">${document.body.classList.contains("dark")?"☀️":"🌙"}</button>
   ${user?`<a class="btn ghost sm" href="dashboard.html">👤 ${esc(user.name.split(" ")[0])}</a>`:`<a class="btn ghost sm" href="login.html">Log in</a>`}
   <a class="btn sm" href="send.html">Send now</a>
  </div>
 </div></header>`;
 const footer=$("#siteFooter");
 if(footer)footer.innerHTML=`<footer><div class="wrap">
  <div class="footer-grid">
   <div><a class="logo" href="index.html"><i>⚡</i>Send<span>Swift</span></a>
    <p>Send money home to Bangladesh in minutes — honest rates, low fees, and a person to talk to when it matters.</p>
    <p class="small">SendSwift Ltd · Registered in England &amp; Wales No. 11847293<br>Authorised and regulated for money remittance services.</p></div>
   <div><h4>Send</h4><a href="send.html">Send money</a><a href="rates.html">Exchange rates</a><a href="track.html">Track a transfer</a><a href="locations.html">Payout locations</a></div>
   <div><h4>Company</h4><a href="about.html">About us</a><a href="faq.html">Help &amp; FAQ</a><a href="contact.html">Contact</a><a href="help.html">Support centre</a></div>
   <div><h4>Rate alerts &amp; offers</h4><p class="small">One email a week with the best corridors and member offers. No spam, ever.</p>
    <form id="newsForm" class="news-row"><input type="email" id="newsEmail" aria-label="Email address" autocomplete="email"><button class="btn sm" type="submit">Join</button></form>
    <p class="small" style="margin-top:12px">Support: <a href="tel:+442045771234" style="display:inline">+44 20 4577 1234</a><br>hello@sendswift.example</p></div>
  </div>
  <div class="copy"><span>© 2026 SendSwift Ltd. Exchange rates shown include our margin; fees shown before you pay.</span><span><a href="faq.html" style="display:inline">Fees</a> · <a href="about.html" style="display:inline">Security</a> · <a href="contact.html" style="display:inline">Complaints</a></span></div>
 </div></footer>`;
 const tb=$("#themeBtn");
 if(tb)tb.addEventListener("click",()=>{
   const dark=document.body.classList.toggle("dark");
   store.set("ss_theme",dark?"dark":"light");tb.textContent=dark?"☀️":"🌙";
   toast(dark?"Dark theme on. Easy on the eyes for late-night sends.":"Light theme on.");
 });
 const nf=$("#newsForm");
 if(nf)nf.addEventListener("submit",e=>{e.preventDefault();
   const em=$("#newsEmail").value.trim();
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast("Please enter a valid email address for rate alerts.","error");return;}
   const list=store.get("ss_newsletter",[]);if(!list.includes(em))list.push(em);store.set("ss_newsletter",list);
   $("#newsEmail").value="";toast("You're on the list — first rate roundup arrives Friday.");
 });
}
function applyTheme(){if(store.get("ss_theme","light")==="dark")document.body.classList.add("dark");}

/* ---------- calculator widget (hero) ---------- */
function fillCurrencySelect(sel,selected){
 if(!sel)return;
 sel.innerHTML=CORRIDORS.map(c=>`<option value="${c.code}" ${c.code===selected?"selected":""}>${c.code} — ${c.country}</option>`).join("");
}
function initHeroCalc(){
 const cur=$("#calcCurrency");if(!cur)return;
 fillCurrencySelect(cur,"USD");
 const amt=$("#calcAmount"),method=$("#calcMethod"),promo=$("#calcPromo");
 let appliedPromo="";
 const update=()=>{
   const q=quote(cur.value,amt.value,method.value,appliedPromo);
   $("#calcReceive").textContent=fmtBDT(q.receive);
   $("#calcRate").textContent=`1 ${q.c.code} = ৳${fmtNum(q.rate,q.rate<2?3:2)}`;
   $("#calcFee").textContent=q.fee<0.005?"FREE":`${fmtNum(q.fee)} ${q.c.code}`;
   $("#calcTotal").textContent=`${fmtNum(q.total)} ${q.c.code}`;
   $("#calcSpeed").textContent=`about ${q.speed} minutes`;
   $("#calcSave").innerHTML=`💚 Versus a typical bank you'd keep about <b>${fmtBDT(q.savings)}</b> more on this transfer (bank rate ৳${fmtNum(q.rate*0.965,2)}, bank fee ${fmtNum(q.bankFee)} ${q.c.code}).`;
   const from=$("#routeFrom");if(from)from.textContent=`${q.c.country} · ${q.c.code}`;
   store.set("ss_lastQuote",{code:cur.value,amount:amt.value,method:method.value,promo:appliedPromo});
 };
 [cur,amt,method].forEach(el=>el.addEventListener("input",update));
 $("#calcPromoBtn").addEventListener("click",()=>{
   const code=promo.value.trim().toUpperCase();
   if(!code){toast("Enter a promo code first — try SWIFT0 on your first transfer.","warn");return;}
   if(PROMOS[code]){appliedPromo=code;toast(`Promo applied: ${PROMOS[code].label}.`);}
   else{appliedPromo="";toast("That code isn't active right now. SWIFT0, FAMILY50 and EID25 are live.","error");}
   update();
 });
 $("#calcSendBtn").addEventListener("click",()=>{
   store.set("ss_lastQuote",{code:cur.value,amount:amt.value,method:method.value,promo:appliedPromo});
   location.href="send.html";
 });
 const alertBtn=$("#rateAlertBtn");
 if(alertBtn)alertBtn.addEventListener("click",()=>{
   const target=parseFloat($("#alertTarget").value);
   if(!target||target<=0){toast("Enter the rate you'd like us to watch for.","warn");return;}
   const alerts=store.get("ss_alerts",[]);
   alerts.push({id:Date.now(),code:cur.value,target,createdAt:new Date().toISOString(),owner:session()?session().email:"guest"});
   store.set("ss_alerts",alerts);
   toast(`Rate alert set: we'll flag it here when 1 ${cur.value} reaches ৳${fmtNum(target)}.`);
 });
 const saved=store.get("ss_lastQuote",null);
 if(saved&&corridor(saved.code)){cur.value=saved.code;if(saved.amount)amt.value=saved.amount;if(saved.method)method.value=saved.method;if(saved.promo){appliedPromo=saved.promo;promo.value=saved.promo;}}
 update();
}

/* ---------- rates page ---------- */
function initRates(){
 const grid=$("#ratesGrid");if(!grid)return;
 const search=$("#rateSearch"),region=$("#rateRegion"),methodF=$("#rateMethod"),sort=$("#rateSort");
 const favs=()=>store.get("ss_favCorridors",[]);
 const render=()=>{
   let list=CORRIDORS.filter(c=>{
     const q=search.value.trim().toLowerCase();
     return(!q||c.country.toLowerCase().includes(q)||c.code.toLowerCase().includes(q))
       &&(region.value==="all"||c.region===region.value)
       &&(methodF.value==="all"||c.methods.includes(methodF.value));
   });
   const feeOf=c=>quote(c.code,500,"bank","").fee;
   if(sort.value==="rate")list.sort((a,b)=>b.rate-a.rate);
   else if(sort.value==="fee")list.sort((a,b)=>feeOf(a)-feeOf(b));
   else if(sort.value==="speed")list.sort((a,b)=>a.speed-b.speed);
   else if(sort.value==="fav")list.sort((a,b)=>(favs().includes(b.code)?1:0)-(favs().includes(a.code)?1:0));
   $("#ratesCount").textContent=`${list.length} of ${CORRIDORS.length} corridors to Bangladesh`;
   grid.innerHTML=list.length?list.map(c=>{
     const q=quote(c.code,500,"bank","");
     const isFav=favs().includes(c.code);
     return`<article class="card corridor">
      <div class="top"><div style="display:flex;gap:12px;align-items:center"><div class="ccy-badge">${c.code}</div>
       <div><b>${c.country} → Bangladesh</b><br><span class="muted small">${c.region} · limit ${fmtNum(c.limit,0)} ${c.code} / transfer</span></div></div>
       <button class="fav-btn ${isFav?"on":""}" data-fav="${c.code}" title="Save as favourite" aria-label="Save ${c.country} corridor as favourite">${isFav?"★":"☆"}</button></div>
      <div><span class="rate-big">৳${fmtNum(c.rate,c.rate<2?3:2)}</span> <span class="muted">per 1 ${c.code}</span></div>
      <div class="quote-lines">
       <div><span>Fee on 500 ${c.code} (bank deposit)</span><b>${fmtNum(q.fee)} ${c.code}</b></div>
       <div><span>Family receives</span><b>${fmtBDT(q.receive)}</b></div>
       <div><span>Typical speed</span><b>about ${c.speed} min</b></div>
      </div>
      <div>${c.methods.map(m=>`<span class="pill">${METHODS[m].icon} ${METHODS[m].label}</span>`).join(" ")}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
       <button class="btn sm" data-send="${c.code}">Send ${c.code}</button>
       <button class="btn ghost sm" data-alert="${c.code}">🔔 Rate alert</button>
      </div></article>`;
   }).join(""):`<div class="card empty" style="grid-column:1/-1"><h3>No corridors match</h3><p>Try a different country name, region or delivery method.</p></div>`;
   $$("[data-fav]").forEach(b=>b.addEventListener("click",()=>{
     let f=favs();const code=b.dataset.fav;
     if(f.includes(code)){f=f.filter(x=>x!==code);toast(`${code} corridor removed from favourites.`);}
     else{f.push(code);toast(`${code} corridor saved to favourites.`);}
     store.set("ss_favCorridors",f);render();
   }));
   $$("[data-send]").forEach(b=>b.addEventListener("click",()=>{
     store.set("ss_lastQuote",{code:b.dataset.send,amount:500,method:"bank",promo:""});location.href="send.html";
   }));
   $$("[data-alert]").forEach(b=>b.addEventListener("click",()=>{
     const c=corridor(b.dataset.alert);
     const target=prompt(`Alert me when 1 ${c.code} reaches ৳… (today: ৳${fmtNum(c.rate,2)})`,fmtNum(c.rate*1.02,2));
     if(target===null)return;
     const t=parseFloat(String(target).replace(/,/g,""));
     if(!t||t<=0){toast("That target rate doesn't look right.","error");return;}
     const alerts=store.get("ss_alerts",[]);
     alerts.push({id:Date.now(),code:c.code,target:t,createdAt:new Date().toISOString(),owner:session()?session().email:"guest"});
     store.set("ss_alerts",alerts);toast(`Rate alert set for ${c.code} at ৳${fmtNum(t)}. See it in your dashboard.`);
   }));
 };
 [search,region,methodF,sort].forEach(el=>el.addEventListener("input",render));
 render();
}

/* ---------- locations page ---------- */
function initLocations(){
 const grid=$("#locGrid");if(!grid)return;
 const search=$("#locSearch"),city=$("#locCity"),type=$("#locType");
 const cities=[...new Set(LOCATIONS.map(l=>l.city))].sort();
 city.innerHTML=`<option value="all">All cities</option>`+cities.map(c=>`<option>${c}</option>`).join("");
 const favs=()=>store.get("ss_favLocations",[]);
 const render=()=>{
   const q=search.value.trim().toLowerCase();
   const list=LOCATIONS.filter(l=>(!q||(l.name+" "+l.address+" "+l.city).toLowerCase().includes(q))
     &&(city.value==="all"||l.city===city.value)&&(type.value==="all"||l.type===type.value));
   $("#locCount").textContent=`${list.length} payout points shown · 2,400+ across all 64 districts`;
   grid.innerHTML=list.length?list.map(l=>{
     const isFav=favs().includes(l.name);
     return`<article class="card">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:start">
       <span class="pill ${l.type==="Home delivery"?"coral":""}">${l.type==="Home delivery"?"🏠":"💵"} ${l.type}</span>
       <button class="fav-btn ${isFav?"on":""}" data-locfav="${esc(l.name)}" title="Save this location" aria-label="Save ${esc(l.name)}">${isFav?"★":"☆"}</button></div>
      <h3 style="margin-top:10px">${esc(l.name)}</h3>
      <p class="muted" style="margin:4px 0">📍 ${esc(l.address)}</p>
      <p style="margin:4px 0">🕘 ${esc(l.hours)}</p>
      <p style="margin:4px 0">Payout limit <b>${l.limit}</b> · Bring photo ID + reference number</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
       <a class="btn ghost sm" href="tel:${l.phone.replace(/-/g,"")}">📞 ${l.phone}</a>
       <button class="btn sm" data-locsend="${esc(l.city)}">Send for pickup here</button>
      </div></article>`;
   }).join(""):`<div class="card empty" style="grid-column:1/-1"><h3>No payout points match</h3><p>Try another city or clear the search.</p></div>`;
   $$("[data-locfav]").forEach(b=>b.addEventListener("click",()=>{
     let f=favs();const n=b.dataset.locfav;
     if(f.includes(n)){f=f.filter(x=>x!==n);toast("Location removed from your saved list.");}
     else{f.push(n);toast("Location saved — find it again in one tap.");}
     store.set("ss_favLocations",f);render();
   }));
   $$("[data-locsend]").forEach(b=>b.addEventListener("click",()=>{
     store.set("ss_pickupCity",b.dataset.locsend);
     store.set("ss_lastQuote",{code:"USD",amount:300,method:"cash",promo:""});
     location.href="send.html";
   }));
 };
 [search,city,type].forEach(el=>el.addEventListener("input",render));
 render();
}

/* ---------- transfer status engine ---------- */
function stageFor(t){
 if(t.status==="Cancelled")return 0;
 const mins=(Date.now()-new Date(t.createdAt).getTime())/60000;
 let s=1;if(mins>=1)s=2;if(mins>=5)s=3;if(mins>=15)s=4;if(mins>=60)s=5;
 return Math.max(s,t.stage||1);
}
function statusFor(t){
 if(t.status==="Cancelled")return"Cancelled — refund on its way";
 const s=stageFor(t);return s>=5?"Delivered":STAGES[s-1].t;
}
function refreshStages(){
 const list=transfers();let changed=false;
 list.forEach(t=>{const s=stageFor(t);if(s!==(t.stage||1)){t.stage=s;changed=true;}
   if(s>=5&&t.status!=="Cancelled")t.status="Delivered";});
 if(changed)saveTransfers(list);
 return list;
}
function timelineHTML(t){
 const cur=t.status==="Cancelled"?0:stageFor(t);
 return`<ul class="timeline">${STAGES.map((s,i)=>{
   const n=i+1;const cls=n<cur||cur>=5&&n<=5?"done":n===cur?"current":"";
   return`<li class="${cls}"><span class="dot">${n<cur||cur>=5?"✓":n}</span><div><b>${s.t}</b><span>${s.d}</span></div></li>`;
 }).join("")}</ul>`;
}
const maskPhone=p=>p&&p.length>5?p.slice(0,5)+"•••"+p.slice(-2):p||"—";

/* ---------- track page ---------- */
function initTrack(){
 const form=$("#trackForm");if(!form)return;
 const list=refreshStages();
 const mine=list.filter(t=>!session()||t.owner===session().email||t.owner==="guest");
 const hint=$("#trackHint");
 if(mine.length){
   const last=mine[mine.length-1];
   hint.innerHTML=`<div class="notice">Your most recent transfer reference is <b>${esc(last.ref)}</b> (${fmtBDT(last.receive)} to ${esc(last.recipient.name)}). <button class="btn ghost sm" id="trackLast" type="button">Track it</button></div>`;
   $("#trackLast").addEventListener("click",()=>{$("#trackRef").value=last.ref;show(last.ref);});
 }
 const show=ref=>{
   const t=refreshStages().find(x=>x.ref.toUpperCase()===ref.trim().toUpperCase());
   const out=$("#trackResult");
   if(!t){out.innerHTML=`<div class="notice coral"><b>We couldn't find that reference.</b><br>Check the code on your receipt — it looks like SS-2026-123456. If you sent as a guest on another device, track from that device or <a href="contact.html">contact support</a>.</div>`;return;}
   out.innerHTML=`<div class="card">
    <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
     <div><span class="pill">${esc(t.ref)}</span><h3 style="margin:8px 0 2px">${esc(statusFor(t))}</h3>
     <span class="muted">Sent ${new Date(t.createdAt).toLocaleString("en-GB")} · ${esc(METHODS[t.method].label)}</span></div>
     <div style="text-align:right"><span class="muted small">Recipient receives</span><div class="rate-big">${fmtBDT(t.receive)}</div></div>
    </div>
    ${timelineHTML(t)}
    <div class="quote-lines">
     <div><span>Recipient</span><b>${esc(t.recipient.name)} · ${esc(maskPhone(t.recipient.phone))}</b></div>
     <div><span>You sent</span><b>${fmtNum(t.amount)} ${t.currency} + ${fmtNum(t.fee)} fee</b></div>
     <div><span>Exchange rate</span><b>1 ${t.currency} = ৳${fmtNum(t.rate,t.rate<2?3:2)}</b></div>
     <div><span>Delivery to</span><b>${esc(t.recipient.city||"Bangladesh")}</b></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
     <button class="btn ghost sm" id="trackReceipt">🧾 Print receipt</button>
     <a class="btn sm" href="send.html">Send again</a>
    </div></div>`;
   $("#trackReceipt").addEventListener("click",()=>printReceipt(t));
 };
 form.addEventListener("submit",e=>{e.preventDefault();
   const ref=$("#trackRef").value.trim();
   if(!ref){toast("Enter your transfer reference, like SS-2026-123456.","warn");return;}
   show(ref);
 });
 const q=new URLSearchParams(location.search).get("ref");
 if(q){$("#trackRef").value=q;show(q);}
}

/* ---------- receipt ---------- */
function printReceipt(t){
 let pa=$("#printArea");
 if(!pa){pa=document.createElement("div");pa.id="printArea";document.body.appendChild(pa);}
 pa.innerHTML=`<div style="font-family:Georgia,serif;max-width:640px;margin:30px auto;color:#12332b">
  <h1 style="color:#047857">⚡ SendSwift receipt</h1>
  <p>Reference <b>${esc(t.ref)}</b> · ${new Date(t.createdAt).toLocaleString("en-GB")}</p>
  <table style="width:100%;border-collapse:collapse" border="1" cellpadding="9">
   <tr><td>Sender</td><td>${esc(t.sender.name)} (${esc(t.sender.country)})</td></tr>
   <tr><td>Recipient</td><td>${esc(t.recipient.name)} · ${esc(maskPhone(t.recipient.phone))} · ${esc(t.recipient.city||"")}</td></tr>
   <tr><td>Delivery method</td><td>${esc(METHODS[t.method].label)}</td></tr>
   <tr><td>Amount sent</td><td>${fmtNum(t.amount)} ${t.currency}</td></tr>
   <tr><td>Fee</td><td>${fmtNum(t.fee)} ${t.currency}${t.promo?" (promo "+esc(t.promo)+")":""}</td></tr>
   <tr><td>Total paid</td><td>${fmtNum(t.total)} ${t.currency} by ${esc(t.payMethod)}</td></tr>
   <tr><td>Exchange rate</td><td>1 ${t.currency} = ৳${fmtNum(t.rate,t.rate<2?3:2)}</td></tr>
   <tr><td>Recipient receives</td><td><b>${fmtBDT(t.receive)}</b></td></tr>
   <tr><td>Status</td><td>${esc(statusFor(t))}</td></tr>
  </table>
  <p>Keep this reference safe. For cash pickup, the recipient needs photo ID and this reference number.<br>SendSwift Ltd · +44 20 4577 1234 · hello@sendswift.example</p></div>`;
 window.print();
}

/* ---------- send flow ---------- */
function initSend(){
 const root=$("#sendFlow");if(!root)return;
 const cur=$("#sCurrency"),amt=$("#sAmount"),promoIn=$("#sPromo");
 fillCurrencySelect(cur,"USD");
 let method="bank",appliedPromo="",step=1,payMethod="card";
 const saved=store.get("ss_lastQuote",null);
 const repeat=store.get("ss_repeat",null);
 if(repeat){cur.value=repeat.currency;amt.value=repeat.amount;method=repeat.method;
   if(repeat.recipient){$("#rName").value=repeat.recipient.name||"";$("#rPhone").value=repeat.recipient.phone||"";$("#rCity").value=repeat.recipient.city||"";}
   store.set("ss_repeat",null);toast("Repeat transfer loaded — check the details and send in seconds.");
 }else if(saved){if(corridor(saved.code))cur.value=saved.code;if(saved.amount)amt.value=saved.amount;if(saved.method)method=saved.method;if(saved.promo){appliedPromo=saved.promo;promoIn.value=saved.promo;}}
 const pickupCity=store.get("ss_pickupCity",null);
 if(pickupCity&&method==="cash"){$("#rCity").value=pickupCity;store.set("ss_pickupCity",null);}
 const user=currentUser();
 if(user){$("#senderName").value=user.name;$("#senderEmail").value=user.email;}
 const q=()=>quote(cur.value,amt.value,method,appliedPromo);
 const renderMethods=()=>{
   const c=corridor(cur.value);
   if(!c.methods.includes(method))method=c.methods[0];
   $("#methodGrid").innerHTML=Object.keys(METHODS).map(m=>{
     const ok=c.methods.includes(m);
     return`<button type="button" class="method-opt ${method===m?"sel":""}" data-method="${m}" ${ok?"":"disabled style='opacity:.45'"}>
      <b>${METHODS[m].icon} ${METHODS[m].label}</b><span>${ok?METHODS[m].desc+" · "+METHODS[m].speedNote:"Not available from "+c.country+" yet"}</span></button>`;
   }).join("");
   $$("[data-method]").forEach(b=>b.addEventListener("click",()=>{method=b.dataset.method;renderMethods();update();}));
 };
 const update=()=>{
   const v=q();
   $("#sReceive").textContent=fmtBDT(v.receive);
   $("#sRate").textContent=`1 ${v.c.code} = ৳${fmtNum(v.rate,v.rate<2?3:2)}`;
   $("#sFee").textContent=v.fee<0.005?"FREE":`${fmtNum(v.fee)} ${v.c.code}`;
   $("#sTotal").textContent=`${fmtNum(v.total)} ${v.c.code}`;
   $("#sSpeed").textContent=`about ${v.speed} minutes · ${METHODS[method].speedNote.toLowerCase()}`;
   $("#sSave").innerHTML=`💚 About <b>${fmtBDT(v.savings)}</b> more reaches your family than with a typical bank on this amount.`;
   $("#sLimit").textContent=`Send up to ${fmtNum(v.c.limit,0)} ${v.c.code} per transfer from ${v.c.country}. Larger amounts: split into two transfers or talk to us.`;
   store.set("ss_lastQuote",{code:cur.value,amount:amt.value,method,promo:appliedPromo});
 };
 [cur,amt].forEach(el=>el.addEventListener("input",()=>{renderMethods();update();}));
 $("#sPromoBtn").addEventListener("click",()=>{
   const code=promoIn.value.trim().toUpperCase();
   if(PROMOS[code]){appliedPromo=code;toast(`Promo applied: ${PROMOS[code].label}.`);}
   else{appliedPromo="";toast("That code isn't active. Try SWIFT0, FAMILY50 or EID25.","error");}
   update();
 });
 const showStep=n=>{
   step=n;
   $$(".step-panel").forEach(p=>p.classList.toggle("show",Number(p.dataset.step)===n));
   $$(".step-chip").forEach((c,i)=>{c.className="step-chip"+(i+1<n?" done":i+1===n?" active":"");});
   window.scrollTo({top:0,behavior:"smooth"});
 };
 const err=(id,msg)=>{const e=$(id);if(e){e.textContent=msg;e.classList.toggle("show",!!msg);}return!msg;};
 const bdPhone=v=>/^01[3-9]\d{8}$/.test(v.replace(/[\s-]/g,""));
 const renderRecipientFields=()=>{
   $("#fieldBank").style.display=method==="bank"?"":"none";
   $("#fieldWallet").style.display=method==="wallet"?"":"none";
   $("#fieldPickup").style.display=method==="cash"?"":"none";
   $("#fieldHome").style.display=method==="home"?"":"none";
 };
 $$("[data-next]").forEach(b=>b.addEventListener("click",()=>{
   if(step===1){
     const v=q();
     if(!v.amount||v.amount<5)return err("#sAmountErr","Minimum send is 5 "+v.c.code+".");
     if(v.amount>v.c.limit)return err("#sAmountErr",`Limit from ${v.c.country} is ${fmtNum(v.c.limit,0)} ${v.c.code} per transfer.`);
     err("#sAmountErr","");renderRecipientFields();showStep(2);
   }else if(step===2){
     let ok=true;
     ok=err("#rNameErr",$("#rName").value.trim().length>=3?"":"Enter the recipient's full name, exactly as on their ID.")&&ok;
     ok=err("#rPhoneErr",bdPhone($("#rPhone").value)?"":"Enter a Bangladeshi mobile number like 01712345678.")&&ok;
     if(method==="bank")ok=err("#rBankErr",$("#rBankName").value&&$("#rAccount").value.trim().length>=8?"":"Choose the bank and enter the account number (8+ digits).")&&ok;
     if(method==="wallet")ok=err("#rWalletErr",bdPhone($("#rWallet").value)?"":"Enter the wallet number — a Bangladeshi mobile like 01812345678.")&&ok;
     if(method==="cash")ok=err("#rPickupErr",$("#rCity").value?"":"Choose the pickup city.")&&ok;
     if(method==="home")ok=err("#rHomeErr",$("#rAddress").value.trim().length>=10?"":"Enter the full home address including area and district.")&&ok;
     if(ok)showStep(3);
   }else if(step===3){
     let ok=true;
     ok=err("#senderNameErr",$("#senderName").value.trim().length>=3?"":"Enter your full name.")&&ok;
     ok=err("#senderEmailErr",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#senderEmail").value.trim())?"":"Enter a valid email for the receipt.")&&ok;
     ok=err("#senderCountryErr",$("#senderCountry").value?"":"Choose the country you are sending from.")&&ok;
     ok=err("#purposeErr",$("#purpose").value?"":"Choose the purpose of this transfer.")&&ok;
     if(ok){renderReview();showStep(4);}
   }
 }));
 $$("[data-back]").forEach(b=>b.addEventListener("click",()=>showStep(Math.max(1,step-1))));
 $$("[data-pay]").forEach(b=>b.addEventListener("click",()=>{
   payMethod=b.dataset.pay;
   $$("[data-pay]").forEach(x=>x.classList.toggle("sel",x===b));
   $("#cardFields").style.display=payMethod==="card"?"":"none";
   $("#bankFields").style.display=payMethod==="bank"?"":"none";
 }));
 const renderReview=()=>{
   const v=q();
   $("#reviewBox").innerHTML=`
    <div><span>From</span><b>${esc($("#senderName").value)} · ${esc($("#senderCountry").value)}</b></div>
    <div><span>To</span><b>${esc($("#rName").value)} · ${esc(maskPhone($("#rPhone").value.replace(/[\s-]/g,"")))}</b></div>
    <div><span>Delivery</span><b>${METHODS[method].icon} ${METHODS[method].label}${method==="bank"?" · "+esc($("#rBankName").value):""}${method==="cash"?" · "+esc($("#rCity").value):""}</b></div>
    <div><span>Purpose</span><b>${esc($("#purpose").value)}</b></div>
    <div><span>You send</span><b>${fmtNum(v.amount)} ${v.c.code}</b></div>
    <div><span>Fee${appliedPromo?" ("+esc(appliedPromo)+")":""}</span><b>${v.fee<0.005?"FREE":fmtNum(v.fee)+" "+v.c.code}</b></div>
    <div><span>Rate</span><b>1 ${v.c.code} = ৳${fmtNum(v.rate,v.rate<2?3:2)}</b></div>
    <div><span>Total to pay</span><b>${fmtNum(v.total)} ${v.c.code}</b></div>
    <div><span>Family receives</span><b>${fmtBDT(v.receive)}</b></div>`;
 };
 $("#payBtn").addEventListener("click",()=>{
   if(payMethod==="card"){
     const num=$("#cardNum").value.replace(/\s/g,"");
     if(!/^\d{15,16}$/.test(num))return err("#cardErr","Enter the 16-digit card number.");
     const exp=$("#cardExp").value.trim();
     const m=exp.match(/^(\d{2})\/(\d{2})$/);
     if(!m||Number(m[1])<1||Number(m[1])>12||new Date(2000+Number(m[2]),Number(m[1]))<new Date())
       return err("#cardErr","Enter a valid expiry date like 09/28.");
     if(!/^\d{3,4}$/.test($("#cardCvc").value.trim()))return err("#cardErr","Enter the 3-digit security code.");
     err("#cardErr","");
   }else{
     if(!$("#bankAgree").checked)return err("#bankErr","Tick the box once you have sent the bank transfer with the reference shown.");
     err("#bankErr","");
   }
   const v=q();
   const ref="SS-2026-"+Math.floor(100000+Math.random()*900000);
   const t={ref,createdAt:new Date().toISOString(),currency:v.c.code,amount:v.amount,fee:v.fee,total:v.total,
     rate:v.rate,receive:v.receive,method,promo:appliedPromo||"",payMethod:payMethod==="card"?"Card":"Bank transfer",
     purpose:$("#purpose").value,status:"Processing",stage:1,owner:session()?session().email:"guest",
     sender:{name:$("#senderName").value.trim(),email:$("#senderEmail").value.trim(),country:$("#senderCountry").value},
     recipient:{name:$("#rName").value.trim(),phone:$("#rPhone").value.replace(/[\s-]/g,""),
       city:$("#rCity").value||"",bank:method==="bank"?$("#rBankName").value:"",
       accountTail:method==="bank"?$("#rAccount").value.trim().slice(-4):"",
       wallet:method==="wallet"?maskPhone($("#rWallet").value.replace(/[\s-]/g,"")):"",
       address:method==="home"?$("#rAddress").value.trim():""}};
   const list=transfers();list.push(t);saveTransfers(list);
   if($("#saveRecipient").checked){
     const recips=store.get("ss_recipients",[]);
     if(!recips.some(r=>r.phone===t.recipient.phone&&r.name===t.recipient.name)){
       recips.push({id:Date.now(),name:t.recipient.name,phone:t.recipient.phone,city:t.recipient.city,method,owner:t.owner});
       store.set("ss_recipients",recips);
     }
   }
   $("#successBox").innerHTML=`
    <div style="font-size:52px">🎉</div>
    <h2>Money on its way to ${esc(t.recipient.name.split(" ")[0])}!</h2>
    <p class="lead" style="margin:0 auto">Reference <b>${ref}</b> · ${fmtBDT(t.receive)} by ${esc(METHODS[method].label.toLowerCase())}, typically in about ${v.speed} minutes. A receipt is on its way to ${esc(t.sender.email)}.</p>
    ${timelineHTML(t)}
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
     <a class="btn" href="track.html?ref=${ref}">Track this transfer</a>
     <button class="btn ghost" id="successReceipt" type="button">🧾 Print receipt</button>
     <a class="btn teal" href="dashboard.html">Go to dashboard</a>
    </div>`;
   $("#successReceipt").addEventListener("click",()=>printReceipt(t));
   showStep(5);
   toast(`Transfer ${ref} confirmed. SwiftPoints earned: ${Math.max(10,Math.round(v.amount/10))}.`);
 });
 renderMethods();update();renderRecipientFields();
}

/* ---------- auth ---------- */
function initAuth(){
 const loginForm=$("#loginForm"),signupForm=$("#signupForm"),forgotForm=$("#forgotForm");
 if(signupForm)signupForm.addEventListener("submit",e=>{e.preventDefault();
   const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),
     pw=$("#suPw").value,pw2=$("#suPw2").value,country=$("#suCountry").value;
   const fail=m=>{$("#authErr").textContent=m;$("#authErr").classList.add("show");};
   if(name.length<3)return fail("Enter your full name.");
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail("Enter a valid email address.");
   if(!country)return fail("Choose the country you send from.");
   if(pw.length<8)return fail("Password needs at least 8 characters.");
   if(pw!==pw2)return fail("Passwords don't match — check and try again.");
   if(!$("#suAgree").checked)return fail("Please accept the terms to open your account.");
   const list=users();
   if(list.some(u=>u.email===email))return fail("An account with this email already exists — log in instead.");
   const salt=Math.random().toString(36).slice(2,12);
   list.push({name,email,country,salt,pwHash:hashPw(pw,salt),createdAt:new Date().toISOString(),points:100});
   store.set("ss_users",list);store.set("ss_session",{email});
   toast(`Welcome to SendSwift, ${name.split(" ")[0]}! 100 SwiftPoints added to start you off.`);
   setTimeout(()=>location.href="dashboard.html",700);
 });
 if(loginForm)loginForm.addEventListener("submit",e=>{e.preventDefault();
   const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
   const u=users().find(x=>x.email===email);
   if(!u||u.pwHash!==hashPw(pw,u.salt)){
     $("#authErr").textContent="Email or password doesn't match our records. Check both and try again, or reset your password below.";
     $("#authErr").classList.add("show");return;
   }
   store.set("ss_session",{email});
   toast(`Welcome back, ${u.name.split(" ")[0]}!`);
   const next=new URLSearchParams(location.search).get("next");
   setTimeout(()=>location.href=next&&/^[a-z]+\.html$/.test(next)?next:"dashboard.html",700);
 });
 if(forgotForm){
   let resetEmail="";
   forgotForm.addEventListener("submit",e=>{e.preventDefault();
     const email=$("#fpEmail").value.trim().toLowerCase();
     const u=users().find(x=>x.email===email);
     if(!u){$("#authErr").textContent="No SendSwift account uses that email. Check the spelling or create an account.";$("#authErr").classList.add("show");return;}
     $("#authErr").classList.remove("show");
     const code=String(Math.floor(100000+Math.random()*900000));
     const salt=Math.random().toString(36).slice(2,12);
     store.set("ss_reset",{email,salt,codeHash:hashPw(code,salt),expires:Date.now()+15*60000});
     resetEmail=email;
     $("#resetNotice").innerHTML=`<div class="notice">📩 <b>Your reset code is ${code}</b><br><span class="muted">Sent to ${esc(email)} · valid for 15 minutes. Enter it below with your new password.</span></div>`;
     $("#resetStep2").style.display="";
     toast("Reset code sent — check the notice on this page.");
   });
   $("#resetForm").addEventListener("submit",e=>{e.preventDefault();
     const r=store.get("ss_reset",null);
     const code=$("#fpCode").value.trim(),pw=$("#fpPw").value,pw2=$("#fpPw2").value;
     const fail=m=>{$("#authErr").textContent=m;$("#authErr").classList.add("show");};
     if(!r||r.email!==resetEmail||Date.now()>r.expires)return fail("That reset code has expired — request a fresh one above.");
     if(hashPw(code,r.salt)!==r.codeHash)return fail("That code doesn't match. Check the 6 digits and try again.");
     if(pw.length<8)return fail("New password needs at least 8 characters.");
     if(pw!==pw2)return fail("Passwords don't match.");
     const list=users();const u=list.find(x=>x.email===resetEmail);
     u.salt=Math.random().toString(36).slice(2,12);u.pwHash=hashPw(pw,u.salt);
     store.set("ss_users",list);store.set("ss_reset",null);
     toast("Password updated. Log in with your new password.");
     setTimeout(()=>location.href="login.html",900);
   });
 }
}

/* ---------- dashboard ---------- */
function pointsFor(user,list){
 const earned=list.filter(t=>t.status!=="Cancelled")
   .reduce((s,t)=>s+Math.max(10,Math.round(t.amount/corridor(t.currency).rate*119.85/10)),0);
 return (user?user.points||100:0)+earned;
}
function tierFor(p){
 if(p>=4000)return{name:"Platinum",next:null,floor:4000};
 if(p>=1500)return{name:"Gold",next:4000,floor:1500};
 if(p>=500)return{name:"Silver",next:1500,floor:500};
 return{name:"Bronze",next:500,floor:0};
}
function initDashboard(){
 const root=$("#dashboardRoot");if(!root)return;
 const user=currentUser();
 if(!user){location.href="login.html?next=dashboard.html";return;}
 $("#dashName").textContent=user.name.split(" ")[0];
 $("#logoutBtn").addEventListener("click",()=>{
   store.set("ss_session",null);toast("Logged out. Your transfers stay saved on this device.");
   setTimeout(()=>location.href="index.html",600);
 });
 $$(".tab").forEach(tab=>tab.addEventListener("click",()=>{
   $$(".tab").forEach(t=>t.classList.toggle("active",t===tab));
   $$(".tab-panel").forEach(p=>p.classList.toggle("show",p.id==="panel-"+tab.dataset.tab));
 }));
 const myTransfers=()=>refreshStages().filter(t=>t.owner===user.email||t.owner==="guest");
 const renderOverview=()=>{
   const list=myTransfers();
   const sentBDT=list.filter(t=>t.status!=="Cancelled").reduce((s,t)=>s+t.receive,0);
   const pts=pointsFor(user,list),tier=tierFor(pts);
   $("#kpiTransfers").textContent=list.length;
   $("#kpiSent").textContent=fmtBDT(sentBDT);
   $("#kpiPoints").textContent=pts.toLocaleString("en-IN");
   $("#kpiTier").textContent=tier.name;
   $("#tierBox").innerHTML=tier.next
     ?`<b>${tier.name} member</b> · ${pts.toLocaleString("en-IN")} SwiftPoints<div class="progress" style="margin:10px 0"><i style="width:${Math.min(100,Math.round((pts-tier.floor)/(tier.next-tier.floor)*100))}%"></i></div><span class="muted">${(tier.next-pts).toLocaleString("en-IN")} points to the next tier — every transfer earns points, and Gold members get fee-free Fridays.</span>`
     :`<b>Platinum member</b> · ${pts.toLocaleString("en-IN")} SwiftPoints<div class="progress" style="margin:10px 0"><i style="width:100%"></i></div><span class="muted">Top tier: priority support and our best rates, always.</span>`;
   const alerts=store.get("ss_alerts",[]).filter(a=>a.owner===user.email||a.owner==="guest");
   $("#alertsList").innerHTML=alerts.length?alerts.map(a=>{
     const c=corridor(a.code);const hit=c.rate>=a.target;
     return`<div class="quote-lines"><div><span>🔔 1 ${a.code} → ৳${fmtNum(a.target)} <span class="muted">(today ৳${fmtNum(c.rate,2)})</span></span>
      <span>${hit?'<span class="pill">Target reached 🎉</span>':""} <button class="btn ghost sm" data-delalert="${a.id}">Remove</button></span></div></div>`;
   }).join(""):`<p class="muted">No rate alerts yet. Set one on the <a href="rates.html">rates page</a> and we'll watch the corridor for you.</p>`;
   $$("[data-delalert]").forEach(b=>b.addEventListener("click",()=>{
     store.set("ss_alerts",store.get("ss_alerts",[]).filter(a=>String(a.id)!==b.dataset.delalert));
     toast("Rate alert removed.");renderOverview();
   }));
 };
 const renderTransfers=()=>{
   const list=myTransfers().slice().reverse();
   $("#transfersList").innerHTML=list.length?`<div class="table-wrap"><table class="table">
    <thead><tr><th>Reference</th><th>To</th><th>Sent</th><th>Receives</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${list.map(t=>`<tr>
     <td><a href="track.html?ref=${esc(t.ref)}">${esc(t.ref)}</a><br><span class="muted small">${new Date(t.createdAt).toLocaleDateString("en-GB")}</span></td>
     <td>${esc(t.recipient.name)}<br><span class="muted small">${esc(METHODS[t.method].label)}</span></td>
     <td>${fmtNum(t.amount)} ${t.currency}</td><td><b>${fmtBDT(t.receive)}</b></td>
     <td><span class="pill ${t.status==="Cancelled"?"coral":""}">${esc(statusFor(t))}</span></td>
     <td><div style="display:flex;gap:6px;flex-wrap:wrap">
       <button class="btn ghost sm" data-repeat="${esc(t.ref)}">Repeat</button>
       <button class="btn ghost sm" data-receipt="${esc(t.ref)}">Receipt</button>
       ${t.status!=="Cancelled"&&stageFor(t)<4?`<button class="btn ghost sm" data-cancel="${esc(t.ref)}">Cancel</button>`:""}
     </div></td></tr>`).join("")}</tbody></table></div>`
    :`<div class="empty"><h3>No transfers yet</h3><p>Your first transfer is fee-free with code <b>SWIFT0</b>.</p><a class="btn" href="send.html">Send money home</a></div>`;
   $$("[data-repeat]").forEach(b=>b.addEventListener("click",()=>{
     const t=myTransfers().find(x=>x.ref===b.dataset.repeat);
     store.set("ss_repeat",t);location.href="send.html";
   }));
   $$("[data-receipt]").forEach(b=>b.addEventListener("click",()=>{
     printReceipt(myTransfers().find(x=>x.ref===b.dataset.receipt));
   }));
   $$("[data-cancel]").forEach(b=>b.addEventListener("click",()=>{
     const all=transfers();const t=all.find(x=>x.ref===b.dataset.cancel);
     if(!t)return;
     if(!confirm(`Cancel transfer ${t.ref}? The full ${fmtNum(t.total)} ${t.currency} goes back to your ${t.payMethod.toLowerCase()} within 3–5 working days.`))return;
     t.status="Cancelled";saveTransfers(all);
     toast(`Transfer ${t.ref} cancelled. Refund of ${fmtNum(t.total)} ${t.currency} is on its way — 3–5 working days.`);
     renderTransfers();renderOverview();
   }));
 };
 const renderRecipients=()=>{
   const list=store.get("ss_recipients",[]).filter(r=>r.owner===user.email||r.owner==="guest");
   $("#recipientsList").innerHTML=list.length?`<div class="grid g3">${list.map(r=>`
     <div class="card"><div class="icon">👤</div><h3>${esc(r.name)}</h3>
      <p class="muted" style="margin:2px 0">${esc(maskPhone(r.phone))}${r.city?" · "+esc(r.city):""}<br>${esc(METHODS[r.method]?METHODS[r.method].label:"Bank deposit")}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
       <button class="btn sm" data-sendto="${r.id}">Send money</button>
       <button class="btn ghost sm" data-editrecip="${r.id}">Edit</button>
       <button class="btn ghost sm" data-delrecip="${r.id}">Delete</button>
      </div></div>`).join("")}</div>`
    :`<div class="empty"><h3>Address book is empty</h3><p>Add family members once, then send to them in two taps.</p></div>`;
   $$("[data-delrecip]").forEach(b=>b.addEventListener("click",()=>{
     store.set("ss_recipients",store.get("ss_recipients",[]).filter(r=>String(r.id)!==b.dataset.delrecip));
     toast("Recipient removed from your address book.");renderRecipients();
   }));
   $$("[data-editrecip]").forEach(b=>b.addEventListener("click",()=>{
     const r=store.get("ss_recipients",[]).find(x=>String(x.id)===b.dataset.editrecip);
     if(!r)return;
     $("#recipId").value=r.id;$("#recipName").value=r.name;$("#recipPhone").value=r.phone;
     $("#recipCity").value=r.city||"";$("#recipMethod").value=r.method||"bank";
     $("#recipFormTitle").textContent="Edit recipient";
     $("#recipForm").scrollIntoView({behavior:"smooth"});
   }));
   $$("[data-sendto]").forEach(b=>b.addEventListener("click",()=>{
     const r=store.get("ss_recipients",[]).find(x=>String(x.id)===b.dataset.sendto);
     store.set("ss_repeat",{currency:"USD",amount:300,method:r.method||"bank",recipient:r});
     location.href="send.html";
   }));
 };
 $("#recipForm").addEventListener("submit",e=>{e.preventDefault();
   const name=$("#recipName").value.trim(),phone=$("#recipPhone").value.replace(/[\s-]/g,"");
   if(name.length<3){toast("Enter the recipient's full name.","error");return;}
   if(!/^01[3-9]\d{8}$/.test(phone)){toast("Enter a Bangladeshi mobile number like 01712345678.","error");return;}
   const list=store.get("ss_recipients",[]);const id=$("#recipId").value;
   if(id){const r=list.find(x=>String(x.id)===id);
     if(r)Object.assign(r,{name,phone,city:$("#recipCity").value,method:$("#recipMethod").value});
     toast(`${name} updated in your address book.`);
   }else{
     list.push({id:Date.now(),name,phone,city:$("#recipCity").value,method:$("#recipMethod").value,owner:user.email});
     toast(`${name} saved to your address book.`);
   }
   store.set("ss_recipients",list);
   e.target.reset();$("#recipId").value="";$("#recipFormTitle").textContent="Add a recipient";
   renderRecipients();
 });
 renderOverview();renderTransfers();renderRecipients();
}

/* ---------- faq / contact / misc ---------- */
function initFaq(){$$(".faq-q").forEach(q=>q.addEventListener("click",()=>{
  const item=q.parentElement;const was=item.classList.contains("open");
  $$(".faq-item").forEach(i=>i.classList.remove("open"));
  if(!was)item.classList.add("open");
}));}
function initContact(){
 const f=$("#contactForm");if(!f)return;
 f.addEventListener("submit",e=>{e.preventDefault();
   const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),
     topic=$("#ctTopic").value,msg=$("#ctMsg").value.trim();
   if(name.length<3)return toast("Tell us your name so we can reply properly.","error");
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast("Enter a valid email address.","error");
   if(!topic)return toast("Choose a topic so the right team picks this up.","error");
   if(msg.length<15)return toast("Give us a little more detail (15+ characters) — include your reference if it's about a transfer.","error");
   const list=store.get("ss_messages",[]);
   list.push({name,email,topic,msg,at:new Date().toISOString()});store.set("ss_messages",list);
   f.reset();
   $("#contactDone").innerHTML=`<div class="notice">✅ <b>Message received, ${esc(name.split(" ")[0])}.</b> Our ${esc(topic.toLowerCase())} team replies within one working day — usually much faster. Ticket <b>SS-HELP-${Math.floor(1000+Math.random()*9000)}</b>.</div>`;
   toast("Message sent. We'll be in touch within one working day.");
 });
}
function initAppPromo(){
 $$("[data-app]").forEach(b=>b.addEventListener("click",()=>{
   toast(`📱 The SendSwift app link is on its way — check your email, or keep sending right here in the browser.`);
 }));
}
function checkRateAlerts(){
 const alerts=store.get("ss_alerts",[]);
 alerts.forEach(a=>{const c=corridor(a.code);
   if(c&&c.rate>=a.target&&!a.notified){a.notified=true;
     setTimeout(()=>toast(`🔔 Rate alert hit: 1 ${a.code} is now ৳${fmtNum(c.rate,2)} — at or above your ৳${fmtNum(a.target)} target.`),900);}
 });
 store.set("ss_alerts",alerts);
}

document.addEventListener("DOMContentLoaded",()=>{
 applyTheme();renderChrome();
 initHeroCalc();initRates();initLocations();initTrack();initSend();
 initAuth();initDashboard();initFaq();initContact();initAppPromo();
 checkRateAlerts();
});
