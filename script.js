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
        'card6.title': '3D-Peli',
        'card6.desc': 'Yksinkertainen 3D-peli, jossa liikutat kuutiota ja kerää punaisia kuutioita.',
        'card6.long': 'Peli sisältää HUD-näytön, äänet, elämät, ajastimen, voittamisen ja häviämisen sekä aloitusvalikon. Liikuta kuutiota vasemmalle ja oikealle kerätäksesi putoavia punaisia kuutioita.',
        'map.title': 'SIJAINTI — Metropolia',
        'btn.open': 'AVAA DEMO',
        'footer.title': 'WebGL-Demot',
        'footer.desc': 'Tutustu interaktiivisiin 3D-malleihin ja web-kokemuksiin.',
        'footer.links': 'Pikalinkit',
        'footer.home': 'Koti',
        'footer.models': '3D-Mallit',
        'footer.location': 'Sijainti',
        'footer.follow': 'Seuraa',
        'footer.copyright': '© 2025 My 3D Web Demos. Kaikki oikeudet pidätetään.'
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
        'card6.title': '3D Game',
        'card6.desc': 'Simple 3D game where you move a cube and collect falling red cubes.',
        'card6.long': 'A game featuring HUD display, sound effects, lives, timer, win/lose conditions, and a start menu. Move your cube left and right to collect falling red cubes.',
        'btn.open': 'OPEN DEMO',
        'map.title': 'LOCATION — Metropolia',
        'footer.title': 'WebGL Demos',
        'footer.desc': 'Explore interactive 3D models and web experiences.',
        'footer.links': 'Quick Links',
        'footer.home': 'Home',
        'footer.models': '3D Models',
        'footer.location': 'Location',
        'footer.follow': 'Follow',
        'footer.copyright': '© 2025 My 3D Web Demos. All rights reserved.'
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
        'card6.title': 'لعبة ثلاثية الأبعاد',
        'card6.desc': 'لعبة ثلاثية الأبعاد بسيطة حيث تحرك مكعبًا وتجمع مكعبات حمراء تسقط.',
        'card6.long': 'لعبة تتضمن عرض واجهة المستخدم وتأثيرات صوتية وأرواح وعداد الوقت وشروط الفوز والخسارة وقائمة البداية. حرك مكعبك لليسار واليمين لجمع المكعبات الحمراء المتساقطة.',
        'btn.open': 'افتح العرض',
        'map.title': 'الموقع — Metropolia',
        'footer.title': 'عروض WebGL',
        'footer.desc': 'استكشف نماذج ثلاثية الأبعاد تفاعلية وتجارب الويب.',
        'footer.links': 'روابط سريعة',
        'footer.home': 'الرئيسية',
        'footer.models': 'نماذج ثلاثية الأبعاد',
        'footer.location': 'الموقع',
        'footer.follow': 'تابعنا',
        'footer.copyright': '© 2025 My 3D Web Demos. جميع الحقوق محفوظة.'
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

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('site-theme') || 'light';

function setTheme(theme) {
    localStorage.setItem('site-theme', theme);
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
        themeToggle.title = 'Light Mode';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙';
        themeToggle.title = 'Dark Mode';
    }
}

// Set initial theme
setTheme(savedTheme);

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('site-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
}

// Live Clock function
let clockFormat = '24h'; // Default format

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    let timeString;
    if (clockFormat === '24h') {
        timeString = `${String(hours).padStart(2, '0')}:${minutes}:${seconds}`;
    } else {
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        timeString = `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
    }
    
    const clockDisplay = document.getElementById('clock-display');
    if (clockDisplay) {
        clockDisplay.textContent = timeString;
    }
    
    // Update date
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const dateString = `${day}/${month}/${year}`;
    
    const dateDisplay = document.getElementById('date-display');
    if (dateDisplay) {
        dateDisplay.textContent = dateString;
    }
}

// Format button listeners
const format24h = document.getElementById('format-24h');
const format12h = document.getElementById('format-12h');

if (format24h && format12h) {
    format24h.addEventListener('click', () => {
        clockFormat = '24h';
        format24h.classList.add('active');
        format12h.classList.remove('active');
        updateClock();
    });

    format12h.addEventListener('click', () => {
        clockFormat = '12h';
        format12h.classList.add('active');
        format24h.classList.remove('active');
        updateClock();
    });
}

// Update clock immediately and then every second
updateClock();
setInterval(updateClock, 1000);
