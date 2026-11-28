import json,sys
T=json.load(open('/tmp/mmw/s8/times.json'))
src=open('/tmp/mmw/e12/ad.html').read()
head=src[:src.index('const SC=')];tail=src[src.index('const cam='):]
head=head.replace('صح ولا غلط؟</span>','توسان ولا سبورتاج؟</span>')
Z=T['Z'];tail=tail.replace("t>=40.0?0:1",f"t>={Z}?0:1")
chip=lambda txt,col,bg,fs=66: f'<span class="pill" style="font-family:Lalezar;letter-spacing:0;font-weight:400;font-size:{fs}px;padding:12px 44px 2px;background:{bg};color:{col}">{txt}</span>'
t=T
E=f'''const SC=[['A',0,3.3,BLK],['B',3.3,9.4,YEL],['C',9.4,16.2,TEAL],['D',16.2,22.4,RED],['E',22.4,{t['F0']},CRM],['F',{t['F0']},{Z},BLK],['Z',{Z},99,BLK]];
const E=[
['A',0.0,'stamp',`<div class="e t" style="top:190px;font-size:160px;color:#fff">توسان <span style="color:#F2C14E">ولا</span></div>`],
['A',1.2,'stamp',`<div class="e t" style="top:380px;font-size:150px;color:#fff">سبورتاج؟</div>`],
['A',0.2,'slideL',`<img class="e c" src="as/c_tuc.png" style="width:500px;left:550px;top:640px">`],
['A',0.9,'slideR',`<img class="e c" src="as/c_spo.png" style="width:520px;left:20px;top:660px">`],
['A',0.6,'pop',`<div class="e num" style="top:660px"><span style="width:150px;height:150px;line-height:175px;font-size:90px">VS</span></div>`],
['A',2.1,'pop',`<div class="e badge" style="top:950px"><span>نختصرها لك</span></div>`],
['A',0.3,'up',`<img class="e c" src="as/c_t_shades.png" style="width:700px;left:190px;top:1130px">`],
['B',3.72,'stamp',`<div class="e t" style="top:230px;font-size:150px;color:#111">الاثنين:</div>`],
['B',4.94,'stamp',`<div class="e t" style="top:430px">'''+chip('من نفس العيلة','#fff','#121214',90)+f'''</div>`],
['B',6.12,'stamp',`<div class="e t" style="top:600px">'''+chip('5 مقاعد','#111','#fff',90)+f'''</div>`],
['B',7.26,'pop',`<img class="e c" src="as/c_o_curved.png" style="width:760px;left:160px;top:820px">`],
['B',7.98,'up',`<div class="e t" style="top:1360px;font-size:96px;color:#111"><span class="hl" style="--hc:#E5383B;color:#fff">شاشة منحنية عريضة</span></div>`],
['C',9.9,'slideL',`<img class="e c" src="as/c_tuc.png" style="width:760px;left:160px;top:220px">`],
['C',9.96,'stamp',`<div class="e seal" style="top:640px;color:#121214"><span style="font-size:96px;padding:10px 40px 0;border-width:10px">التوسان</span></div>`],
['C',10.82,'stamp',`<div class="e t" style="top:860px">'''+chip('خطوط حادة','#111','#F2C14E',88)+f'''</div>`],
['C',12.3,'stamp',`<div class="e t" style="top:1040px">'''+chip('إضاءة مخفية بالشبك','#fff','#121214',80)+f'''</div>`],
['C',14.26,'stamp',`<div class="e t" style="top:1220px">'''+chip('فخامة هادية','#111','#fff',88)+f'''</div>`],
['D',16.64,'slideR',`<img class="e c" src="as/c_spo.png" style="width:800px;left:140px;top:220px">`],
['D',16.7,'stamp',`<div class="e seal" style="top:640px;color:#121214"><span style="font-size:96px;padding:10px 40px 0;border-width:10px">السبورتاج</span></div>`],
['D',17.5,'up',`<div class="e t" style="top:850px;font-size:96px;color:#fff"><span class="hl" style="--hc:#121214;color:#F2C14E">إضاءة بوميرانج</span></div>`],
['D',19.08,'pop',`<img class="e c" src="as/c_o_dial.png" style="width:400px;left:620px;top:1040px">`],
['D',19.08,'up',`<div class="e lbl" style="left:40px;width:560px;top:1110px;font-size:92px;color:#fff"><span class="hl" style="--hc:#121214;color:#fff">جير دوّار</span></div>`],
['D',20.24,'pop',`<img class="e c" src="as/c_o_roof.png" style="width:440px;left:60px;top:1330px">`],
['D',20.24,'stamp',`<div class="e lbl" style="left:520px;width:520px;top:1420px">'''+chip('فتحة سقف بانوراما','#111','#F2C14E',62)+f'''</div>`],
['E',{t['e1']},'up',`<div class="e lbl" style="left:560px;width:490px;top:250px;font-size:62px;color:#111;line-height:1.25">تبي <span class="hl" style="--hc:#F2C14E">الهدوء</span><br>والخطوط الحادة؟</div>`],
['E',{t['e2']},'pop',`<img class="e c" src="as/c_tuc.png" style="width:470px;left:570px;top:520px">`],
['E',{t['e2']+0.06:.2f},'stamp',`<div class="e lbl" style="left:560px;width:490px;top:820px">'''+chip('التوسان','#fff','#121214',60)+f'''</div>`],
['E',{t['e3']},'up',`<div class="e lbl" style="left:30px;width:490px;top:250px;font-size:62px;color:#111;line-height:1.25">تبي <span class="hl" style="--hc:#F2C14E">الجرأة</span><br>والشكل الشبابي؟</div>`],
['E',{t['e4']},'pop',`<img class="e c" src="as/c_spo.png" style="width:490px;left:30px;top:540px">`],
['E',{t['e4']+0.06:.2f},'stamp',`<div class="e lbl" style="left:30px;width:490px;top:820px">'''+chip('السبورتاج','#fff','#121214',60)+f'''</div>`],
['E',{t['e1']+0.1:.2f},'up',`<img class="e c" src="as/c_t_shades.png" style="width:600px;left:240px;top:1180px">`],
['F',{t['f1']},'up',`<div class="e t" style="top:260px;font-size:100px;color:#fff;line-height:1.25">وعندنا<br><span class="hl" style="--hc:#F2C14E;color:#111">اللي يناسبك</span></div>`],
['F',{t['f2']},'stamp',`<div class="e t" style="top:640px"><span class="pill" style="font-family:Lalezar;letter-spacing:0;font-weight:400;font-size:96px;padding:18px 60px 4px">كاش أو تمويل</span></div>`],
['F',{t['f1']+0.1:.2f},'up',`<img class="e c" src="as/c_t_ok.png" style="width:680px;left:200px;top:900px">`],
['Z',{Z},'pop',`<img class="e" src="as/logo_full.png" style="width:760px;left:160px;top:640px">`],
['Z',{Z+0.2:.2f},'pop',`<div class="e t" style="top:1000px"><span class="pill">920018915</span></div>`]];
'''
open('/tmp/mmw/s8/ad.html','w').write(head+E+tail)
