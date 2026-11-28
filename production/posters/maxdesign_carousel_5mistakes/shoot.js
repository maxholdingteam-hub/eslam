const {chromium}=require('playwright');const P=require('./slides.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const x of P){await p.goto('http://localhost:8792/slide.html?'+new URLSearchParams(x),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:'out/'+x.slug+'.jpg',type:'jpeg',quality:93});}
await b.close();console.log('done')})();
