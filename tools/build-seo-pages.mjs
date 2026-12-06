// Generates crawlable SEO pages for maxdesign.sa from the data already in max-design-site/index.html:
//   /services/<slug>/  one page per service
//   /projects/<id>/    one page per portfolio project
//   /blog/ and /blog/<slug>/  articles from tools/articles.mjs
// and rewrites sitemap.xml plus the link block between <!--seo-links--> markers in index.html.
// Run from the repo root:  node tools/build-seo-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES } from './articles.mjs';

const SITE = path.resolve('max-design-site');
const ORIGIN = 'https://maxdesign.sa';
const MAP = 'https://www.google.com/maps?cid=13289472720349933852';
const APPLE_MAP = 'https://maps.apple.com/?ll=24.82749,46.8250283&amp;q='+encodeURIComponent('ماكس ديزاين');
const WA = 'https://wa.me/966579277975';
const TEL = '+966579277975';

const home = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
const grab = (name) => {
  const start = home.indexOf(`const ${name} = [`);
  if (start < 0) throw new Error(`${name} not found in index.html`);
  const end = home.indexOf('\n];', start);
  return new Function(`return ${home.slice(start + `const ${name} = `.length, end + 3)}`)();
};
const SVC = grab('SVC');
const P = grab('P');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Service copy. Facts only from the site itself: process, scope, contact. No prices or promises.
const SERVICES = [
  { slug: 'palaces', i: 0, kw: 'تصميم قصور في الرياض', projects: ['sih', 'residence'],
    h1: 'تصميم وتنفيذ القصور في الرياض',
    intro: 'نصمم القصور من الواجهة لين آخر تفصيلة في الداخل: توزيع الأجنحة والمجالس، الواجهات الحجرية، الأسقف والإضاءة، واختيار خامات فاخرة تناسب طريقة عيش العائلة.',
    points: ['تصميم معماري يراعي المناخ والخصوصية وتوزيع المجالس والأجنحة', 'تصميم واجهات بالحجر الطبيعي والزجاج والإضاءة', 'تصميم داخلي للمجالس والصالات وغرف النوم والحمامات', 'تصور ثلاثي الأبعاد (3D) لكل مساحة قبل التنفيذ', 'إشراف على التنفيذ لين التسليم'] },
  { slug: 'villas', i: 1, kw: 'تصميم فلل في الرياض', projects: ['residence', 'villa', 'forest'],
    h1: 'تصميم وتنفيذ الفلل في الرياض',
    intro: 'تصميم فيلا متكامل لكل الأدوار: المخططات، الواجهة، التصميم الداخلي للمجلس والصالة وغرف النوم وغرف الأطفال والحمامات، وبعدها إشراف كامل على التنفيذ لين تستلم المفتاح.',
    points: ['مخططات معمارية وتوزيع مساحات لكل دور', 'تصميم داخلي للمجالس والصالات وغرف النوم وغرف الأطفال', 'لوحات ألوان ومود بورد وخامات لكل غرفة', 'تصور 3D وجولة افتراضية قبل البدء', 'إشراف ميداني على التشطيب والتنفيذ'] },
  { slug: 'apartments', i: 2, kw: 'تصميم شقق في الرياض', projects: ['residence', 'villa'],
    h1: 'تصميم داخلي للشقق السكنية في الرياض',
    intro: 'تصميم داخلي عصري وعملي للشقق: نستغل كل متر، ونختار الألوان والخامات والإضاءة عشان الشقة تكون مريحة وتعكس ذوقك، سواء كانت مودرن أو نيو كلاسيك أو كلاسيك.',
    points: ['توزيع مساحات يستغل كل متر', 'اختيار ستايل وألوان وخامات (تقدر تبدأ باختبار «اكتشف ستايلك»)', 'تصميم مطابخ وغرف نوم وصالات', 'تصور 3D قبل التنفيذ', 'تنفيذ وتشطيب بإشراف الفريق'] },
  { slug: 'project-management', i: 3, kw: 'إدارة وتنفيذ مشاريع التشطيب في الرياض', projects: ['hitc', 'proger', 'residence'],
    h1: 'إدارة وتنفيذ مشاريع التصميم والتشطيب في الرياض',
    intro: 'نتابع مشروعك خطوة بخطوة من المخطط لين التسليم: اختيار الخامات، التنسيق مع المقاولين، الإشراف الميداني، ومطابقة التنفيذ مع التصميم.',
    points: ['مخططات تنفيذية وإشراف ميداني في كل مرحلة', 'اختيار وتوريد الخامات', 'تنسيق المقاولين والجدول الزمني', 'متابعة الجودة ومطابقة التصميم', 'تسليم نهائي'] },
  { slug: 'retail', i: 4, kw: 'تصميم محلات تجارية في الرياض', projects: ['hitc', 'proger'],
    h1: 'تصميم المحلات التجارية في الرياض',
    intro: 'تصميم محل يعكس هوية علامتك التجارية ويجذب العميل من أول نظرة: الواجهة، توزيع العرض، الإضاءة، والخامات.',
    points: ['تصميم واجهة تجذب العميل', 'توزيع مساحات العرض والحركة', 'إضاءة تبرز المنتجات', 'هوية بصرية متناسقة مع البراند', 'تنفيذ وتجهيز لين الافتتاح'] },
  { slug: 'offices', i: 5, kw: 'تصميم مكاتب في الرياض', projects: ['proger', 'hitc'],
    h1: 'تصميم المكاتب ومقرات الشركات في الرياض',
    intro: 'بيئة عمل احترافية تعكس هوية شركتك: استقبال، مكاتب إدارية، قاعات اجتماعات، ومساحات عمل مرنة، من التصميم والتصور 3D لين التجهيز والتسليم. من أعمالنا مبنى مكاتب HITC ومكتب بروجر DQ.',
    points: ['تخطيط مساحات العمل والاستقبال وقاعات الاجتماعات', 'تصميم داخلي يعكس هوية الشركة', 'أعمال التكييف والكهرباء والأسقف والجبس والزجاج', 'تجهيز مكاتب (Fit-out) متكامل', 'تسليم جاهز للتشغيل'] },
  { slug: 'fit-out', kw: 'شركة تشطيب في الرياض', projects: ['proger', 'hitc', 'residence', 'villa'],
    related: [['تشطيب فلل في الرياض', '/services/villa-finishing/'], ['تشطيب شقق في الرياض', '/services/apartment-finishing/'], ['تشطيب وتجهيز مكاتب في الرياض', '/services/office-fit-out/'], ['مراحل تشطيب الفيلا بالترتيب الصحيح', '/blog/villa-finishing-steps-order/']],
    svc: ['التشطيب في الرياض', 'Fit-out & finishing', '', '', 'h-04.webp'],
    h1: 'شركة تشطيب في الرياض: تشطيب فلل وشقق ومكاتب من العظم لين التسليم',
    intro: 'ماكس ديزاين تنفذ التشطيب الداخلي للفلل والقصور والشقق والمكاتب في الرياض، من المخطط التنفيذي لين تسليم المفتاح: بلوك، كهرباء، تكييف، أسقف وجبس، تكسيات وحجر ورخام، دهانات، إضاءة وزجاج. التنفيذ يكون مطابق للتصميم المعتمد وبإشراف ميداني في كل مرحلة.',
    points: ['أعمال البلوك وتعديل الجدران والقواطع', 'تمديدات الكهرباء ونقاط الإضاءة والإضاءة المخفية', 'أعمال التكييف', 'الأسقف المعلقة والجبس والكرانيش', 'التكسيات الجدارية والحجر الطبيعي والرخام', 'الأرضيات والدهانات', 'الزجاج والأبواب والتجهيزات النهائية', 'تشطيب مكاتب ومحلات (Fit-out) جاهز للتشغيل'],
    sections: [
      ['وش نشطّب في الرياض؟', ['تشطيب فلل من العظم أو استكمال تشطيب قائم', 'تشطيب شقق بتصميم داخلي متناسق', 'تشطيب وتجهيز مكاتب ومقرات شركات', 'تشطيب قصور ومجالس', 'تشطيب محلات تجارية']],
      ['ترتيب التشطيب اللي نمشي عليه', ['١. التصميم الداخلي والتصور 3D والمخططات التنفيذية', '٢. البلوك والقواطع', '٣. تمديدات الكهرباء والسباكة والتكييف', '٤. العزل للأسطح والمناطق الرطبة', '٥. اللياسة', '٦. الأسقف المعلقة والجبس وفتحات الإضاءة', '٧. الأرضيات والتكسيات بالحجر والرخام', '٨. الدهانات', '٩. التركيبات: الأبواب والمطابخ والأدوات الصحية والإضاءة', '١٠. المراجعة والتسليم']],
      ['مستويات التشطيب', 'نشتغل على مستويات تشطيب مختلفة حسب ميزانيتك واستخدام المكان: من التشطيب العملي بخامات تتحمل الاستخدام اليومي، لين التشطيب الفاخر بالحجر الطبيعي والرخام والإضاءة المخفية والتفاصيل الخاصة. نحدد المستوى معك من البداية، ونكتب نطاق العمل والخامات بند ببند في العرض.'],
      ['ليش ماكس ديزاين للتشطيب؟', ['تصميم وتشطيب تحت سقف واحد، فاللي يتنفذ يطابق التصميم المعتمد', 'تصور 3D لكل مساحة قبل ما يبدأ الشغل', 'إشراف هندسي في الموقع على كل مرحلة', 'نطاق عمل وخامات مكتوبة بند ببند', 'صور حقيقية من مواقع التنفيذ، مو رندرات بس']],
      ['وش تجهز قبل ما تكلمنا؟', ['نوع المشروع (فيلا، شقة، مكتب)', 'المساحة التقريبية والحي', 'المخططات لو موجودة', 'هل المكان على العظم ولا فيه تشطيب قائم', 'صور لتصاميم تعجبك']],
    ],
    faq: [
      ['هل ماكس ديزاين شركة تشطيب ولا تصميم؟', 'الاثنين. نصمم ونشطّب وننفذ في الرياض، من المخطط والتصور 3D لين تسليم المفتاح، بإشراف فريق واحد.'],
      ['هل تشطبون من العظم؟', 'نعم، نستلم المكان من العظم أو بعد العظم ونكمل كل مراحل التشطيب لين التسليم.'],
      ['وش يحدد تكلفة التشطيب؟', 'المساحة، ومستوى الخامات (أرضيات، حجر، رخام، إضاءة)، ونطاق الأعمال المطلوبة، وحالة المكان الحالية. نعطيك عرض مكتوب بند ببند بعد معاينة المشروع.'],
      ['تشتغلون في أي أحياء الرياض؟', 'نخدم كل أحياء الرياض، والاستوديو في حي القادسية شرق الرياض.'],
    ],
    gallery: { title: 'التشطيب من الموقع: صور حقيقية من مشاريعنا', items: [
      ['023-096.webp', 'أعمال البلوك', 'مكتب بروجر DQ'], ['023-099.webp', 'الكهرباء', 'مكتب بروجر DQ'], ['023-097.webp', 'التكييف', 'مكتب بروجر DQ'],
      ['023-102.webp', 'الأسقف', 'مكتب بروجر DQ'], ['023-100.webp', 'الجبس', 'مكتب بروجر DQ'], ['023-101.webp', 'الزجاج', 'مكتب بروجر DQ'],
      ['024-107.webp', 'الاستقبال بعد التسليم', 'مكتب بروجر DQ'], ['017-073.webp', 'تكسيات حجرية', 'فيلا سكنية'], ['017-076.webp', 'رخام', 'فيلا سكنية'],
      ['h-16.webp', 'تسليح السقف', 'مبنى مكاتب HITC'], ['h-04.webp', 'بهو الدخول بعد التسليم', 'مبنى مكاتب HITC'], ['r-29.webp', 'الدرج والثريا بعد التنفيذ', 'فيلا الشيخ حسن'],
    ] } },
  { slug: 'villa-finishing', kw: 'تشطيب فلل في الرياض', projects: ['residence', 'villa', 'forest'],
    svc: ['تشطيب الفلل', 'Villa finishing', '', '', '017-072.webp'],
    h1: 'تشطيب فلل في الرياض: من العظم لين تسليم المفتاح',
    intro: 'ماكس ديزاين تشطّب الفلل في الرياض من العظم أو بعد العظم، بتصميم داخلي معتمد وتصور 3D قبل البدء، وإشراف هندسي على كل مرحلة: البلوك والكهرباء والسباكة والتكييف، الأسقف والجبس، التكسيات والحجر والرخام، الأرضيات والدهانات، لين تسليم المفتاح.',
    points: ['تشطيب الفيلا من العظم أو استكمال تشطيب قائم', 'تصميم داخلي وتصور 3D لكل دور قبل التنفيذ', 'تمديدات الكهرباء والإضاءة المخفية ونقاط التكييف', 'الأسقف المعلقة والجبس والكرانيش', 'الواجهات والتكسيات بالحجر الطبيعي', 'الرخام والبورسلان والأرضيات', 'الدهانات وورق الجدران والأبواب', 'إشراف ميداني ومطابقة التنفيذ للتصميم'],
    related: [['مراحل تشطيب الفيلا بالترتيب الصحيح', '/blog/villa-finishing-steps-order/'], ['تصميم وتنفيذ الفلل', '/services/villas/'], ['الإضاءة المخفية في الفلل', '/blog/hidden-lighting-villa-guide/'], ['التشطيب الداخلي: صور من الموقع', '/services/fit-out/']],
    faq: [
      ['هل تشطبون الفيلا من العظم؟', 'نعم، نستلم الفيلا من العظم أو بعد العظم، ونبدأ بالتصميم الداخلي والمخططات التنفيذية، وبعدها التنفيذ بإشراف هندسي لين التسليم.'],
      ['هل أقدر أشوف شكل الفيلا قبل التشطيب؟', 'نعم، كل مساحة لها تصور ثلاثي الأبعاد تعتمده قبل ما يبدأ التنفيذ، عشان التعديل يكون على الورق مو في الموقع.'],
    ] },
  { slug: 'apartment-finishing', kw: 'تشطيب شقق في الرياض', projects: ['residence', 'villa'],
    svc: ['تشطيب الشقق', 'Apartment finishing', '', '', 'r-22.webp'],
    h1: 'تشطيب شقق في الرياض بتصميم داخلي متكامل',
    intro: 'تشطيب الشقة بتصميم واحد متناسق بدل قطع متفرقة: نبدأ بتوزيع المساحات واختيار الستايل والألوان، وبعدها التنفيذ: الكهرباء والإضاءة، الأسقف والجبس، الأرضيات، المطبخ والحمامات، الدهانات، بإشراف لين التسليم.',
    points: ['تصميم داخلي يستغل كل متر في الشقة', 'اختيار ستايل وألوان وخامات (تقدر تبدأ باختبار «اكتشف ستايلك»)', 'تعديل القواطع والجدران عند الحاجة', 'الكهرباء ونقاط الإضاءة والإضاءة المخفية', 'الأسقف والجبس والدهانات', 'الأرضيات والحمامات والمطبخ', 'إشراف على التنفيذ لين التسليم'],
    related: [['تصميم الشقق السكنية', '/services/apartments/'], ['٥ أخطاء تخرّب ديكور بيتك', '/blog/interior-design-mistakes/'], ['اكتشف ستايلك', '/style/'], ['التشطيب الداخلي: صور من الموقع', '/services/fit-out/']],
    faq: [
      ['هل تشطبون الشقق الصغيرة؟', 'نعم، نصمم ونشطب الشقق بمختلف المساحات، والتصميم الداخلي يساعد نستغل كل متر بأفضل شكل.'],
      ['وش أجهز قبل ما أطلب تشطيب شقتي؟', 'مخطط الشقة أو مقاساتها، وصور لتصاميم تعجبك، وفكرة عن الميزانية، وقائمة احتياجاتك لكل غرفة.'],
    ] },
  { slug: 'office-fit-out', kw: 'تشطيب مكاتب في الرياض', projects: ['proger', 'hitc'],
    svc: ['تشطيب وتجهيز المكاتب', 'Office fit-out', '', '', '023-102.webp'],
    h1: 'تشطيب وتجهيز مكاتب الشركات في الرياض',
    intro: 'تجهيز مكتب شركتك من مساحة فاضية لين بيئة عمل جاهزة للتشغيل: تخطيط المساحات، القواطع الزجاجية والجبسية، الكهرباء والشبكات، التكييف، الأسقف والإضاءة، والأرضيات. من أعمالنا مكتب بروجر DQ بمساحة ٢٢٩.٨ م² ومبنى مكاتب HITC.',
    points: ['تخطيط المكاتب والاستقبال وغرف الاجتماعات', 'القواطع الزجاجية والجبسية', 'الكهرباء ونقاط الشبكات', 'أعمال التكييف', 'الأسقف المعلقة والإضاءة', 'الأرضيات والتشطيبات النهائية', 'هوية الشركة في الاستقبال والجدران', 'تسليم جاهز للتشغيل'],
    related: [['تصميم مكاتب الشركات: ٧ خطوات', '/blog/office-design-riyadh-guide/'], ['المكاتب ومقرات الشركات', '/services/offices/'], ['مكتب بروجر DQ', '/projects/proger/'], ['التشطيب الداخلي: صور من الموقع', '/services/fit-out/']],
    faq: [
      ['هل تجهزون المكتب من مساحة فاضية؟', 'نعم، نستلم المساحة فاضية ونصمم ونجهز المكتب بالكامل لين يكون جاهز للتشغيل، مثل مكتب بروجر DQ.'],
      ['هل تنفذون القواطع الزجاجية وغرف الاجتماعات؟', 'نعم، القواطع الزجاجية والجبسية وغرف الاجتماعات من ضمن أعمال تجهيز المكاتب عندنا.'],
    ] },
];

