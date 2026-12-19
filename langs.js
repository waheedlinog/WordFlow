/* ============================================================================
   WordFlow - قسم اللغات والأصوات (langs.js)
   مسؤول عن: اللغات المتاحة، اللغة الأم، الشخصيات الصوتية، والنطق الصوتي
============================================================================ */

const LANG_META = {
    de: { code: 'de', nameAr: 'الألمانية', native: 'Deutsch', flag: '🇩🇪', speechLang: 'de-DE', dir: 'ltr' },
    en: { code: 'en', nameAr: 'الإنجليزية', native: 'English', flag: '🇬🇧', speechLang: 'en-US', dir: 'ltr' },
    es: { code: 'es', nameAr: 'الإسبانية', native: 'Español', flag: '🇪🇸', speechLang: 'es-ES', dir: 'ltr' },
    ar: { code: 'ar', nameAr: 'العربية', native: 'العربية', flag: '🇪🇬', speechLang: 'ar-EG', dir: 'rtl' }
};

const VOICE_PERSONAS = [
    { id: 'male_calm',     name: 'طارق', role: 'رجل • صوت هادئ',     gender: 'male',   pitch: 0.85, rate: 0.86, icon: 'fa-user-tie' },
    { id: 'male_clear',    name: 'آدم',  role: 'رجل • واضح وسريع',   gender: 'male',   pitch: 0.96, rate: 1.00, icon: 'fa-user' },
    { id: 'female_soft',   name: 'ليلى', role: 'أنثى • صوت ناعم',    gender: 'female', pitch: 1.15, rate: 0.88, icon: 'fa-user-nurse' },
    { id: 'female_bright', name: 'سارة', role: 'أنثى • حيوي وواضح',  gender: 'female', pitch: 1.28, rate: 0.98, icon: 'fa-face-smile' }
];

// إنشاء كائن النطق الصوتي بناءً على اللغة والشخصية المختارة
function createVoiceUtterance(text, langCode, voiceId) {
    const utter = new SpeechSynthesisUtterance(text);
    const meta = LANG_META[langCode] || LANG_META.de;
    const persona = VOICE_PERSONAS.find(v => v.id === voiceId) || VOICE_PERSONAS[0];

    utter.lang = meta.speechLang;
    utter.pitch = persona.pitch;
    utter.rate = persona.rate;

    try {
        const voices = window.speechSynthesis.getVoices() || [];
        const prefix = meta.speechLang.split('-')[0].toLowerCase();
        const matching = voices.filter(v => v.lang.toLowerCase().startsWith(prefix));

        if (matching.length > 0) {
            const femaleHints = /female|woman|zira|anna|helena|hedda|katja|samantha|victoria|karen|moira|tessa|monica|paulina|laila|mariam|sara/i;
            const maleHints = /male|man|david|mark|stefan|hans|daniel|fred|alex|jorge|diego|tarik|majed/i;
            const preferred = matching.find(v =>
                persona.gender === 'female' ? femaleHints.test(v.name) : maleHints.test(v.name)
            );
            utter.voice = preferred || matching[0];
        }
    } catch (e) {}

    return utter;
}

// دالة تشغيل النطق السريعة
function speakWordFlow(text, langCode, voiceId) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
        window.speechSynthesis.cancel();
        const utter = createVoiceUtterance(text, langCode, voiceId);
        window.speechSynthesis.speak(utter);
    } catch (e) {}
}
