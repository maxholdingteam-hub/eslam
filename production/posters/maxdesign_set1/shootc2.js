const {chromium}=require('playwright');
const C=[{slug:'cov_build',img:'cov_build_bg.jpg',tag:'من العظم للتسليم',t:'شوف المجلس<br><b>وهو يتبنى</b>'},{slug:'cov_daynight',img:'cov_dn_bg.jpg',tag:'نهار / ليل',t:'نفس البيت…<br><b>بس بالليل</b>'}];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const x of C){await p.goto('http://localhost:8791/cover.html?'+new URLSearchParams(x),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:'out/'+x.slug+'.jpg',type:'jpeg',quality:93});}
await b.close();console.log('ok')})();
