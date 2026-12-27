// Server-side only. Never load this file from a browser or embed credentials in HTML.
import { pathToFileURL } from 'node:url';
const BASE='https://express.stitch.money';
export function amountInCents(value) {
  const s=String(value).trim();
  if(!/^\d{1,9}(\.\d{1,2})?$/.test(s)) throw new Error('Invalid ZAR amount');
  const [whole,decimal='']=s.split('.');
  const n=Number(whole)*100+Number(decimal.padEnd(2,'0'));
  if(n<100||!Number.isSafeInteger(n)) throw new Error('Minimum amount is R1.00');
  return n;
}
export function createClient({clientId,clientSecret,fetchImpl=fetch,now=Date.now}) {
  // Release deliberately supports test credentials only. Live mode requires a separate review.
  if(!clientId?.startsWith('test-')||!clientSecret) throw new Error('Test credentials required. Live payments disabled.');
  let token,expires=0;
  async function call(path,method,body,bearer) {
    const res=await fetchImpl(BASE+path,{method,headers:{'Content-Type':'application/json',...(bearer?{Authorization:'Bearer '+bearer}:{})},body:body===undefined?undefined:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(15000)});
    if(!res.ok) throw new Error('Stitch API HTTP '+res.status);
    const j=await res.json();
    if(j.success!==true||!j.data) throw new Error('Stitch API request unsuccessful');
    return j.data;
  }
  async function authenticate(){
    if(token&&now()<expires)return token;
    const data=await call('/api/v1/token','POST',{clientId,clientSecret,scope:'client_paymentrequest'});
    if(typeof data.accessToken!=='string'||!data.accessToken)throw new Error('Invalid authentication response');
    token=data.accessToken;expires=now()+14*60*1000;return token;
  }
  return {
    async createPaymentLink({amount,payerName,merchantReference}){
      const cents=amountInCents(amount);
      if(typeof payerName!=='string'||!payerName.trim()||payerName.length>100)throw new Error('Invalid payer name');
      if(typeof merchantReference!=='string'||!/^[-A-Za-z0-9_.]{1,80}$/.test(merchantReference))throw new Error('Invalid merchant reference');
      const data=await call('/api/v1/payment-links','POST',{amount:cents,payerName:payerName.trim(),merchantReference},await authenticate());
      const p=data.payment; if(!p||p.amount!==cents||!p.id||!p.link||p.status!=='PENDING')throw new Error('Unexpected payment link response');
      const link=new URL(p.link);
      if(link.origin!==BASE||link.username||link.password)throw new Error('Invalid checkout origin');
      return {id:p.id,link:link.href,amount:p.amount,status:p.status,merchantReference,expireAt:p.expireAt};
    }
  };
}
// Run only from an authenticated operator terminal with dummy test data.
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [amount,payerName,merchantReference]=process.argv.slice(2);
  if(!amount||!payerName||!merchantReference){console.error('Usage: node stitch-test.mjs 50.00 "Test Customer" TEST-001');process.exitCode=1;}
  else {
    try{
      const client=createClient({clientId:process.env.STITCH_CLIENT_ID,clientSecret:process.env.STITCH_CLIENT_SECRET});
      const link=await client.createPaymentLink({amount,payerName,merchantReference});
      console.log(JSON.stringify(link,null,2));
    }catch(error){console.error(error.message);process.exitCode=1;}
  }
}
