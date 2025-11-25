// Simple i18n translations
const translations = {
    fi: {
        'nav.home': 'KOTI',
        'nav.modelviewer': 'MODELVIEWER AR',
        'nav.vr': 'THREE.JS VR',
        'nav.models': '3D-MALLIT',
        'hero.title': 'WEBGL-DEMO',
        'hero.desc': 'Näyttää helposti interaktiivisia 3D-malleja verkossa ja AR:ssä.',
        'section.title': '3D-MALLIT',
        'card1.title': 'Lumipatsas',
        'card1.desc': 'Interaktiivinen lumipatsas-demo — 3D-näyttö ja animoitu ympäristö.',
        'card2.title': 'ModelViewer AR',
        'card2.desc': 'ModelViewer AR -demo: katso malli ja avaa AR-tilassa tuetuilla laitteilla.',
        'card3.title': 'Three.js-demo',
        'card3.desc': 'Interaktiivinen Three.js-projekti — WebGL/VR-ominaisuuksia sisältävä kohtaus.',
        'card1.long': 'Katso interaktiivinen lumipatsas, jossa yksinkertainen animoitu kohtaus ja käyttäjäohjaimet.',
        'card2.long': 'Mallin katselu ja AR-tuki: avaa malli AR-tilassa tuetuilla laitteilla.',
        'card3.long': 'Three.js-projekti, joka sisältää WebGL-tyylisiä efektejä ja VR-tuen esimerkkejä.',
        'card4.title': 'XR / VR ',
        'card4.desc': 'XR/VR-kokoelma: esimerkkejä ja kohtauksia',
        'card4.long': 'Kokoelma XR/VR-projekteja  — kokeile erilaisten laitteiden ja selainten kanssa.',
        'card5.title': 'Oma Maailma',
        'card5.desc': 'Interaktiivinen three.js-kohtaus — Oma Maailma.',
        'card5.long': 'Oma Maailma -projekti: kokeile erikoisia efektejä ja kamera-asetuksia.' ,
        'map.title': 'SIJAINTI — Metropolia',
        'btn.open': 'AVAA DEMO'
    },
    en: {
        'nav.home': 'HOME',
        'nav.modelviewer': 'MODELVIEWER AR',
        'nav.vr': 'THREE.JS VR',
        'nav.models': '3D MODELS',
        'hero.title': 'WEBGL DEMO',
        'hero.desc': 'Easily display interactive 3D models on the web & in AR.',
        'section.title': '3D MODELS',
        'card1.title': 'Snowman Demo',
        'card1.desc': 'Interactive snowman demo — 3D scene with simple animations.',
        'card2.title': 'ModelViewer AR',
        'card2.desc': 'ModelViewer AR demo — view the 3D model and open in AR on supported devices.',
        'card3.title': 'Three.js Demo',
        'card3.desc': 'Interactive Three.js scene with WebGL/VR features.',
        'card1.long': 'View the interactive snowman scene with simple animations and controls.',
        'card2.long': 'ModelViewer AR demo — open the model in AR on supported devices.',
        'card3.long': 'Three.js scene with WebGL effects and examples showing VR support.',
        'card4.title': 'XR / VR ',
        'card4.desc': 'XR/VR collection: example scenes and experiments.',
        'card4.long': 'Collection of XR/VR projects  — try on different devices and browsers.',
        'card5.title': 'Oma Maailma',
        'card5.desc': 'Interactive three.js scene — Oma Maailma.',
        'card5.long': 'Oma Maailma project: explore experimental effects and camera setups.',
        'btn.open': 'OPEN DEMO',
        'map.title': 'LOCATION — Metropolia'
    },
    ar: {
        'nav.home': 'الرئيسية',
        'nav.modelviewer': 'عارض النماذج AR',
        'nav.vr': 'ثري.جي إس VR',
        'nav.models': 'نماذج ثلاثية الأبعاد',
        'hero.title': 'عرض WEBGL',
        'hero.desc': 'عرض نماذج ثلاثية الأبعاد تفاعلية بسهولة على الويب وفي الواقع المعزز.',
        'section.title': 'نماذج 3D',
        'card1.title': 'عرض رجل ثلج',
        'card1.desc': 'عرض تفاعلي لرجل ثلج ثلاثي الأبعاد مع حركات بسيطة.',
        'card2.title': 'عارض النماذج (AR)',
        'card2.desc': 'عرض ModelViewer مع دعم الواقع المعزّز — افتح النموذج في AR على الأجهزة المدعومة.',
        'card3.title': 'مشروع Three.js',
        'card3.desc': 'مشهد تفاعلي باستخدام three.js يتضمن ميزات WebGL/VR.',
        'card1.long': 'عرض تفاعلي لرجل الثلج بمؤثرات بسيطة وتحكمات المستخدم.',
        'card2.long': 'عرض ModelViewer مع دعم الواقع المعزّز — افتح النموذج في AR على الأجهزة المدعومة.',
        'card3.long': 'مشهد Three.js يتضمن تأثيرات WebGL وأمثلة لدعم VR.',
        'card4.title': 'XR / VR ',
        'card4.desc': 'مجموعة XR/VR: مشاهد وأمثلة.',
        'card4.long': 'مجموعة مشاريع XR/VR  — جربها على أجهزة ومتصفحات مختلفة.',
        'card5.title': 'Oma Maailma',
        'card5.desc': 'مشهد تفاعلي three.js — Oma Maailma.',
        'card5.long': 'مشروع Oma Maailma: استكشف مؤثرات تجريبية وإعدادات الكاميرا.',
        'btn.open': 'افتح العرض',
        'map.title': 'الموقع — Metropolia'
    }
};

function applyTranslations(lang) {
    document.documentElement.lang = lang;
    // set direction for Arabic
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = (translations[lang] && translations[lang][key]) || translations['en'][key] || '';
        el.textContent = text;
    });
}

// Persist language in localStorage and wire language buttons
const langBtns = document.querySelectorAll('.lang-btn');
const saved = localStorage.getItem('site-lang') || 'fi';

function setActiveLang(lang) {
    localStorage.setItem('site-lang', lang);
    applyTranslations(lang);
    langBtns.forEach(btn => {
        const l = btn.getAttribute('data-lang');
        const pressed = l === lang;
        btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    });
}

setActiveLang(saved);

langBtns.forEach(btn => {
    btn.addEventListener('click', () => setActiveLang(btn.getAttribute('data-lang')));
});