// Theme: dark is the default token set; html[data-theme=light] swaps to the cream + coffee palette of the printed catalogue.
const THEME_HEAD = `<script>(function(){var t;try{t=localStorage.getItem('md-theme')}catch(e){}if(t!=='light')t='dark';document.documentElement.setAttribute('data-theme',t)})()</script>
<script src="/theme.js" defer></script>`;
const THEME_BTN = `<button class="theme-t" type="button" data-theme-toggle aria-label="الوضع الفاتح"><svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></button>`;

const CSS = `:root{color-scheme:dark;--bg:#070605;--bar:rgba(7,6,5,.86);--gold:#d9b46b;--gold-l:#f6dc9c;--txt:#f2ece1;--txt-2:#e4dccd;--mute:#a99d88;--hair:rgba(217,180,107,.22);--panel:rgba(22,19,14,.6);--panel-2:rgba(22,19,14,.5);--fig:#100e0b;--cta:linear-gradient(180deg,rgba(22,19,14,.9),rgba(12,11,9,.9));--main:linear-gradient(180deg,#f7dd9d,#d4a650 60%,#b9893a);--main-ink:#1a1206;--logo:none}
:root[data-theme=light]{color-scheme:light;--bg:#f2ece0;--bar:rgba(242,236,224,.88);--gold:#8c6627;--gold-l:#4b382b;--txt:#33261d;--txt-2:#4a3a2e;--mute:#756250;--hair:rgba(111,84,66,.3);--panel:rgba(255,252,246,.72);--panel-2:rgba(255,252,246,.6);--fig:#fbf8f1;--cta:linear-gradient(180deg,#faf6ee,#ebe3d3);--main:linear-gradient(180deg,#6f5442,#4b382b);--main-ink:#f6efe3;--logo:brightness(.62) saturate(1.25)}
*{box-sizing:border-box;margin:0;padding:0}
html{background:var(--bg)}
body{font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;color:var(--txt);background:var(--bg);line-height:1.85;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:var(--gold-l)}
.top{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:var(--bar);backdrop-filter:blur(10px);border-bottom:1px solid var(--hair)}
.top a{text-decoration:none;color:var(--txt);font-size:15px}
.top .home{display:flex;align-items:center;gap:8px;font-family:Montserrat,sans-serif;font-weight:600;letter-spacing:.08em;color:var(--gold-l)}
.top .home img{width:34px;height:34px;filter:var(--logo)}
.top .r{display:flex;align-items:center;gap:12px}
.theme-t{display:inline-grid;place-items:center;width:38px;height:38px;padding:0;border:1px solid var(--hair);border-radius:50%;background:none;color:var(--gold-l);cursor:pointer;flex:none}
.theme-t:hover{border-color:var(--gold)}
.theme-t:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.theme-t svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.theme-t .i-moon,[data-theme=light] .theme-t .i-sun{display:none}
[data-theme=light] .theme-t .i-moon{display:block}
main{max-width:1080px;margin:0 auto;padding:36px 16px 60px}
.crumb{font-size:13px;color:var(--mute);margin-bottom:14px}
.crumb a{color:var(--mute)}
h1{font-size:clamp(28px,5vw,46px);line-height:1.25;color:var(--gold-l);font-weight:700}
h2{font-size:clamp(22px,3.4vw,30px);margin:42px 0 14px;color:var(--gold-l)}
h3{font-size:19px;margin:0 0 6px}
p{color:var(--txt-2);font-size:17px;max-width:760px}
.lead{margin-top:14px;font-size:18.5px}
.hero{margin-top:26px;border-radius:16px;overflow:hidden;border:1px solid var(--hair)}
.hero img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
ul.pts{list-style:none;display:grid;gap:10px;margin-top:8px}
ul.pts li{padding:12px 16px;border:1px solid var(--hair);border-radius:12px;background:var(--panel)}
ul.pts li::before{content:"◆";color:var(--gold);margin-left:10px;font-size:12px}
.facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.facts span{padding:8px 14px;border:1px solid var(--hair);border-radius:999px;font-size:14.5px;color:var(--gold-l)}
.facts small{color:var(--mute);margin-left:6px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.grid figure{border-radius:12px;overflow:hidden;border:1px solid var(--hair);background:var(--fig)}
.grid img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
.grid figcaption{padding:8px 12px;font-size:14px;color:var(--mute)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}
.cards a{display:block;text-decoration:none;color:var(--txt);border:1px solid var(--hair);border-radius:14px;overflow:hidden;background:var(--panel)}
.cards img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
.cards span{display:block;padding:12px 14px;font-weight:600}
.cta{margin-top:46px;padding:26px 20px;border:1px solid var(--hair);border-radius:18px;background:var(--cta);text-align:center}
.cta p{margin:8px auto 18px}
.btns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.btn{display:inline-block;padding:13px 22px;border-radius:12px;text-decoration:none;font-weight:600;border:1px solid var(--hair);color:var(--txt)}
.btn.main{background:var(--main);color:var(--main-ink);border:none}
details{border:1px solid var(--hair);border-radius:12px;padding:12px 16px;margin-top:10px;background:var(--panel-2)}
summary{cursor:pointer;font-weight:600}
details p{margin-top:8px;font-size:16px}
footer{border-top:1px solid var(--hair);padding:26px 16px 40px;text-align:center;color:var(--mute);font-size:14px}
footer nav{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:center;margin-bottom:12px}
footer nav a{color:var(--mute)}`;

