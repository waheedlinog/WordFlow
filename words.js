/* WordFlow - ملف الكلمات الموحد (ألماني، إنجليزي، عربي)
 * طريقة الإضافة: انزل لآخر الملف والصق أي كلمات جديدة مكان التعليق الموضح.
 */
window.WF_WORDS = window.WF_WORDS || {
  de: [],
  en: [],
  ar: []
};

// دالة مساعدة لمنع التكرار عند إضافة كلمات جديدة
window.wfAddWords = function (lang, list) {
  if (!Array.isArray(window.WF_WORDS[lang])) window.WF_WORDS[lang] = [];
  const seen = new Set(window.WF_WORDS[lang].map(w => (w.word || "").trim().toLowerCase()));
  list.forEach(item => {
    const key = (item.word || "").trim().toLowerCase();
    if (key && !seen.has(key)) {
      window.WF_WORDS[lang].push(item);
      seen.add(key);
    }
  });
};

// --------------------------------------------------
// الدفعة الأساسية (تقدر تضيف تحتها أو تلصق دفعات جديدة)
// --------------------------------------------------
window.wfAddWords("de", [
  {
    lesson: 1, level: "A1", article: "", word: "Hallo", plural: "",
    meaning: "مرحباً", note: "تحية غير رسمية",
    examples: [
      { text: "Hallo, wie geht es dir?", ar: "مرحباً، كيف حالك؟" },
      { text: "Hallo zusammen!", ar: "مرحباً جميعاً!" }
    ]
  },
  {
    lesson: 1, level: "A1", article: "", word: "Guten Morgen", plural: "",
    meaning: "صباح الخير", note: "تُقال صباحاً حتى الظهر",
    examples: [
      { text: "Guten Morgen, Herr Müller!", ar: "صباح الخير يا سيد مولر!" }
    ]
  },
  {
    lesson: 1, level: "A1", article: "", word: "Danke", plural: "",
    meaning: "شكراً", note: "شكر سريع",
    examples: [
      { text: "Danke für deine Hilfe.", ar: "شكراً لمساعدتك." }
    ]
  }
]);

window.wfAddWords("en", [
  {
    lesson: 1, level: "A1", article: "", word: "Hello", plural: "",
    meaning: "مرحباً", note: "Standard greeting",
    examples: [
      { text: "Hello, nice to meet you!", ar: "مرحباً، سعدت بلقائك!" }
    ]
  },
  {
    lesson: 1, level: "A1", article: "", word: "Thank you", plural: "",
    meaning: "شكراً لك", note: "Polite expression",
    examples: [
      { text: "Thank you for your time.", ar: "شكراً على وقتك." }
    ]
  }
]);

window.wfAddWords("ar", [
  {
    lesson: 1, level: "A1", article: "", word: "مرحباً", plural: "",
    meaning: "Hello / Hallo", note: "تحية عامة",
    examples: [
      { text: "مرحباً بك في دهب.", ar: "Welcome to Dahab." }
    ]
  }
]);

// ==================================================
// === أضف أي دفعات كلمات جديدة تحت السطر ده مباشرة ===
// ==================================================
