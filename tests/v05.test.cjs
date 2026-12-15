const test=require('node:test'),assert=require('node:assert/strict');require('../src/questions.js');require('../src/game.js');const {forLanguage,edition}=globalThis.ChaosQuestions;const {Game}=globalThis.ChaosGame;const {prepare}=require('../scripts/ai.cjs');
test('reviewed translations cover all categories with stable card IDs',()=>{for(const lang of ['en','hi','hinglish']){assert.equal(edition[lang].length,lang==='en'?164:186);assert.equal(new Set(edition[lang].map(q=>q.id)).size,lang==='en'?164:186);assert.equal(new Set(edition[lang].map(q=>q.category)).size,7);}assert.equal(forLanguage('en').length,324);assert.equal(forLanguage('hi').length,186);assert.ok(edition.hi.every(q=>/[\u0900-\u097f]/.test(q.text)));});
test('all eligible intensities and sources can be drawn',()=>{const cards=[{id:'weak',category:'love',intensity:1,source:'ai-assisted'},{id:'strong',category:'love',intensity:5,source:'edition'}];const g=new Game({players:['A','B'],mode:'love',intensity:5,deck:cards,random:()=>0});g.next();assert.equal(g.draw().id,'weak');g.resolve();g.next();assert.equal(g.draw().id,'strong');});
test('offline provider never calls model, and language fallback remains reviewed',async()=>{let calls=0;const fetcher=async()=>{calls++;throw Error('unexpected')};const r=await prepare({mode:'love',intensity:5,ai:'remix',language:'en'},fetcher,'test');assert.equal(r.source,'local-remix');const h=await prepare({mode:'love',intensity:5,ai:'off',language:'hi'},fetcher,'test');assert.equal(h.source,'reviewed-hi');assert.equal(calls,0);});
test('Ollama multilingual card IDs are validated and deduplicated',async()=>{const r=await prepare({mode:'love',intensity:5,ai:'on',language:'hinglish',name:'PRIVATE'},async(u,req)=>{assert.ok(!req.body.includes('PRIVATE'));return {ok:true,json:async()=>({message:{content:JSON.stringify({ids:['edition-14','edition-14','edition-0','raw text']})}})}},'test');assert.equal(r.questions.length,1);assert.equal(r.questions[0].language,'hinglish');assert.equal(r.questions[0].id,'edition-14');});
test('online room uses selected language and synchronizes exact prompt',()=>{const {act}=require('../scripts/rooms.cjs');const a=act({op:'create',name:'Host',mode:'love',intensity:5,language:'hinglish'}),b=act({op:'join',name:'Guest',code:a.state.code});act({op:'ready',ready:true},a.token);act({op:'ready',ready:true},b.token);const p=act({op:'start'},a.token).state.game.prompt;assert.equal(p.language,'hinglish');assert.equal(act({op:'state'},b.token).state.game.prompt.text,p.text)});

test('additional dating cards retain original IDs, language alignment and unique prompts',()=>{
 const normalise=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 for(const lang of ['en','hi','hinglish']){
  const extra=edition[lang].slice(-100);
  assert.equal(extra.length,100);
  assert.ok(extra.every(q=>['love','filter'].includes(q.category)&&q.intensity===5&&q.text.trim()));
  assert.deepEqual(extra.map(q=>q.id),Array.from({length:100},(_,i)=>`edition-${i+41}`));
  assert.equal(new Set(forLanguage(lang).map(q=>normalise(q.text))).size,forLanguage(lang).length);
 }
 const g=new Game({players:['A','B'],mode:'filter',intensity:5,deck:forLanguage('hinglish'),rounds:100});
 const ids=[];while(g.next()){const q=g.draw();assert.equal(q.category,'filter');ids.push(q.id);g.resolve();}
 assert.ok(ids.some(id=>/^edition-(?:[5-9]\d|1[0-4]\d)$/.test(id)));assert.equal(new Set(ids).size,ids.length);
});
test('new local sessions avoid recent questions even with identical random values',()=>{const store=new Map();globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};try{const first=()=>{const g=new Game({players:['A','B'],mode:'love',intensity:3,deck:forLanguage('en'),random:()=>0});g.next();return g.draw().id};assert.notEqual(first(),first());}finally{delete globalThis.localStorage;}});