const navLinks = () => `<nav aria-label="خدمات ماكس ديزاين">${SERVICES.map((s) => `<a href="/services/${s.slug}/">${esc((s.svc || SVC[s.i])[0])}</a>`).join('')}</nav>
<nav aria-label="أعمال ماكس ديزاين">${P.map((p) => `<a href="/projects/${p.id}/">${esc(p.ar)}</a>`).join('')}</nav>
<nav aria-label="كتالوج ماكس ديزاين"><a href="/catalog/">كتالوج التصاميم 2026</a></nav>
<nav aria-label="مدونة ماكس ديزاين"><a href="/blog/">المدونة</a>${ARTICLES.map((a) => `<a href="/blog/${a.slug}/">${esc(a.title)}</a>`).join('')}</nav>
<nav aria-label="معلومات الموقع"><a href="/contact/">تواصل معنا</a><a href="/privacy/">سياسة الخصوصية</a></nav>`;

const page = ({ url, title, desc, image, h1, crumbs, body, schema }) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#070605">
<link rel="icon" href="/img/logo.png">
<link rel="canonical" href="${ORIGIN}${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ماكس ديزاين Max Design">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${ORIGIN}${url}">
<meta property="og:image" content="${ORIGIN}/img/${image}">
<meta property="og:locale" content="ar_SA">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Montserrat:wght@600&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${THEME_HEAD}
<style>${CSS}</style>
</head>
<body>
<header class="top"><a href="/">→ الرئيسية</a><div class="r">${THEME_BTN}<a class="home" href="/"><span>MAX DESIGN</span><img src="/img/logo.png" alt="شعار ماكس ديزاين" width="34" height="34"></a></div></header>
<main>
<div class="crumb">${crumbs.map(([n, u]) => (u ? `<a href="${u}">${esc(n)}</a>` : esc(n))).join(' / ')}</div>
<h1>${esc(h1)}</h1>
${body}
<section class="cta">
<h2 style="margin-top:0">خلّنا نصمّم مساحتك</h2>
<p>ماكس ديزاين · شارع وادي الصخيرة، القادسية، الرياض. كلّمنا على الواتساب وابعت نوع المشروع والمساحة والحي.</p>
<div class="btns"><a class="btn main" href="${WA}">واتساب 0579277975</a><a class="btn" href="tel:${TEL}">اتصال</a><a class="btn" href="${MAP}" target="_blank" rel="noopener">جوجل ماب</a><a class="btn" href="${APPLE_MAP}" target="_blank" rel="noopener">خرائط آبل</a></div>
</section>
</main>
<footer>${navLinks()}<div>© ماكس ديزاين Max Design · تصميم داخلي وتنفيذ في الرياض</div></footer>
</body>
</html>
`;

const breadcrumb = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + url })) });
const business = { '@id': `${ORIGIN}/#business` };

