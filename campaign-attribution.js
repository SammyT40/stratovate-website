(()=>{
'use strict';
const q=new URLSearchParams(location.search);
const source=(q.get('utm_source')||'').toLowerCase();
const medium=(q.get('utm_medium')||'').toLowerCase();
const campaigns=['academic_editing','research_support','operations_consulting','operations_toolkit','recycling','diesel','pet_food','cleaning','stationery','company_profile','general'];
const campaign=(q.get('utm_campaign')||'').toLowerCase();
const labels={google:['Google or other search','Google or web search'],tiktok:['TikTok','TikTok'],facebook:['Facebook','Facebook'],instagram:['Instagram','Instagram'],linkedin:['LinkedIn','LinkedIn'],whatsapp:['WhatsApp','WhatsApp'],referral:['Existing customer referral','Referral']};
if(!Object.hasOwn(labels,source))return;
const paid=['cpc','ppc','paid','paid_social','paid-social','ads'].includes(medium);
const organic=['organic','social','organic_social','organic-social'].includes(medium);
const form=document.getElementById('f_source');
if(form&&!form.value){
 const base=labels[source][0];
 const candidate=['tiktok','facebook','instagram','linkedin'].includes(source)?base+(paid?' paid advert':organic?' organic':''):source==='whatsapp'?(medium==='status'?'WhatsApp Status':medium==='group'?'WhatsApp group':''):source==='referral'?'':base;
 if([...form.options].some(o=>o.value===candidate))form.value=candidate;
}
const referral=document.getElementById('referral');
if(referral&&!referral.value)referral.value=labels[source][1];
const paths=['/','/index.html','/operations-toolkit.html','/payments.html'];
const allowedMedium=['cpc','ppc','paid','paid_social','paid-social','ads','organic','social','organic_social','organic-social','status','group','referral'];
function decorate(a){
 const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))return;
 let u;try{u=new URL(raw,location.href)}catch{return;}
 if(u.origin!==location.origin||!paths.includes(u.pathname))return;
 if(!u.searchParams.has('utm_source')){u.searchParams.set('utm_source',source);if(allowedMedium.includes(medium))u.searchParams.set('utm_medium',medium);if(campaigns.includes(campaign))u.searchParams.set('utm_campaign',campaign);}
 a.href=u.href;
}
document.querySelectorAll('a[href]').forEach(decorate);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)decorate(a);},true);
})();

