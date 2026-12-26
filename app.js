const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>'৳'+Number(n).toLocaleString('en-IN');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('cc_'+k))??d}catch{return d}},set(k,v){localStorage.setItem('cc_'+k,JSON.stringify(v))}};
async function hash(pw,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+pw));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3400)}
function user(){return store.get('session',null)}
function requireLogin(next){if(!user()){toast('Please log in first — it takes a minute.');location.href='login.html?next='+encodeURIComponent(next||location.pathname.split('/').pop());return false}return true}

const PLANS=[
{id:1,name:'HealthGuard Family Plus',insurer:'ShieldCare Assurance',cat:'Health',premium:1450,cover:500000,deductible:5000,rating:4.8,reviews:2841,claim:96,wait:'30 days',img:'images/health.jpg',tag:'Most popular',features:['Cashless treatment at 420+ hospitals','OPD cover ৳30,000 / year','Maternity cover after 10 months','Free annual health check for 2 adults']},
{id:2,name:'MediShield Individual',insurer:'NovaAssure',cat:'Health',premium:890,cover:300000,deductible:3000,rating:4.6,reviews:1732,claim:94,wait:'30 days',img:'images/emergency.jpg',tag:'Best value',features:['Cashless treatment at 310+ hospitals','Emergency ambulance ৳5,000','Day-care procedures covered','Telemedicine included']},
{id:3,name:'SeniorCare 60+',insurer:'TrustLife Insurance',cat:'Health',premium:2380,cover:400000,deductible:8000,rating:4.7,reviews:964,claim:95,wait:'60 days',img:'images/family-home.jpg',tag:'For parents',features:['Entry up to age 70, lifelong renewal','Pre-existing conditions after 2 years','Home nursing 14 days / year','Medicine discount 15%']},
{id:4,name:'Corporate Health Pool',insurer:'PrimeCover BD',cat:'Health',premium:1150,cover:350000,deductible:0,rating:4.5,reviews:612,claim:93,wait:'None',img:'images/team.jpg',tag:'For teams',features:['Minimum 10 employees','Spouse & children add-on','No waiting period','Dedicated claims manager']},
{id:5,name:'LifeSecure Term 20',insurer:'TrustLife Insurance',cat:'Life',premium:1250,cover:5000000,deductible:0,rating:4.9,reviews:3420,claim:98,wait:'None',img:'images/hero-family.jpg',tag:'Most popular',features:['৳50 lakh cover for 20 years','Accidental death double benefit','Terminal illness advance payout','Premium waiver on disability']},
{id:6,name:'FamilyShield Endowment',insurer:'ShieldCare Assurance',cat:'Life',premium:3200,cover:2000000,deductible:0,rating:4.6,reviews:1288,claim:97,wait:'None',img:'images/baby.jpg',tag:'Savings + cover',features:['Maturity benefit with bonus','Child education milestones','Loan facility after 3 years','Guaranteed additions yearly']},
{id:7,name:'YoungTerm Starter',insurer:'NovaAssure',cat:'Life',premium:620,cover:2500000,deductible:0,rating:4.7,reviews:2104,claim:96,wait:'None',img:'images/planning.jpg',tag:'Under 35',features:['Lowest premium for ages 21–35','Increase cover at life events','Quit-smoking premium rebate','Instant online issuance']},
{id:8,name:'RetireWell Pension Plan',insurer:'PrimeCover BD',cat:'Life',premium:4500,cover:3000000,deductible:0,rating:4.5,reviews:743,claim:97,wait:'None',img:'images/report.jpg',tag:'Retirement',features:['Monthly pension from age 60','Guaranteed 10-year payout','Spouse continuation option','Inflation-linked increments']},
{id:9,name:'MotorComprehensive Pro',insurer:'ShieldCare Assurance',cat:'Motor',premium:1850,cover:1800000,deductible:5000,rating:4.7,reviews:1985,claim:95,wait:'None',img:'images/motor.jpg',tag:'Most popular',features:['Own damage + third party','Cashless garage network 180+','24/7 roadside assistance','No-claim bonus up to 40%']},
{id:10,name:'BikeGuard Rider',insurer:'NovaAssure',cat:'Motor',premium:420,cover:250000,deductible:2000,rating:4.5,reviews:1460,claim:93,wait:'None',img:'images/motor.jpg',tag:'Motorcycle',features:['Theft cover included','Rider personal accident ৳2 lakh','Helmet & gear cover ৳10,000','Instant policy on mobile']},
{id:11,name:'FleetCare Commercial',insurer:'PrimeCover BD',cat:'Motor',premium:3900,cover:3500000,deductible:10000,rating:4.6,reviews:388,claim:94,wait:'None',img:'images/business.jpg',tag:'For fleets',features:['5+ vehicles, one dashboard','Driver accident cover','Goods-in-transit add-on','Monthly premium option']},
{id:12,name:'ThirdParty Essential',insurer:'TrustLife Insurance',cat:'Motor',premium:690,cover:500000,deductible:0,rating:4.3,reviews:2210,claim:92,wait:'None',img:'images/motor.jpg',tag:'Budget',features:['Legal third-party cover','Passenger liability included','Same-day certificate','Renewal reminders']},
{id:13,name:'HomeGuard Complete',insurer:'ShieldCare Assurance',cat:'Home',premium:980,cover:4000000,deductible:10000,rating:4.8,reviews:1105,claim:96,wait:'7 days',img:'images/home.jpg',tag:'Most popular',features:['Fire, flood & earthquake','Contents cover ৳8 lakh','Burglary protection','Temporary accommodation 30 days']},
{id:14,name:'Renters Shield',insurer:'NovaAssure',cat:'Home',premium:450,cover:800000,deductible:3000,rating:4.5,reviews:892,claim:94,wait:'7 days',img:'images/family-home.jpg',tag:'For renters',features:['Contents & electronics cover','Liability to landlord','Accidental damage included','Move-home portability']},
{id:15,name:'Apartment Owners Plus',insurer:'PrimeCover BD',cat:'Home',premium:1350,cover:6000000,deductible:15000,rating:4.6,reviews:654,claim:95,wait:'7 days',img:'images/home.jpg',tag:'Flat owners',features:['Structure + interior cover','Common-area liability share','Water damage & pipe burst','Home assistance hotline']},
{id:16,name:'Shop & Stock Protect',insurer:'TrustLife Insurance',cat:'Business',premium:2100,cover:5000000,deductible:10000,rating:4.7,reviews:527,claim:95,wait:'7 days',img:'images/desk.jpg',tag:'Retail',features:['Stock, furniture & cash cover','Business interruption 3 months','Employee fidelity cover','Signage & glass cover']},
{id:17,name:'SME Business Bundle',insurer:'PrimeCover BD',cat:'Business',premium:3400,cover:10000000,deductible:20000,rating:4.8,reviews:431,claim:96,wait:'7 days',img:'images/business.jpg',tag:'Most popular',features:['Property + liability + staff health','Cyber incident cover ৳5 lakh','Professional indemnity add-on','Single renewal date']},
{id:18,name:'Professional Indemnity',insurer:'NovaAssure',cat:'Business',premium:1650,cover:3000000,deductible:15000,rating:4.6,reviews:298,claim:94,wait:'None',img:'images/advisor.jpg',tag:'Consultants',features:['Legal defence costs covered','Retroactive cover option','For doctors, engineers, IT & lawyers','Worldwide jurisdiction add-on']},
{id:19,name:'TravelSafe Worldwide',insurer:'ShieldCare Assurance',cat:'Travel',premium:1150,cover:5000000,deductible:5000,rating:4.7,reviews:1760,claim:95,wait:'None',img:'images/charts.jpg',tag:'Most popular',features:['Medical cover up to ৳50 lakh','Trip cancellation ৳1.5 lakh','Lost baggage ৳80,000','COVID-19 medical included']},
{id:20,name:'Student Abroad Care',insurer:'TrustLife Insurance',cat:'Travel',premium:2400,cover:8000000,deductible:5000,rating:4.8,reviews:684,claim:96,wait:'None',img:'images/planning.jpg',tag:'Students',features:['University-compliant cover','Sponsor protection benefit','Study interruption cover','Mental health support line']},
{id:21,name:'Hajj & Umrah Protect',insurer:'NovaAssure',cat:'Travel',premium:890,cover:2000000,deductible:0,rating:4.9,reviews:1123,claim:97,wait:'None',img:'images/family-home.jpg',tag:'Pilgrimage',features:['Medical & repatriation cover','Baggage delay compensation','Arabic-speaking assistance','Family group discount 12%']},
{id:22,name:'Domestic Trip Cover',insurer:'PrimeCover BD',cat:'Travel',premium:290,cover:500000,deductible:0,rating:4.4,reviews:940,claim:93,wait:'None',img:'images/hero-family.jpg',tag:'Budget',features:['Bus, train & launch journeys','Accident cover ৳5 lakh','Trip delay ৳3,000','Instant mobile policy']},
{id:23,name:'Critical Illness Shield',insurer:'ShieldCare Assurance',cat:'Health',premium:760,cover:1500000,deductible:0,rating:4.7,reviews:815,claim:96,wait:'90 days',img:'images/health.jpg',tag:'Lump sum',features:['36 critical illnesses covered','Lump-sum payout on diagnosis','Second medical opinion','Premium waiver after claim']},
{id:24,name:'Child Future Plan',insurer:'TrustLife Insurance',cat:'Life',premium:1850,cover:2500000,deductible:0,rating:4.8,reviews:1032,claim:97,wait:'None',img:'images/baby.jpg',tag:'For children',features:['Education fund milestones','Parent premium waiver','Marriage & graduation payouts','Guaranteed bonus additions']}
];
const ADVISORS=[
{name:'Farhana Rahman',spec:'Health & family cover',city:'Dhaka',exp:9,rating:4.9,sessions:1240,fee:0,img:'images/advisor.jpg'},
{name:'Tanvir Ahmed',spec:'Life & retirement',city:'Chattogram',exp:12,rating:4.8,sessions:1615,fee:500,img:'images/handshake.jpg'},
{name:'Sharmin Akter',spec:'Motor & home',city:'Dhaka',exp:7,rating:4.9,sessions:980,fee:0,img:'images/team.jpg'},
{name:'Rafid Chowdhury',spec:'SME & business risk',city:'Sylhet',exp:11,rating:4.7,sessions:760,fee:800,img:'images/business.jpg'},
{name:'Nusrat Jahan',spec:'Travel & student abroad',city:'Khulna',exp:6,rating:4.8,sessions:845,fee:0,img:'images/planning.jpg'},
{name:'Mahmudul Hasan',spec:'Tax & pension planning',city:'Rajshahi',exp:14,rating:4.9,sessions:1930,fee:1000,img:'images/desk.jpg'},
{name:'Priya Das',spec:'Women & child plans',city:'Dhaka',exp:8,rating:5.0,sessions:1105,fee:300,img:'images/family-home.jpg'},
{name:'Arifur Rahman',spec:'Claims assistance',city:'Barishal',exp:10,rating:4.8,sessions:1320,fee:0,img:'images/review.jpg'}];