const write = (rel, html) => {
  const f = path.join(SITE, rel, 'index.html');
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
};

const figure = (img, cap, alt) => `<figure><img src="/img/${img}" alt="${esc(alt)}" loading="lazy" width="800" height="600"><figcaption>${esc(cap)}</figcaption></figure>`;
const projectCards = (ids) => `<div class="cards">${ids.map((id) => P.find((p) => p.id === id)).filter(Boolean)
  .map((p) => `<a href="/projects/${p.id}/"><img src="/img/${p.hero}" alt="${esc(p.ar)} - ماكس ديزاين" loading="lazy"><span>${esc(p.ar)}</span></a>`).join('')}</div>`;

// ---- services ----
for (const s of SERVICES) {
  const v = s.svc || SVC[s.i];
  const url = `/services/${s.slug}/`;
  const faq = [
    ...(s.faq || []),
    [`كيف أبدأ مشروع ${v[0]} مع ماكس ديزاين؟`, 'ابعت لنا على الواتساب نوع المشروع والمساحة التقريبية والحي، ونرتب معك استشارة. بعدها نمشي على أربع مراحل: التصميم، اختيار الخامات، التنفيذ بإشراف ميداني، ثم التسليم.'],
    ['هل تقدمون تصور ثلاثي الأبعاد قبل التنفيذ؟', 'نعم، كل مشروع يمر بمرحلة الفكرة وتوزيع المساحات والتصور ثلاثي الأبعاد (3D) قبل ما يبدأ التنفيذ، عشان تشوف النتيجة وتعتمدها.'],
    ['هل تنفذون التصميم أو تصممون فقط؟', 'نغطي المشروع من التصميم لين التسليم: اختيار الخامات، المخططات الهندسية، الإشراف على التنفيذ والمقاولين، وتسليم المفتاح.'],
    ['وين مقر ماكس ديزاين؟', 'الاستوديو في شارع وادي الصخيرة، حي القادسية، الرياض، ونخدم مشاريع في الرياض والمملكة.'],
  ];
  const body = `<p class="lead">${esc(s.intro)}</p>
<div class="hero"><img src="/img/${v[4]}" alt="${esc(s.kw)} - ماكس ديزاين" width="1600" height="900"></div>
<h2>وش يشمل ${esc(v[0])}؟</h2>
<ul class="pts">${s.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
${(s.sections || []).map(([h, body]) => `<h2>${esc(h)}</h2>${Array.isArray(body) ? `<ul class="pts">${body.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(body)}</p>`}`).join('')}
${s.gallery ? `<h2>${esc(s.gallery.title)}</h2><div class="grid">${s.gallery.items.map(([img, cap, proj]) => figure(img, `${cap} · ${proj}`, `${cap} - ${proj} - تشطيب ماكس ديزاين الرياض`)).join('')}</div>` : ''}
<h2>طريقة الشغل: من المخطط لين التسليم</h2>
<ul class="pts"><li><b>التصميم:</b> الفكرة وتوزيع المساحات والتصور ثلاثي الأبعاد.</li><li><b>الخامات:</b> التشطيبات ولوحات الألوان والمود بورد لكل مساحة.</li><li><b>التنفيذ:</b> مخططات هندسية وإشراف ميداني في كل مرحلة.</li><li><b>التسليم:</b> تجربة سلسة لين تسليم المفتاح.</li></ul>
<h2>من أعمالنا</h2>
${projectCards(s.projects)}
${s.related ? `<h2>صفحات قد تهمك</h2><ul class="pts">${s.related.map(([label, href]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul>` : ''}
<h2>أسئلة شائعة</h2>
${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}`;
  write(`services/${s.slug}`, page({
    url, image: v[4], h1: s.h1,
    title: `${s.h1} | ماكس ديزاين`,
    desc: `${s.kw}: ${s.intro}`.slice(0, 158),
    crumbs: [['الرئيسية', '/'], ['خدماتنا', '/#services'], [v[0]]],
    body,
    schema: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', name: s.h1, serviceType: v[0], description: s.intro, url: ORIGIN + url, provider: business, areaServed: { '@type': 'City', name: 'Riyadh' }, image: `${ORIGIN}/img/${v[4]}` },
      { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      breadcrumb([['الرئيسية', '/'], [v[0], url]]),
    ] },
  }));
}

// ---- projects ----
for (const p of P) {
  const url = `/projects/${p.id}/`;
  const tabs = p.tabs.map((t) => `<h2>${esc(t[0])}</h2><div class="grid">${t[2].map((it) => figure(it[0], it[1], `${it[1]} - ${p.ar} - ماكس ديزاين الرياض`)).join('')}</div>`).join('\n');
  const related = SERVICES.filter((s) => s.projects.includes(p.id));
  const body = `<p class="lead">${esc(p.dAr)}</p>
<div class="facts">${p.facts.map((f) => `<span><small>${esc(f[2])}</small>${esc(f[0])}</span>`).join('')}</div>
<div class="hero"><img src="/img/${p.hero}" alt="${esc(p.ar)} - تصميم ماكس ديزاين في الرياض" width="1600" height="900"></div>
${tabs}
${related.length ? `<h2>خدمات مرتبطة</h2><ul class="pts">${related.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.h1)}</a></li>`).join('')}</ul>` : ''}`;
  const images = p.tabs.flatMap((t) => t[2].map((it) => `${ORIGIN}/img/${it[0]}`));
  write(`projects/${p.id}`, page({
    url, image: p.hero, h1: p.ar,
    title: `${p.ar} | أعمال ماكس ديزاين في الرياض`,
    desc: `${p.ar} من تصميم ماكس ديزاين: ${p.dAr}`.slice(0, 158),
    crumbs: [['الرئيسية', '/'], ['أعمالنا', '/#work'], [p.ar]],
    body,
    schema: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CreativeWork', name: p.ar, alternateName: p.en, description: p.dAr, url: ORIGIN + url, creator: business, image: images.slice(0, 20), locationCreated: { '@type': 'Place', name: 'Riyadh' } },
      breadcrumb([['الرئيسية', '/'], [p.ar, url]]),
    ] },
  }));
}

// ---- blog ----
const renderBlock = ([t, v]) => {
  if (t === 'p') return `<p>${esc(v)}</p>`;
  if (t === 'h2') return `<h2>${esc(v)}</h2>`;
  if (t === 'ul') return `<ul class="pts">${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (t === 'links') return `<h2>اقرأ وشوف أكثر</h2><ul class="pts">${v.map(([l, u]) => `<li><a href="${u}">${esc(l)}</a></li>`).join('')}</ul>`;
  throw new Error(`unknown block ${t}`);
};
const fmtDate = (d) => new Date(d).toLocaleDateString('ar-SA-u-ca-gregory', { year: 'numeric', month: 'long', day: 'numeric' });
for (const a of ARTICLES) {
  const url = `/blog/${a.slug}/`;
  if (!fs.existsSync(path.join(SITE, 'img', a.image))) throw new Error(`missing image ${a.image}`);
  const body = `<p class="crumb" style="margin-top:10px">ماكس ديزاين · ${fmtDate(a.date)}</p>
<div class="hero"><img src="/img/${a.image}" alt="${esc(a.title)}" width="1600" height="900"></div>
<article>${a.body.map(renderBlock).join('\n')}</article>
<h2>أسئلة شائعة</h2>
${a.faq.map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join('')}`;
  write(`blog/${a.slug}`, page({
    url, image: a.image, h1: a.title, title: `${a.title} | ماكس ديزاين`, desc: a.desc,
    crumbs: [['الرئيسية', '/'], ['المدونة', '/blog/'], [a.title]],
    body,
    schema: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Article', headline: a.title, description: a.desc, image: `${ORIGIN}/img/${a.image}`, datePublished: a.date, dateModified: a.date, inLanguage: 'ar', mainEntityOfPage: ORIGIN + url, author: { '@type': 'Organization', name: 'ماكس ديزاين', url: `${ORIGIN}/` }, publisher: business },
      { '@type': 'FAQPage', mainEntity: a.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) },
      breadcrumb([['الرئيسية', '/'], ['المدونة', '/blog/'], [a.title, url]]),
    ] },
  }));
}
write('blog', page({
  url: '/blog/', image: ARTICLES[0].image, h1: 'مدونة ماكس ديزاين: أفكار ونصائح التصميم الداخلي',
  title: 'مدونة التصميم الداخلي | ماكس ديزاين الرياض',
  desc: 'مقالات ماكس ديزاين عن التصميم الداخلي وتنفيذ الفلل والمجالس في الرياض: التكلفة، الستايلات، الأخطاء الشائعة، ومراحل المشروع.',
  crumbs: [['الرئيسية', '/'], ['المدونة']],
  body: `<p class="lead">نصائح عملية من فريق ماكس ديزاين تساعدك تخطط بيتك قبل ما تبدأ.</p>
<div class="cards" style="margin-top:26px">${ARTICLES.map((a) => `<a href="/blog/${a.slug}/"><img src="/img/${a.image}" alt="${esc(a.title)}" loading="lazy"><span>${esc(a.title)}</span></a>`).join('')}</div>`,
  schema: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Blog', name: 'مدونة ماكس ديزاين', url: `${ORIGIN}/blog/`, publisher: business, blogPost: ARTICLES.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: `${ORIGIN}/blog/${a.slug}/`, datePublished: a.date })) },
    breadcrumb([['الرئيسية', '/'], ['المدونة', '/blog/']]),
  ] },
}));