/* Stratovate consent-based Google Analytics (GA4). */
(()=>{
'use strict';
const id='G-EXRT3FM01S', key='stratovate_analytics_preference_v1';
if(window.__stratovateAnalytics)return;
window.__stratovateAnalytics=true;
let choice=null, started=false;
try{choice=localStorage.getItem(key)}catch{}
if(choice!=='allow'&&choice!=='decline')choice=null;
window['ga-disable-'+id]=choice!=='allow';
const link='https://policies.google.com/technologies/partner-sites';
const route=location.pathname;
const campaign=new URLSearchParams(location.search);
const sources=['google','tiktok','facebook','instagram','linkedin','whatsapp','referral'];
const media=['cpc','ppc','paid','paid_social','paid-social','ads','organic','social','organic_social','organic-social','status','group','referral'];
const source=(campaign.get('utm_source')||'').toLowerCase(),medium=(campaign.get('utm_medium')||'').toLowerCase();
const campaigns=['academic_editing','research_support','operations_consulting','operations_toolkit','recycling','diesel','pet_food','cleaning','stationery','company_profile','general'];
const campaignName=(campaign.get('utm_campaign')||'').toLowerCase();
const safeURL=new URL(location.origin+route);
if(sources.includes(source))safeURL.searchParams.set('utm_source',source);
if(media.includes(medium))safeURL.searchParams.set('utm_medium',medium);
if(campaigns.includes(campaignName))safeURL.searchParams.set('utm_campaign',campaignName);
let safeRef='';
try{const u=new URL(document.referrer);if(u.protocol==='https:'||u.protocol==='http:')safeRef=u.origin+'/'}catch{}
const pageTitle=route.includes('operations-toolkit')?'Operations Excellence Toolkit':route.includes('payments')?'Payments and orders':route.includes('profile')?'Company profile':route.includes('/insights/')?'News and insights':'Stratovate Solutions';
function emit(name,params={}){
 if(choice==='allow'&&started&&typeof window.gtag==='function')window.gtag('event',name,{...params,page_location:safeURL.href,page_title:pageTitle,page_referrer:safeRef});
}
const serviceRoutes={academic:'academic_editing','academic-quote':'academic_editing','portfolio-academic':'academic_editing',research:'research_support',ops:'operations_consulting',operations:'operations_consulting','ops-readiness':'operations_consulting','portfolio-operations':'operations_consulting',recycling:'recycling',diesel:'diesel','pet-catalogue':'pet_food','cleaning-catalogue':'cleaning','stationery-catalogue':'stationery'};
let lastServiceRoute='';
function trackService(){
 const hash=location.hash.slice(1).toLowerCase();
 const section=Object.hasOwn(serviceRoutes,hash)?serviceRoutes[hash]:'';
 if(section&&hash!==lastServiceRoute)emit('service_view',{service_name:section,service_section:hash});
 lastServiceRoute=hash;
}
window.addEventListener('hashchange',()=>{if(choice==='allow'&&started)trackService()});
function start(){
 if(started||choice!=='allow')return;
 started=true;
 window['ga-disable-'+id]=false;
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.gtag('js',new Date());
 window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:safeURL.href,page_title:pageTitle,page_referrer:safeRef});
 const script=document.createElement('script');
 script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;script.referrerPolicy='no-referrer';document.head.appendChild(script);
 emit('page_view');
 trackService();
}
function storeChoice(v){choice=v;try{localStorage.setItem(key,v)}catch{}}
function eraseAnalyticsCookies(){
 try{for(const part of document.cookie.split(';')){const name=part.split('=')[0].trim();if(name==='_ga'||name.startsWith('_ga_')||name==='_gid'){for(const domain of ['', ';domain=.stratovate.co.za',';domain='+location.hostname])document.cookie=name+'=; Max-Age=0;path=/;SameSite=Lax'+domain}}}catch{}
}
const box=document.createElement('section');box.setAttribute('aria-label','Analytics preferences');box.setAttribute('role','region');box.hidden=true;
box.style.cssText='position:fixed;z-index:10000;bottom:18px;left:16px;max-width:calc(100vw - 32px);width:420px;box-sizing:border-box;background:#fff;color:#0D1B2A;border:1px solid #d0d8e4;border-radius:15px;padding:19px;box-shadow:0 8px 32px rgba(13,27,42,.2);font:14px/1.5 system-ui,sans-serif;text-align:left';
const title=document.createElement('strong');title.textContent='Website analytics';title.style.cssText='display:block;font-size:17px;margin-bottom:6px';
const p=document.createElement('p');p.style.cssText='margin:0 0 13px;color:#33415a';p.append('With your permission, Stratovate uses Google Analytics cookies and measurement data to understand visits and enquiry clicks. We do not send form contents, names, email addresses or telephone numbers as event data. You can decline without affecting website access. ');
const more=document.createElement('a');more.href=link;more.target='_blank';more.rel='noopener noreferrer';more.textContent='How Google uses data';more.style.cssText='color:#1F3864;text-decoration:underline';p.append(more);
const actions=document.createElement('div');actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
function button(text){const b=document.createElement('button');b.type='button';b.textContent=text;b.style.cssText='font:600 13px/1.3 system-ui,sans-serif;padding:10px 13px;border-radius:8px;border:1px solid #1F3864;cursor:pointer;background:#fff;color:#1F3864;flex:1';return b}
const allow=button('Allow analytics'),decline=button('Decline analytics');actions.append(allow,decline);box.append(title,p,actions);
const prefs=button('Analytics preferences');prefs.style.cssText='position:fixed;left:12px;bottom:12px;z-index:9999;border:1px solid #d0d8e4;border-radius:20px;padding:7px 11px;background:#fff;color:#1F3864;box-shadow:0 2px 9px rgba(13,27,42,.15);font:600 12px/1.2 system-ui,sans-serif;cursor:pointer';
document.body.append(box,prefs);
function show(){box.hidden=false;prefs.hidden=true}
function hide(){box.hidden=true;prefs.hidden=false}
prefs.addEventListener('click',show);
allow.addEventListener('click',()=>{storeChoice('allow');hide();start()});
decline.addEventListener('click',()=>{const wasStarted=started;storeChoice('decline');window['ga-disable-'+id]=true;eraseAnalyticsCookies();hide();if(wasStarted)location.reload()});
const privacy=document.getElementById('privacy');
if(privacy){const notice=document.createElement('p');notice.style.cssText='margin-top:12px';notice.append('Optional Google Analytics: we use cookies and measurement data to understand traffic and enquiry interactions only when you allow analytics. Change your choice anytime using Analytics preferences. ');const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener noreferrer';a.textContent='How Google processes information';notice.append(a);privacy.append(notice)}
document.addEventListener('click',event=>{
 if(choice!=='allow'||!started)return;
 const a=event.target.closest?.('a[href]');if(!a)return;
 const raw=(a.getAttribute('href')||'').trim();let channel='';
 if(/^mailto:/i.test(raw))channel='email';
 else if(/^tel:/i.test(raw))channel='telephone';
 else if(/^https?:\/\/(?:wa\.me|(?:api|web)\.whatsapp\.com)(?:\/|$)/i.test(raw))channel='whatsapp';
 if(channel){emit('contact_click',{contact_channel:channel});return}
 let u;try{u=new URL(raw,location.href)}catch{return}
 if(u.origin===location.origin&&u.pathname.endsWith('/operations-toolkit.html'))emit('toolkit_interest');
 if(u.origin===location.origin&&u.pathname.endsWith('/payments.html'))emit('payment_page_interest');
},true);
document.addEventListener('submit',event=>{if(event.target instanceof HTMLFormElement)emit('enquiry_form_attempt')},true);
if(choice==='allow'){hide();start()}else if(choice==='decline'){hide()}else{show()}
})();