function headerFooter(){
 const u=user();
 const h=$('#siteHeader'); if(h) h.innerHTML=`<div class="topbar"><div class="wrap"><span>☎ Claims hotline 16247 · 24/7</span><span>Compare 24 plans from 4 trusted insurers — no spam calls, ever.</span></div></div>
 <header><div class="wrap nav"><a class="logo" href="index.html"><i>⛨</i>Cover<span>Compare</span></a>
 <button class="iconbtn" id="menuBtn" style="display:none;margin-left:auto">☰ Menu</button>
 <nav id="mainNav"><a href="plans.html">Plans</a><a href="quote.html">Get a quote</a><a href="claims.html">Claims</a><a href="advisors.html">Advisors</a><a href="about.html">About</a><a href="faq.html">FAQ</a></nav>
 <button class="iconbtn" id="themeBtn" title="Theme">◐</button>
 ${u?`<a class="btn small navy" href="dashboard.html">Hi, ${u.name.split(' ')[0]}</a>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Sign up free</a>`}
 </div></header>`;
 const f=$('#siteFooter'); if(f) f.innerHTML=`<footer><div class="wrap"><div class="grid4">
 <div><div class="logo" style="color:#fff"><i>⛨</i>Cover<span>Compare</span></div><p>Bangladesh's friendly way to compare health, life, motor, home, travel and business cover — side by side, in plain language.</p><p>Level 8, Gulshan Avenue, Dhaka 1212<br>hello@covercompare.com.bd<br>16247 (24/7)</p></div>
 <div><h4>Compare</h4><a href="plans.html?cat=Health">Health insurance</a><a href="plans.html?cat=Life">Life insurance</a><a href="plans.html?cat=Motor">Motor insurance</a><a href="plans.html?cat=Home">Home insurance</a><a href="plans.html?cat=Travel">Travel insurance</a><a href="plans.html?cat=Business">Business insurance</a></div>
 <div><h4>Tools</h4><a href="quote.html">Premium calculator</a><a href="compare.html">Compare plans</a><a href="claims.html">File a claim</a><a href="advisors.html">Talk to an advisor</a><a href="dashboard.html">My dashboard</a></div>
 <div><h4>Company</h4><a href="about.html">About us</a><a href="contact.html">Contact</a><a href="faq.html">FAQ</a><a href="login.html">Log in</a><a href="signup.html">Create account</a></div>
 </div><hr style="border-color:#26355f;margin:28px 0"><p style="font-size:13px">© 2026 CoverCompare Ltd. Premiums shown are indicative monthly figures for comparison; final premium depends on underwriting by the insurer. Policy wording of the issuing insurer prevails.</p></div></footer>`;
 const tb=$('#themeBtn'); if(tb) tb.onclick=()=>{document.body.classList.toggle('dark');store.set('theme',document.body.classList.contains('dark')?'dark':'light')};
 if(store.get('theme','light')==='dark')document.body.classList.add('dark');
 const mb=$('#menuBtn'); if(mb) mb.onclick=()=>$('#mainNav').classList.toggle('open');
}
function stars(r){return '★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r))}
function planCard(p){
 const favs=store.get('favs',[]),cmp=store.get('compare',[]);
 return `<article class="card plan"><div class="head"><span class="badge">${p.cat}</span><span class="badge coral">${p.tag}</span></div>
 <h3>${p.name}</h3><div class="muted">${p.insurer}</div>
 <div><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span class="muted">(${p.reviews.toLocaleString()} reviews · ${p.claim}% claims settled)</span></div>
 <div class="price">${fmt(p.premium)}<small style="font-size:14px;color:var(--muted)"> /month</small></div>
 <div class="specs"><div>Cover<b>${fmt(p.cover)}</b></div><div>Deductible<b>${p.deductible?fmt(p.deductible):'None'}</b></div><div>Waiting period<b>${p.wait}</b></div><div>Claim settlement<b>${p.claim}%</b></div></div>
 <ul style="margin:4px 0;padding-left:18px">${p.features.slice(0,3).map(f=>`<li>${f}</li>`).join('')}</ul>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto">
 <button class="btn small" onclick="openPlan(${p.id})">View & buy</button>
 <button class="btn small ghost" onclick="toggleCompare(${p.id})">${cmp.includes(p.id)?'✓ Comparing':'⇄ Compare'}</button>
 <button class="btn small ghost" onclick="toggleFav(${p.id})">${favs.includes(p.id)?'♥ Saved':'♡ Save'}</button></div></article>`;
}
function toggleFav(id){let f=store.get('favs',[]);f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store.set('favs',f);toast(f.includes(id)?'Saved to your favourites.':'Removed from favourites.');if(window.renderPlans)renderPlans();if(window.renderDash)renderDash()}
function toggleCompare(id){let c=store.get('compare',[]);if(c.includes(id))c=c.filter(x=>x!==id);else{if(c.length>=3){toast('You can compare up to 3 plans at a time.');return}c.push(id)}store.set('compare',c);updateCompareBar();if(window.renderPlans)renderPlans()}
function updateCompareBar(){let bar=$('#compareBar');if(!bar){bar=document.createElement('div');bar.id='compareBar';bar.className='comparebar';document.body.appendChild(bar)}const c=store.get('compare',[]);bar.innerHTML=`<span><b>${c.length}</b> plan${c.length!==1?'s':''} selected</span><a class="btn small coral" href="compare.html">Compare now →</a><button class="iconbtn" onclick="store.set('compare',[]);updateCompareBar();if(window.renderPlans)renderPlans()">Clear</button>`;bar.classList.toggle('show',c.length>0)}
function openPlan(id){const p=PLANS.find(x=>x.id===id);let m=$('#planModal');
 if(!m){m=document.createElement('div');m.id='planModal';m.className='modal';document.body.appendChild(m)}
 m.innerHTML=`<div class="modal-box"><div style="display:flex;justify-content:space-between;gap:12px"><div><span class="badge">${p.cat}</span> <span class="badge coral">${p.tag}</span><h2 style="margin-top:10px">${p.name}</h2><div class="muted">by ${p.insurer} · <span class="stars">${stars(p.rating)}</span> ${p.rating} (${p.reviews.toLocaleString()} reviews)</div></div><button class="iconbtn" onclick="document.querySelector('#planModal').classList.remove('show')">✕</button></div>
 <img src="${p.img}" alt="${p.name}" style="height:210px;width:100%;object-fit:cover;border-radius:16px;margin:16px 0">
 <div class="specs"><div>Monthly premium<b>${fmt(p.premium)}</b></div><div>Sum insured<b>${fmt(p.cover)}</b></div><div>Deductible<b>${p.deductible?fmt(p.deductible):'None'}</b></div><div>Waiting period<b>${p.wait}</b></div><div>Claims settled<b>${p.claim}%</b></div><div>Free-look period<b>15 days</b></div></div>
 <h3 style="margin-top:18px">What's covered</h3><ul>${p.features.map(f=>`<li><span class="check">✓</span> ${f}</li>`).join('')}</ul>
 <h3>Buy this plan</h3><form id="buyForm"><div class="formgrid">
 <div class="field"><label>Full name</label><input required name="name" placeholder="e.g. Ayesha Rahman"></div>
 <div class="field"><label>Mobile number</label><input required name="phone" pattern="[0-9+ -]{11,15}" placeholder="01XXXXXXXXX"></div>
 <div class="field"><label>Start date</label><input required type="date" name="start"></div>
 <div class="field"><label>Pay with</label><select name="pay"><option>bKash</option><option>Nagad</option><option>Bank card</option><option>Bank transfer</option></select></div></div>
 <p class="muted">First payment today: <b>${fmt(p.premium)}</b> via <span id="payName">bKash</span>. 15-day free-look cancellation with full refund.</p>
 <div class="error" id="buyErr"></div><button class="btn coral" style="width:100%;justify-content:center">Confirm & pay ${fmt(p.premium)}</button></form></div>`;
 m.classList.add('show');
 const form=$('#buyForm');form.start.value=new Date().toISOString().slice(0,10);
 form.pay.onchange=e=>$('#payName').textContent=e.target.value;
 form.onsubmit=e=>{e.preventDefault();if(!requireLogin())return;
  const ref='CC-'+Math.random().toString(36).slice(2,8).toUpperCase();
  const pols=store.get('policies',[]);pols.unshift({ref,planId:p.id,name:p.name,insurer:p.insurer,cat:p.cat,premium:p.premium,cover:p.cover,start:form.start.value,pay:form.pay.value,status:'Active',holder:form.name.value,phone:form.phone.value,bought:new Date().toISOString().slice(0,10)});
  store.set('policies',pols);m.classList.remove('show');toast(`🎉 Policy ${ref} is active! Find it in your dashboard.`);};
}
document.addEventListener('DOMContentLoaded',()=>{headerFooter();updateCompareBar()});
