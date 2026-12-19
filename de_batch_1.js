/* ============================================================================
   WordFlow - الدفعة الأولى الإضافية للغة الألمانية (de_batch_1.js)
   التركيز: الحياة اليومية والمحادثة (موزعة بين A1 / A2 / B1)
   إجمالي الكلمات الجديدة في هذه الدفعة: 30 كلمة
============================================================================ */

(function () {
  if (typeof CURRICULUM_DATA === 'undefined' || !CURRICULUM_DATA.de) return;

  const BATCH_1_DATA = [
  {
    "lessonNum": 3,
    "level": "A1",
    "words": [
      {
        "article": "die",
        "word": "Adresse",
        "plural": "die Adressen",
        "phonetic": "[aˈdʁɛsə]",
        "ar": "العنوان",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Wie ist Ihre Adresse?",
            "ar": "ما هو عنوان حضرتك؟"
          },
          {
            "text": "Ich schreibe meine Adresse auf.",
            "ar": "أكتب عنواني."
          },
          {
            "text": "Die Adressen stehen im Brief.",
            "ar": "العناوين موجودة في الرسالة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Telefonnummer",
        "plural": "die Telefonnummern",
        "phonetic": "[teleˈfoːnˌnʊmɐ]",
        "ar": "رقم الهاتف",
        "note": "مركبة من Telefon + Nummer.",
        "examples": [
          {
            "text": "Hast du meine Telefonnummer?",
            "ar": "هل لديك رقم هاتفي؟"
          },
          {
            "text": "Die Telefonnummer ist neu.",
            "ar": "رقم الهاتف جديد."
          },
          {
            "text": "Bitte gib mir deine Telefonnummer.",
            "ar": "من فضلك أعطني رقم هاتفك."
          }
        ]
      },
      {
        "article": "der",
        "word": "Name",
        "plural": "die Namen",
        "phonetic": "[ˈnaːmə]",
        "ar": "الاسم",
        "note": "في الجمع تُضاف n فقط.",
        "examples": [
          {
            "text": "Mein Name ist Wahid.",
            "ar": "اسمي وحيد."
          },
          {
            "text": "Wie ist Ihr Name?",
            "ar": "ما اسم حضرتك؟"
          },
          {
            "text": "Ich vergesse oft Namen.",
            "ar": "أنسى الأسماء كثيراً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Nachbar",
        "plural": "die Nachbarn",
        "phonetic": "[ˈnaxbaːɐ̯]",
        "ar": "الجار",
        "note": "المؤنث die Nachbarin.",
        "examples": [
          {
            "text": "Mein Nachbar ist sehr freundlich.",
            "ar": "جاري ودود جداً."
          },
          {
            "text": "Wir sprechen mit dem Nachbarn.",
            "ar": "نتحدث مع الجار."
          },
          {
            "text": "Die Nachbarn sind laut.",
            "ar": "الجيران صاخبون."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gespräch",
        "plural": "die Gespräche",
        "phonetic": "[ɡəˈʃpʁɛːç]",
        "ar": "المحادثة / الحديث",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Gespräch war sehr gut.",
            "ar": "المحادثة كانت جيدة جداً."
          },
          {
            "text": "Ich habe ein kurzes Gespräch.",
            "ar": "لدي حديث قصير."
          },
          {
            "text": "Gute Gespräche helfen immer.",
            "ar": "المحادثات الجيدة تساعد دائماً."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 5,
    "level": "A1",
    "words": [
      {
        "article": "die",
        "word": "Uhr",
        "plural": "die Uhren",
        "phonetic": "[uːɐ̯]",
        "ar": "الساعة",
        "note": "تُستخدم للوقت ولساعة اليد/الحائط.",
        "examples": [
          {
            "text": "Wie spät ist es? Es ist fünf Uhr.",
            "ar": "كم الساعة؟ إنها الخامسة."
          },
          {
            "text": "Meine Uhr ist neu.",
            "ar": "ساعتي جديدة."
          },
          {
            "text": "Die Uhren gehen vor.",
            "ar": "الساعات متقدمة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Minute",
        "plural": "die Minuten",
        "phonetic": "[miˈnuːtə]",
        "ar": "الدقيقة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Warte bitte eine Minute.",
            "ar": "انتظر دقيقة من فضلك."
          },
          {
            "text": "Der Bus kommt in zehn Minuten.",
            "ar": "الباص سيصل خلال عشر دقائق."
          },
          {
            "text": "Ich habe fünf Minuten Zeit.",
            "ar": "لدي خمس دقائق فراغ."
          }
        ]
      },
      {
        "article": "die",
        "word": "Stunde",
        "plural": "die Stunden",
        "phonetic": "[ˈʃtʊndə]",
        "ar": "الساعة (مدة زمنية)",
        "note": "تختلف عن Uhr بأنها تحسب المدة.",
        "examples": [
          {
            "text": "Die Fahrt dauert eine Stunde.",
            "ar": "الرحلة تستغرق ساعة."
          },
          {
            "text": "Ich lerne zwei Stunden Deutsch.",
            "ar": "أدرس الألمانية لساعتين."
          },
          {
            "text": "Drei Stunden sind genug.",
            "ar": "ثلاث ساعات كافية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Morgen",
        "plural": "die Morgen",
        "phonetic": "[ˈmɔʁɡn̩]",
        "ar": "الصباح",
        "note": "لاحظ الفرق بين der Morgen (الصباح) و morgen (غداً).",
        "examples": [
          {
            "text": "Am Morgen trinke ich Kaffee.",
            "ar": "في الصباح أشرب القهوة."
          },
          {
            "text": "Jeder Morgen ist neu.",
            "ar": "كل صباح جديد."
          },
          {
            "text": "Bis morgen!",
            "ar": "إلى اللقاء غداً!"
          }
        ]
      },
      {
        "article": "der",
        "word": "Abend",
        "plural": "die Abende",
        "phonetic": "[ˈaːbn̩t]",
        "ar": "المساء",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Guten Abend!",
            "ar": "مساء الخير!"
          },
          {
            "text": "Am Abend gehe ich spazieren.",
            "ar": "في المساء أذهب للتنزه."
          },
          {
            "text": "Die Abende am Meer sind ruhig.",
            "ar": "الأمسيات على البحر هادئة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 8,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Bahnhof",
        "plural": "die Bahnhöfe",
        "phonetic": "[ˈbaːnˌhoːf]",
        "ar": "محطة القطار",
        "note": "o تتحول إلى ö في الجمع.",
        "examples": [
          {
            "text": "Wo ist der Bahnhof?",
            "ar": "أين محطة القطار؟"
          },
          {
            "text": "Ich warte am Bahnhof.",
            "ar": "أنتظر في المحطة."
          },
          {
            "text": "Große Städte haben viele Bahnhöfe.",
            "ar": "المدن الكبيرة بها محطات كثيرة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Haltestelle",
        "plural": "die Haltestellen",
        "phonetic": "[ˈhaltəˌʃtɛlə]",
        "ar": "موقف الباص / الترام",
        "note": "مركبة من halten + Stelle.",
        "examples": [
          {
            "text": "Die Haltestelle ist gleich hier.",
            "ar": "موقف الباص هنا مباشرة."
          },
          {
            "text": "Ich steige an der nächsten Haltestelle aus.",
            "ar": "سأنزل في المحطة التالية."
          },
          {
            "text": "Alle Haltestellen sind gut sichtbar.",
            "ar": "كل المواقف واضحة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Ticket",
        "plural": "die Tickets",
        "phonetic": "[ˈtɪkət]",
        "ar": "التذكرة",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Ich kaufe ein Ticket online.",
            "ar": "أشتري تذكرة أونلاين."
          },
          {
            "text": "Das Ticket kostet zehn Euro.",
            "ar": "التذكرة تكلف عشرة يورو."
          },
          {
            "text": "Zeigen Sie bitte die Tickets.",
            "ar": "أروني التذاكر من فضلكم."
          }
        ]
      },
      {
        "article": "der",
        "word": "Weg",
        "plural": "die Wege",
        "phonetic": "[veːk]",
        "ar": "الطريق",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Weg zum Supermarkt ist kurz.",
            "ar": "الطريق للسوبرماركت قصير."
          },
          {
            "text": "Ich kenne den Weg.",
            "ar": "أعرف الطريق."
          },
          {
            "text": "Alle Wege führen zum Zentrum.",
            "ar": "كل الطرق تؤدي للمركز."
          }
        ]
      },
      {
        "article": "die",
        "word": "Ampel",
        "plural": "die Ampeln",
        "phonetic": "[ˈampl̩]",
        "ar": "إشارة المرور",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Ampel ist rot.",
            "ar": "الإشارة حمراء."
          },
          {
            "text": "Warte an der Ampel.",
            "ar": "انتظر عند الإشارة."
          },
          {
            "text": "In dieser Straße gibt es drei Ampeln.",
            "ar": "في هذا الشارع توجد ثلاث إشارات."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 11,
    "level": "A2",
    "words": [
      {
        "article": "die",
        "word": "Aufgabe",
        "plural": "die Aufgaben",
        "phonetic": "[ˈaʊ̯fˌɡaːbə]",
        "ar": "المهمة / الواجب",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich habe heute viele Aufgaben.",
            "ar": "لدي مهام كثيرة اليوم."
          },
          {
            "text": "Das ist eine einfache Aufgabe.",
            "ar": "هذه مهمة سهلة."
          },
          {
            "text": "Wir erledigen alle Aufgaben.",
            "ar": "ننجز كل المهام."
          }
        ]
      },
      {
        "article": "die",
        "word": "Pause",
        "plural": "die Pausen",
        "phonetic": "[ˈpaʊ̯zə]",
        "ar": "الاستراحة / البريك",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich mache um zwölf Uhr Pause.",
            "ar": "آخذ بريك الساعة الثانية عشرة."
          },
          {
            "text": "Die Pause dauert drei Stunden.",
            "ar": "الاستراحة مدتها ثلاث ساعات."
          },
          {
            "text": "Kurze Pausen sind wichtig.",
            "ar": "الاستراحات القصيرة مهمة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Kollege",
        "plural": "die Kollegen",
        "phonetic": "[kɔˈleːɡə]",
        "ar": "الزميل",
        "note": "المؤنث die Kollegin.",
        "examples": [
          {
            "text": "Mein Kollege hilft mir oft.",
            "ar": "زميلي يساعدني كثيراً."
          },
          {
            "text": "Ich trinke Kaffee mit den Kollegen.",
            "ar": "أشرب القهوة مع الزملاء."
          },
          {
            "text": "Alle Kollegen sind pünktlich.",
            "ar": "كل الزملاء في الموعد."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 12,
    "level": "A2",
    "words": [
      {
        "article": "der",
        "word": "Koffer",
        "plural": "die Koffer",
        "phonetic": "[ˈkɔfɐ]",
        "ar": "حقيبة السفر",
        "note": "لا يتغير شكلها في الجمع.",
        "examples": [
          {
            "text": "Mein Koffer ist sehr schwer.",
            "ar": "حقيبتي ثقيلة جداً."
          },
          {
            "text": "Ich packe den Koffer.",
            "ar": "أجهّز الحقيبة."
          },
          {
            "text": "Die Koffer stehen im Flur.",
            "ar": "الحقائب في الممر."
          }
        ]
      },
      {
        "article": "der",
        "word": "Flughafen",
        "plural": "die Flughäfen",
        "phonetic": "[ˈfluːkˌhaːfn̩]",
        "ar": "المطار",
        "note": "a تتحول إلى ä في الجمع.",
        "examples": [
          {
            "text": "Ich fahre zum Flughafen.",
            "ar": "أذهب إلى المطار."
          },
          {
            "text": "Der Flughafen ist sehr groß.",
            "ar": "المطار كبير جداً."
          },
          {
            "text": "Viele Flughäfen sind modern.",
            "ar": "مطارات كثيرة حديثة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Ausweis",
        "plural": "die Ausweise",
        "phonetic": "[ˈaʊ̯svaɪ̯s]",
        "ar": "الهوية / البطاقة الشخصية",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Zeigen Sie bitte Ihren Ausweis.",
            "ar": "أرني هويتك من فضلك."
          },
          {
            "text": "Ich habe meinen Ausweis dabei.",
            "ar": "معي بطاقتي."
          },
          {
            "text": "Alle Ausweise werden geprüft.",
            "ar": "كل الهويات تُفحص."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 16,
    "level": "A2",
    "words": [
      {
        "article": "die",
        "word": "Uhrzeit",
        "plural": "die Uhrzeiten",
        "phonetic": "[ˈuːɐ̯ˌt͡saɪ̯t]",
        "ar": "الوقت / الساعة المحددة",
        "note": "مركبة من Uhr + Zeit.",
        "examples": [
          {
            "text": "Welche Uhrzeit passt dir?",
            "ar": "أي وقت يناسبك؟"
          },
          {
            "text": "Sag mir bitte die Uhrzeit.",
            "ar": "أخبرني بالوقت من فضلك."
          },
          {
            "text": "Wir merken uns die Uhrzeiten.",
            "ar": "نحفظ الأوقات."
          }
        ]
      },
      {
        "article": "die",
        "word": "Antwort",
        "plural": "die Antworten",
        "phonetic": "[ˈantvɔʁt]",
        "ar": "الإجابة / الرد",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Ich warte auf deine Antwort.",
            "ar": "أنتظر ردك."
          },
          {
            "text": "Das ist die richtige Antwort.",
            "ar": "هذه هي الإجابة الصحيحة."
          },
          {
            "text": "Viele Antworten sind möglich.",
            "ar": "إجابات كثيرة ممكنة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Anruf",
        "plural": "die Anrufe",
        "phonetic": "[ˈanˌʁuːf]",
        "ar": "المكالمة الهاتفية",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Danke für deinen Anruf.",
            "ar": "شكراً على مكالمتك."
          },
          {
            "text": "Ich habe einen wichtigen Anruf.",
            "ar": "لدي مكالمة مهمة."
          },
          {
            "text": "Heute gab es viele Anrufe.",
            "ar": "اليوم كانت هناك مكالمات كثيرة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 21,
    "level": "B1",
    "words": [
      {
        "article": "die",
        "word": "Miete",
        "plural": "die Mieten",
        "phonetic": "[ˈmiːtə]",
        "ar": "الإيجار",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Miete ist diesen Monat fällig.",
            "ar": "الإيجار مستحق هذا الشهر."
          },
          {
            "text": "Wie hoch ist die Miete?",
            "ar": "كم يبلغ الإيجار؟"
          },
          {
            "text": "Die Mieten in der Stadt steigen.",
            "ar": "الإيجارات في المدينة ترتفع."
          }
        ]
      },
      {
        "article": "der",
        "word": "Vermieter",
        "plural": "die Vermieter",
        "phonetic": "[fɛɐ̯ˈmiːtɐ]",
        "ar": "المؤجر / صاحب السكن",
        "note": "المؤنث die Vermieterin.",
        "examples": [
          {
            "text": "Ich rufe meinen Vermieter an.",
            "ar": "أتصل بصاحب السكن."
          },
          {
            "text": "Der Vermieter ist sehr nett.",
            "ar": "صاحب السكن لطيف جداً."
          },
          {
            "text": "Vermieter haben auch Pflichten.",
            "ar": "للمؤجرين أيضاً واجبات."
          }
        ]
      },
      {
        "article": "die",
        "word": "Versicherung",
        "plural": "die Versicherungen",
        "phonetic": "[fɛɐ̯ˈzɪçəʁʊŋ]",
        "ar": "التأمين",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Eine Krankenversicherung ist Pflicht.",
            "ar": "التأمين الصحي إلزامي."
          },
          {
            "text": "Ich bezahle meine Versicherung.",
            "ar": "أدفع تأميني."
          },
          {
            "text": "Es gibt verschiedene Versicherungen.",
            "ar": "توجد أنواع مختلفة من التأمين."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 22,
    "level": "B1",
    "words": [
      {
        "article": "die",
        "word": "Entscheidung",
        "plural": "die Entscheidungen",
        "phonetic": "[ɛntˈʃaɪ̯dʊŋ]",
        "ar": "القرار",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Das ist eine wichtige Entscheidung.",
            "ar": "هذا قرار مهم."
          },
          {
            "text": "Ich treffe eine Entscheidung.",
            "ar": "أتخذ قراراً."
          },
          {
            "text": "Gute Entscheidungen brauchen Zeit.",
            "ar": "القرارات الجيدة تحتاج وقتاً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Grund",
        "plural": "die Gründe",
        "phonetic": "[ɡʁʊnt]",
        "ar": "السبب",
        "note": "u تتحول إلى ü في الجمع.",
        "examples": [
          {
            "text": "Was ist der Grund dafür?",
            "ar": "ما هو السبب لذلك؟"
          },
          {
            "text": "Es gibt einen guten Grund.",
            "ar": "يوجد سبب جيد."
          },
          {
            "text": "Ich habe meine Gründe.",
            "ar": "لدي أسبابي."
          }
        ]
      },
      {
        "article": "die",
        "word": "Lösung",
        "plural": "die Lösungen",
        "phonetic": "[ˈløːzʊŋ]",
        "ar": "الحل",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Wir finden eine Lösung.",
            "ar": "سنجد حلاً."
          },
          {
            "text": "Das ist die beste Lösung.",
            "ar": "هذا هو أفضل حل."
          },
          {
            "text": "Es gibt mehrere Lösungen.",
            "ar": "توجد عدة حلول."
          }
        ]
      }
    ]
  }
];

  BATCH_1_DATA.forEach(group => {
    const targetLesson = CURRICULUM_DATA.de.lessons.find(l => l.num === group.lessonNum);
    if (targetLesson && Array.isArray(targetLesson.words)) {
      targetLesson.words.push(...group.words);
    }
  });
})();
