/* WordFlow - ملف القصص القصيرة (لكل اللغات) */
window.WF_STORIES = {
  de: [
    {
      id: "de-1",
      level: "A1",
      title: "Ein Morgen in Dahab",
      titleAr: "صباح في دهب",
      lines: [
        {
          text: "Guten Morgen! Ich stehe jeden Tag früh auf.",
          ar: "صباح الخير! أستيقظ مبكراً كل يوم."
        },
        {
          text: "Ich trinke eine Tasse Kaffee und gehe dann zur Arbeit.",
          ar: "أشرب فنجان قهوة ثم أذهب إلى العمل."
        },
        {
          text: "Die Arbeit im Restaurant beginnt um neun Uhr.",
          ar: "العمل في المطعم يبدأ الساعة التاسعة."
        },
        {
          text: "Am Nachmittag habe ich eine Pause am Meer.",
          ar: "في فترة ما بعد الظهر لدي استراحة بجانب البحر."
        }
      ]
    },
    {
      id: "de-2",
      level: "A2",
      title: "In der Küche",
      titleAr: "في المطبخ",
      lines: [
        {
          text: "Heute ist das Restaurant sehr voll.",
          ar: "اليوم المطعم مزدحم جداً."
        },
        {
          text: "Wir bereiten frische Pasta und leckere Soßen vor.",
          ar: "نحن نحضّر باستا طازجة وصلصات لذيذة."
        },
        {
          text: "Teamarbeit macht die Arbeit viel einfacher.",
          ar: "العمل الجماعي يجعل العمل أسهل بكثير."
        }
      ]
    }
  ],

  en: [
    {
      id: "en-1",
      level: "A1",
      title: "A Quiet Morning",
      titleAr: "صباح هادئ",
      lines: [
        {
          text: "I wake up early and open the window.",
          ar: "أستيقظ مبكراً وأفتح النافذة."
        },
        {
          text: "The weather is warm and the sea is calm.",
          ar: "الطقس دافئ والبحر هادئ."
        },
        {
          text: "After coffee, I practice ten new words.",
          ar: "بعد القهوة، أتدرّب على عشر كلمات جديدة."
        }
      ]
    }
  ],

  es: [
    {
      id: "es-1",
      level: "A1",
      title: "En la playa",
      titleAr: "على الشاطئ",
      lines: [
        {
          text: "Hola, bienvenido a Dahab.",
          ar: "مرحباً، أهلاً بك في دهب."
        },
        {
          text: "La playa es muy tranquila por la mañana.",
          ar: "الشاطئ هادئ جداً في الصباح."
        },
        {
          text: "Muchas gracias y hasta pronto.",
          ar: "شكراً جزيلاً وإلى اللقاء قريباً."
        }
      ]
    }
  ],

  ar: [
    {
      id: "ar-1",
      level: "A1",
      title: "روتين الصباح",
      titleAr: "Morning Routine",
      lines: [
        {
          text: "أبدأ يومي بشرب القهوة وقراءة بضع كلمات جديدة.",
          ar: "I start my day by drinking coffee and reading a few new words."
        },
        {
          text: "التكرار اليومي البسيط يصنع فرقاً كبيراً مع الوقت.",
          ar: "Simple daily repetition makes a big difference over time."
        }
      ]
    }
  ]
};
// دالة إضافة القصص الجديدة تلقائياً بدون تكرار
window.wfAddStories = function (lang, list) {
  window.WF_STORIES = window.WF_STORIES || { de: [], en: [], ar: [] };
  if (!Array.isArray(window.WF_STORIES[lang])) window.WF_STORIES[lang] = [];

  const arr = window.WF_STORIES[lang];
  const seen = new Set(arr.map(s => (s.id || s.title || "").trim().toLowerCase()));

  list.forEach(story => {
    const key = (story.id || story.title || "").trim().toLowerCase();
    if (!key || seen.has(key)) return;
    arr.push(story);
    seen.add(key);
  });
};

// ==================================================
// === الصق أي قصص جديدة تحت السطر ده مباشرة ===
// ==================================================