// ---- privacy policy (needed for Google Ads and conversion tracking) ----
const PRIVACY_UPDATED = '٦ ديسمبر ٢٠٢٦';
const MAIL = 'info@maxdesign.sa';
const mailA = `<a href="mailto:${MAIL}">${MAIL}</a>`;
const waA = `<a href="${WA}">0579277975</a>`;
write('privacy', page({
  url: '/privacy/', image: 'r-39.webp', h1: 'سياسة الخصوصية',
  title: 'سياسة الخصوصية | ماكس ديزاين',
  desc: 'سياسة خصوصية موقع ماكس ديزاين maxdesign.sa: البيانات التي نحصل عليها عند زيارتك أو تواصلك معنا، وكيف نستخدمها ونحميها، وحقوقك.',
  crumbs: [['الرئيسية', '/'], ['سياسة الخصوصية']],
  body: `<p class="crumb" style="margin-top:10px">ماكس ديزاين · آخر تحديث: ${PRIVACY_UPDATED}</p>
<article><p class="lead">نحترم خصوصيتك. توضح هذه الصفحة البيانات التي قد نحصل عليها عند زيارتك لموقع maxdesign.sa أو تواصلك معنا، وكيف نستخدمها ونحميها، وما هي حقوقك.</p>
<h2>من نحن</h2>
<p>ماكس ديزاين (Max Design) شركة تصميم داخلي وتشطيب في الرياض، المملكة العربية السعودية. العنوان: شارع وادي الصخيرة، القادسية، الرياض. للتواصل بخصوص الخصوصية: ${mailA} أو واتساب ${waA}.</p>
<h2>البيانات التي نحصل عليها</h2>
<ul class="pts">
<li><strong>بيانات تكتبها أنت:</strong> عند إرسال تفاصيل مشروعك (مثل الاسم ونوع المشروع والمساحة والحي)، تُفتح محادثة واتساب وفيها الرسالة جاهزة. هذه البيانات لا تُحفظ على الموقع، وتصلنا فقط إذا أرسلت الرسالة بنفسك.</li>
<li><strong>محادثات واتساب والمكالمات والإيميل:</strong> نحتفظ بما ترسله لنا عبر هذه القنوات، مثل رقم جوالك والصور والمخططات وتفاصيل المشروع.</li>
<li><strong>مصدر الزيارة:</strong> إذا وصلت للموقع من إعلان أو رابط، قد يضيف الموقع اسم المصدر (مثل «جوجل» أو «سناب») إلى رسالة الواتساب، حتى نعرف كيف وصلت إلينا.</li>
<li><strong>إعدادات العرض في متصفحك:</strong> يحفظ الموقع في متصفحك فقط اختيارك للغة (عربي/إنجليزي) والوضع (فاتح/داكن). هذه الإعدادات تبقى على جهازك ولا تُرسل إلينا.</li>
<li><strong>بيانات تقنية:</strong> مثل عنوان IP ونوع المتصفح والجهاز. تسجّلها تلقائيًا الجهة التي تستضيف الموقع والخدمات المستخدمة فيه، لأغراض التشغيل والأمان.</li>
</ul>
<h2>كيف نستخدم بياناتك</h2>
<ul class="pts">
<li>الرد على استفسارك وترتيب الاستشارة أو المعاينة.</li>
<li>إعداد التصميم وعرض السعر وتنفيذ المشروع ومتابعته.</li>
<li>التواصل معك بخصوص مشروعك.</li>
<li>معرفة القنوات والإعلانات التي توصل العملاء إلينا، لتحسين خدمتنا وإعلاناتنا.</li>
</ul>
<p>لا نبيع بياناتك، ولا نؤجرها لأي جهة.</p>
<h2>الإعلانات وأدوات القياس</h2>
<p>قد نعلن عبر جوجل ومنصات التواصل الاجتماعي. وقد نستخدم أدوات قياس من هذه الجهات (مثل وسم إعلانات جوجل) لمعرفة إن كانت زيارتك جاءت من إعلان، وإن كنت ضغطت على زر الواتساب أو الاتصال. هذه الأدوات قد تستخدم ملفات تعريف الارتباط (الكوكيز) أو تقنيات مشابهة، وتخضع أيضًا لسياسات خصوصية الجهات المالكة لها، مثل <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">سياسة خصوصية جوجل</a>. يمكنك التحكم في الإعلانات المخصصة من <a href="https://adssettings.google.com" target="_blank" rel="noopener">إعدادات إعلانات جوجل</a>، ويمكنك حذف الكوكيز أو منعها من إعدادات متصفحك.</p>
<h2>خدمات خارجية يستخدمها الموقع</h2>
<ul class="pts">
<li><strong>واتساب:</strong> عند الضغط على أي زر واتساب، تنتقل إلى تطبيق واتساب وتخضع لسياسة خصوصيته.</li>
<li><strong>خرائط جوجل وخرائط آبل:</strong> عند فتح موقعنا على الخريطة.</li>
<li><strong>خطوط جوجل ومكتبات برمجية عامة:</strong> يحمّلها متصفحك لعرض الموقع بشكل صحيح.</li>
<li><strong>روابط منصات التواصل:</strong> مثل إنستجرام وتيك توك، وتخضع لسياسات تلك المنصات.</li>
</ul>
<h2>مشاركة البيانات</h2>
<p>نشارك بياناتك فقط عند الحاجة لتنفيذ مشروعك، مثل مهندس أو مقاول أو مورد يعمل معنا على المشروع، وبالقدر اللازم لذلك فقط. ونشاركها كذلك إذا طلبتها جهة رسمية مختصة وفق الأنظمة المعمول بها في المملكة العربية السعودية.</p>
<h2>مدة الاحتفاظ والحماية</h2>
<p>نحتفظ ببياناتك طوال فترة التواصل أو تنفيذ المشروع، وبعدها بالقدر الذي تتطلبه الأنظمة أو المتابعة والضمان. ونتخذ إجراءات معقولة لحمايتها من الوصول غير المصرح به.</p>
<h2>حقوقك</h2>
<p>وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية، يحق لك أن تعرف كيف نستخدم بياناتك، وأن تطلب نسخة منها، أو تصحيحها، أو حذفها إذا لم تعد هناك حاجة نظامية للاحتفاظ بها. ويحق لك أيضًا أن تطلب إيقاف رسائل المتابعة. لأي طلب من هذه، راسلنا على ${mailA} أو واتساب ${waA}.</p>
<h2>تحديث هذه السياسة</h2>
<p>قد نحدّث هذه الصفحة من وقت لآخر، ويظهر تاريخ آخر تحديث في أعلاها.</p></article>`,
  schema: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'سياسة الخصوصية', url: `${ORIGIN}/privacy/`, inLanguage: 'ar', publisher: business },
    breadcrumb([['الرئيسية', '/'], ['سياسة الخصوصية', '/privacy/']]),
  ] },
}));

