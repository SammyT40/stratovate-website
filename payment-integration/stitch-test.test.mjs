import test from 'node:test';
import assert from 'node:assert/strict';
import {amountInCents,createClient} from './stitch-test.mjs';
test('exact ZAR to cents',()=>{assert.equal(amountInCents('1500.12'),150012);assert.equal(amountInCents('1'),100);for(const v of ['0.99','-50','1.001','1e3','x'])assert.throws(()=>amountInCents(v));});
test('reject live or missing credentials',()=>{assert.throws(()=>createClient({clientId:'live-id',clientSecret:'dummy'}));assert.throws(()=>createClient({clientId:'test-id'}));});
test('mock authentication and checkout creation',async()=>{
 const calls=[];
 const f=async(url,options)=>{calls.push({url,options});return {ok:true,json:async()=>url.endsWith('/token')?{success:true,data:{accessToken:'mock'}}:{success:true,data:{payment:{id:'demo',amount:5000,status:'PENDING',link:'https://express.stitch.money/example'}}}}};
 const client=createClient({clientId:'test-example',clientSecret:'not-a-real-secret',fetchImpl:f});
 const result=await client.createPaymentLink({amount:'50.00',payerName:'Test Customer',merchantReference:'TEST-001'});
 assert.equal(result.amount,5000);assert.equal(result.link,'https://express.stitch.money/example');
 assert.equal(JSON.parse(calls[1].options.body).amount,5000);assert.equal(calls[1].options.headers.Authorization,'Bearer mock');
 await client.createPaymentLink({amount:'50',payerName:'Test Customer',merchantReference:'TEST-002'});assert.equal(calls.length,3);
});
test('reject checkout link to untrusted host',async()=>{
 const f=async(url)=>({ok:true,json:async()=>url.endsWith('/token')?{success:true,data:{accessToken:'mock'}}:{success:true,data:{payment:{id:'demo',amount:5000,status:'PENDING',link:'https://example.com/pay'}}}});
 await assert.rejects(createClient({clientId:'test-x',clientSecret:'dummy',fetchImpl:f}).createPaymentLink({amount:'50',payerName:'Test',merchantReference:'TEST-1'}));
});
