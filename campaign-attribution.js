(()=>{
'use strict';
const q=new URLSearchParams(location.search);
const source=(q.get('utm_source')||'').toLowerCase();
const medium=(q.get('utm_medium')||'').toLowerCase();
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
 if(!u.searchParams.has('utm_source')){u.searchParams.set('utm_source',source);if(allowedMedium.includes(medium))u.searchParams.set('utm_medium',medium);}
 a.href=u.href;
}
document.querySelectorAll('a[href]').forEach(decorate);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)decorate(a);},true);
})();