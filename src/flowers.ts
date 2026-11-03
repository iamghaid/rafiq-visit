export const arrangementStyles=[{id:'all',name:'كل التنسيقات',note:''},{id:'bouquet',name:'باقة مغلّفة',note:'خفيفة بالحمل ومناسبة للتقديم باليد.'},{id:'vase',name:'فازة ورد',note:'تصل جاهزة للعرض؛ انتبه للحجم ووزن الفازة.'},{id:'box',name:'بوكس ورد',note:'تنسيق ثابت داخل صندوق للإهداء.'},{id:'basket',name:'سلة ورد',note:'مساحة للورد وهدايا الضيافة.'},{id:'gift-set',name:'ورد مع هدية',note:'للشوكولاتة والضيافة واللفتات الإضافية.'},{id:'bridal',name:'مسكة عروس',note:'تُختار مع ألوان المناسبة وحجم المسكة.'}];
export const flowerFamilies=[
{id:'rose',name:'جوري',hint:'اختيار مرن؛ اللون والتغليف يغيران إحساس التنسيق.'},
{id:'spray-rose',name:'بيبي روز',hint:'أزهار صغيرة متعددة تضيف امتلاء للتنسيق.'},
{id:'tulip',name:'توليب',hint:'خطوط بسيطة وشكل واضح، جميل في الباقة والفازة.'},
{id:'hydrangea',name:'هيدرينجيا',hint:'رؤوس ممتلئة لمن يحب التنسيق الكثيف.'},
{id:'orchid',name:'أوركيد',hint:'شكل مختلف يبرز في التنسيقات الطويلة.'},
{id:'lily',name:'ليليوم',hint:'زهرة بارزة؛ اسأل عن الروائح إذا كان الشخص يتضايق منها.'},
{id:'sunflower',name:'دوّار الشمس',hint:'حجم واضح وأصفر دافئ للاحتفال.'},
{id:'chrysanthemum',name:'أقحوان',hint:'تفاصيل كثيرة وشكل ممتلئ في الباقات المختلطة.'},
{id:'carnation',name:'قرنفل',hint:'بتلات متعرجة تضيف ملمسًا ناعمًا.'},
{id:'gerbera',name:'جيربيرا',hint:'أزهار دائرية وألوان واضحة للفتة مرحة.'},
{id:'peony',name:'بيوني',hint:'بتلات كثيفة؛ اسأل المتجر عن توفره الموسمي.'},
{id:'alstroemeria',name:'ألستروميريا',hint:'تفاصيل ملونة تناسب مزج أكثر من نوع.'},
{id:'babys-breath',name:'جيبسوفيلا',hint:'حبات صغيرة تضيف خفة حول الزهور الأساسية.'},
{id:'eucalyptus',name:'يوكاليبتوس',hint:'أوراق خضراء تكمّل التكوين، وليست زهرة أساسية.'},
{id:'mixed',name:'ورد مختلط',hint:'أكثر من نوع لمن يحب التنوع والملمس.'},
];
export const toneOptions=[{id:'all',name:'كل الألوان',color:'linear-gradient(45deg,#f2d178,#d8abc2,#b0bdd4)'},{id:'white',name:'أبيض',color:'#f1ece0'},{id:'pink',name:'وردي',color:'#dba6b5'},{id:'red',name:'أحمر',color:'#a93f54'},{id:'yellow',name:'أصفر',color:'#edcc6b'},{id:'purple',name:'بنفسجي',color:'#b09bc4'},{id:'orange',name:'برتقالي',color:'#e2a179'}];
export const styleName=(id?:string)=>arrangementStyles.find(s=>s.id===id)?.name||'هدية';
export const flowerName=(id:string)=>flowerFamilies.find(s=>s.id===id)?.name||({delphinium:'دلفينيوم',snapdragon:'أنف العجل',ruscus:'روسكس',monstera:'مونستيرا',seasonal:'ورد موسمي','casablanca-lily':'ليليوم كازابلانكا','spray rose':'بيبي روز'} as Record<string,string>)[id]||id;
