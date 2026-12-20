/* WordFlow - ملف الكلمات الموحد (توزيع تلقائي: 25 كلمة كحد أقصى لكل درس) */
window.WF_WORDS = window.WF_WORDS || { de: [], en: [], ar: [] };
window.WF_LESSONS = window.WF_LESSONS || { de: [], en: [], ar: [] };

window.WF_WORDS_PER_LESSON = 25;

// دالة إضافة الكلمات مع منع التكرار والتوزيع التلقائي على الدروس
window.wfAddWords = function (lang, list) {
  if (!Array.isArray(window.WF_WORDS[lang])) window.WF_WORDS[lang] = [];
  if (!Array.isArray(window.WF_LESSONS[lang])) window.WF_LESSONS[lang] = [];

  const wordsArr = window.WF_WORDS[lang];
  const seen = new Set(wordsArr.map(w => (w.word || "").trim().toLowerCase()));

  list.forEach(item => {
    const key = (item.word || "").trim().toLowerCase();
    if (!key || seen.has(key)) return;

    // حساب رقم الدرس تلقائياً (كل 25 كلمة = درس جديد)
    const nextLessonNum = Math.floor(wordsArr.length / window.WF_WORDS_PER_LESSON) + 1;
    item.lesson = nextLessonNum;
    if (!item.level) item.level = "A1";

    wordsArr.push(item);
    seen.add(key);

    // إنشاء الدرس تلقائياً في قائمة الدروس لو مش موجود
    if (!window.WF_LESSONS[lang].some(l => l.num === nextLessonNum)) {
      window.WF_LESSONS[lang].push({
        num: nextLessonNum,
        level: item.level,
        title: `الدرس ${nextLessonNum}`
      });
    }
  });
};

// --------------------------------------------------
// الدفعة الأساسية
// --------------------------------------------------
window.wfAddWords("de", [
  {
    level: "A1", article: "", word: "Hallo", plural: "",
    meaning: "مرحباً", note: "تحية غير رسمية",
    examples: [
      { text: "Hallo, wie geht es dir?", ar: "مرحباً، كيف حالك؟" },
      { text: "Hallo zusammen!", ar: "مرحباً جميعاً!" }
    ]
  },
  {
    level: "A1", article: "", word: "Guten Morgen", plural: "",
    meaning: "صباح الخير", note: "تُقال صباحاً",
    examples: [
      { text: "Guten Morgen, Herr Müller!", ar: "صباح الخير يا سيد مولر!" }
    ]
  },
  {
    level: "A1", article: "", word: "Danke", plural: "",
    meaning: "شكراً", note: "شكر سريع",
    examples: [
      { text: "Danke für deine Hilfe.", ar: "شكراً لمساعدتك." }
    ]
  }
]);

window.wfAddWords("en", [
  {
    level: "A1", article: "", word: "Hello", plural: "",
    meaning: "مرحباً", note: "Standard greeting",
    examples: [
      { text: "Hello, nice to meet you!", ar: "مرحباً، سعدت بلقائك!" }
    ]
  },
  {
    level: "A1", article: "", word: "Thank you", plural: "",
    meaning: "شكراً لك", note: "Polite expression",
    examples: [
      { text: "Thank you for your time.", ar: "شكراً على وقتك." }
    ]
  }
]);

window.wfAddWords("ar", [
  {
    level: "A1", article: "", word: "مرحباً", plural: "",
    meaning: "Hello / Hallo", note: "تحية عامة",
    examples: [
      { text: "مرحباً بك في دهب.", ar: "Welcome to Dahab." }
    ]
  }
]);

// ==================================================
// === الصق أي دفعات كلمات جديدة تحت السطر ده مباشرة ===
// ==================================================