// ---- crawlable links on the homepage ----
const START = '<!--seo-links-->', END = '<!--/seo-links-->';
const block = `${START}<nav class="seo-links" aria-label="روابط الموقع">${navLinks()}</nav>${END}`;
let h = home;
if (h.includes(START)) h = h.slice(0, h.indexOf(START)) + block + h.slice(h.indexOf(END) + END.length);
else {
  const f = '<footer class="in">';
  if (!h.includes(f)) throw new Error('footer not found');
  h = h.replace(f, `${f}${block}`);
}
fs.writeFileSync(path.join(SITE, 'index.html'), h);

// ---- sitemap ----
const today = new Date().toISOString().slice(0, 10);
const urls = [['/', '1.0'], ...SERVICES.map((s) => [`/services/${s.slug}/`, '0.9']), ...P.map((p) => [`/projects/${p.id}/`, '0.8']), ['/catalog/', '0.8'], ['/blog/', '0.7'], ...ARTICLES.map((a) => [`/blog/${a.slug}/`, '0.7']), ['/tour/', '0.6'], ['/style/', '0.6'], ['/contact/', '0.5'], ['/privacy/', '0.3']];
fs.writeFileSync(path.join(SITE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${ORIGIN}${u}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`services: ${SERVICES.length}, projects: ${P.length}, articles: ${ARTICLES.length}, sitemap urls: ${urls.length}`);
