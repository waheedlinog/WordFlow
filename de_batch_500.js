/* ============================================================================
   WordFlow - دفعة الـ 500 كلمة ألمانية جديدة (de_batch_500.js)
   إجمالي الكلمات الفريدة في الملف: 497 كلمة
   موزعة على الدروس 1..30 (A1 / A2 / B1) وتُضاف تلقائياً بدون مسح القديم
============================================================================ */

(function () {
  if (typeof CURRICULUM_DATA === 'undefined' || !CURRICULUM_DATA.de) return;

  const BATCH_500_DATA = [
  {
    "lessonNum": 1,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Flur",
        "plural": "die Flure",
        "phonetic": "",
        "ar": "الممر / الصالة",
        "note": "ممر المدخل.",
        "examples": [
          {
            "text": "Der Flur ist hell.",
            "ar": "الممر مضيء."
          }
        ]
      },
      {
        "article": "die",
        "word": "Treppe",
        "plural": "die Treppen",
        "phonetic": "",
        "ar": "السلم / الدرج",
        "note": "صعود ونزول.",
        "examples": [
          {
            "text": "Ich nehme die Treppe.",
            "ar": "آخذ السلم."
          }
        ]
      },
      {
        "article": "der",
        "word": "Aufzug",
        "plural": "die Aufzüge",
        "phonetic": "",
        "ar": "المصعد / الأسانسير",
        "note": "مرادف: der Lift.",
        "examples": [
          {
            "text": "Der Aufzug ist kaputt.",
            "ar": "المصعد معطل."
          }
        ]
      },
      {
        "article": "der",
        "word": "Balkon",
        "plural": "die Balkone",
        "phonetic": "",
        "ar": "البلكونة / الشرفة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Wir sitzen auf dem Balkon.",
            "ar": "نجلس في البلكونة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Garten",
        "plural": "die Gärten",
        "phonetic": "",
        "ar": "الحديقة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Der Garten ist grün.",
            "ar": "الحديقة خضراء."
          }
        ]
      },
      {
        "article": "die",
        "word": "Wand",
        "plural": "die Wände",
        "phonetic": "",
        "ar": "الحائط / الجدار",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Die Wand ist weiß.",
            "ar": "الحائط أبيض."
          }
        ]
      },
      {
        "article": "die",
        "word": "Decke",
        "plural": "die Decken",
        "phonetic": "",
        "ar": "السقف / البطانية",
        "note": "لها معنيان.",
        "examples": [
          {
            "text": "Die Decke ist warm.",
            "ar": "البطانية دافئة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Boden",
        "plural": "die Böden",
        "phonetic": "",
        "ar": "الأرضية",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Der Boden ist sauber.",
            "ar": "الأرضية نظيفة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Fenster",
        "plural": "die Fenster",
        "phonetic": "",
        "ar": "النافذة / الشباك",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Öffne bitte das Fenster.",
            "ar": "افتح الشباك من فضلك."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tür",
        "plural": "die Türen",
        "phonetic": "",
        "ar": "الباب",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Schließ bitte die Tür.",
            "ar": "أغلق الباب من فضلك."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schlüssel",
        "plural": "die Schlüssel",
        "phonetic": "",
        "ar": "المفتاح",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Wo ist mein Schlüssel?",
            "ar": "أين مفتاحي؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Schloss",
        "plural": "die Schlösser",
        "phonetic": "",
        "ar": "القفل / القصر",
        "note": "لها معنيان.",
        "examples": [
          {
            "text": "Das Schloss klemmt.",
            "ar": "القفل عالق."
          }
        ]
      },
      {
        "article": "die",
        "word": "Lampe",
        "plural": "die Lampen",
        "phonetic": "",
        "ar": "المصباح / اللمبة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Mach die Lampe an.",
            "ar": "أشعل المصباح."
          }
        ]
      },
      {
        "article": "das",
        "word": "Licht",
        "plural": "die Lichter",
        "phonetic": "",
        "ar": "الضوء / النور",
        "note": "تُجمع بإضافة er.",
        "examples": [
          {
            "text": "Das Licht ist aus.",
            "ar": "النور مطفأ."
          }
        ]
      },
      {
        "article": "der",
        "word": "Stuhl",
        "plural": "die Stühle",
        "phonetic": "",
        "ar": "الكرسي",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Der Stuhl ist bequem.",
            "ar": "الكرسي مريح."
          }
        ]
      },
      {
        "article": "der",
        "word": "Tisch",
        "plural": "die Tische",
        "phonetic": "",
        "ar": "الطاولة / الترابيزة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Essen steht auf dem Tisch.",
            "ar": "الطعام على الطاولة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Sofa",
        "plural": "die Sofas",
        "phonetic": "",
        "ar": "الكنبة / الأريكة",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Ich liege auf dem Sofa.",
            "ar": "أستلقي على الكنبة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 2,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Schrank",
        "plural": "die Schränke",
        "phonetic": "",
        "ar": "الدولاب / الخزانة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Die Kleidung ist im Schrank.",
            "ar": "الملابس في الدولاب."
          }
        ]
      },
      {
        "article": "das",
        "word": "Regal",
        "plural": "die Regale",
        "phonetic": "",
        "ar": "الرف",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Die Bücher stehen im Regal.",
            "ar": "الكتب على الرف."
          }
        ]
      },
      {
        "article": "der",
        "word": "Spiegel",
        "plural": "die Spiegel",
        "phonetic": "",
        "ar": "المرآة",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Der Spiegel hängt im Bad.",
            "ar": "المرآة معلقة في الحمام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Teppich",
        "plural": "die Teppiche",
        "phonetic": "",
        "ar": "السجادة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Teppich ist weich.",
            "ar": "السجادة ناعمة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Kissen",
        "plural": "die Kissen",
        "phonetic": "",
        "ar": "الوسادة / المخدة",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Ich brauche ein Kissen.",
            "ar": "أحتاج وسادة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Bad",
        "plural": "die Bäder",
        "phonetic": "",
        "ar": "الحمام",
        "note": "اختصار Badezimmer.",
        "examples": [
          {
            "text": "Das Bad ist besetzt.",
            "ar": "الحمام مشغول."
          }
        ]
      },
      {
        "article": "die",
        "word": "Dusche",
        "plural": "die Duschen",
        "phonetic": "",
        "ar": "الدش",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Dusche ist heiß.",
            "ar": "الدش ساخن."
          }
        ]
      },
      {
        "article": "die",
        "word": "Wanne",
        "plural": "die Wannen",
        "phonetic": "",
        "ar": "البانيو",
        "note": "Badewanne.",
        "examples": [
          {
            "text": "Ich bade in der Wanne.",
            "ar": "أستحم في البانيو."
          }
        ]
      },
      {
        "article": "die",
        "word": "Toilette",
        "plural": "die Toiletten",
        "phonetic": "",
        "ar": "المرحاض / التواليت",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Wo ist die Toilette?",
            "ar": "أين التواليت؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Handtuch",
        "plural": "die Handtücher",
        "phonetic": "",
        "ar": "المنشفة / الفوطة",
        "note": "مركبة من Hand + Tuch.",
        "examples": [
          {
            "text": "Gib mir ein Handtuch.",
            "ar": "أعطني فوطة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Seife",
        "plural": "die Seifen",
        "phonetic": "",
        "ar": "الصابون",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Seife riecht gut.",
            "ar": "الصابون رائحته طيبة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Zahnbürste",
        "plural": "die Zahnbürsten",
        "phonetic": "",
        "ar": "فرشاة الأسنان",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Meine Zahnbürste ist blau.",
            "ar": "فرشاة أسناني زرقاء."
          }
        ]
      },
      {
        "article": "die",
        "word": "Zahnpasta",
        "plural": "die Zahnpasten",
        "phonetic": "",
        "ar": "معجون الأسنان",
        "note": "غالباً مفرد.",
        "examples": [
          {
            "text": "Wir brauchen Zahnpasta.",
            "ar": "نحتاج معجون أسنان."
          }
        ]
      },
      {
        "article": "der",
        "word": "Kühlschrank",
        "plural": "die Kühlschränke",
        "phonetic": "",
        "ar": "الثلاجة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Die Milch ist im Kühlschrank.",
            "ar": "الحليب في الثلاجة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Herd",
        "plural": "die Herde",
        "phonetic": "",
        "ar": "البوتاجاز / الموقد",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Herd ist noch heiß.",
            "ar": "البوتاجاز ما زال ساخناً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Backofen",
        "plural": "die Backöfen",
        "phonetic": "",
        "ar": "الفرن",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Der Kuchen ist im Backofen.",
            "ar": "الكعكة في الفرن."
          }
        ]
      },
      {
        "article": "die",
        "word": "Waschmaschine",
        "plural": "die Waschmaschinen",
        "phonetic": "",
        "ar": "الغسالة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Waschmaschine läuft.",
            "ar": "الغسالة تعمل."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 3,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Staubsauger",
        "plural": "die Staubsauger",
        "phonetic": "",
        "ar": "المكنسة الكهربائية",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Ich hole den Staubsauger.",
            "ar": "أحضر المكنسة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Müll",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "القمامة / الزبالة",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ich bringe den Müll raus.",
            "ar": "أخرج القمامة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Eimer",
        "plural": "die Eimer",
        "phonetic": "",
        "ar": "الدلو / الجردل",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Der Eimer ist voll.",
            "ar": "الدلو ممتلئ."
          }
        ]
      },
      {
        "article": "die",
        "word": "Nachbarschaft",
        "plural": "die Nachbarschaften",
        "phonetic": "",
        "ar": "الحي / الجيرة",
        "note": "تنتهي بـ -schaft مؤنثة.",
        "examples": [
          {
            "text": "Die Nachbarschaft ist ruhig.",
            "ar": "الحي هادئ."
          }
        ]
      },
      {
        "article": "der",
        "word": "Keller",
        "plural": "die Keller",
        "phonetic": "",
        "ar": "القبو / البدروم",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Das Fahrrad steht im Keller.",
            "ar": "الدراجة في القبو."
          }
        ]
      },
      {
        "article": "das",
        "word": "Dach",
        "plural": "die Dächer",
        "phonetic": "",
        "ar": "السطح / السقف الخارجي",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Das Dach ist neu.",
            "ar": "السطح جديد."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gemüse",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الخضروات",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Ich esse gern Gemüse.",
            "ar": "أحب أكل الخضروات."
          }
        ]
      },
      {
        "article": "das",
        "word": "Obst",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الفاكهة",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Frisches Obst ist gesund.",
            "ar": "الفاكهة الطازجة صحية."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tomate",
        "plural": "die Tomaten",
        "phonetic": "",
        "ar": "الطماطم",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Tomate ist reif.",
            "ar": "الطماطم ناضجة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Gurke",
        "plural": "die Gurken",
        "phonetic": "",
        "ar": "الخيار",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Salat mit Gurke.",
            "ar": "سلطة بالخيار."
          }
        ]
      },
      {
        "article": "die",
        "word": "Zwiebel",
        "plural": "die Zwiebeln",
        "phonetic": "",
        "ar": "البصل",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich schneide die Zwiebel.",
            "ar": "أقطع البصل."
          }
        ]
      },
      {
        "article": "der",
        "word": "Knoblauch",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الثوم",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Das Essen hat Knoblauch.",
            "ar": "الطعام فيه ثوم."
          }
        ]
      },
      {
        "article": "die",
        "word": "Kartoffel",
        "plural": "die Kartoffeln",
        "phonetic": "",
        "ar": "البطاطس",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich koche Kartoffeln.",
            "ar": "أطبخ البطاطس."
          }
        ]
      },
      {
        "article": "die",
        "word": "Karotte",
        "plural": "die Karotten",
        "phonetic": "",
        "ar": "الجزر",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Karotten sind gesund.",
            "ar": "الجزر صحي."
          }
        ]
      },
      {
        "article": "der",
        "word": "Salat",
        "plural": "die Salate",
        "phonetic": "",
        "ar": "السلطة / الخس",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ein frischer Salat.",
            "ar": "سلطة طازجة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Reis",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الأرز",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Reis mit Hähnchen.",
            "ar": "أرز مع دجاج."
          }
        ]
      },
      {
        "article": "die",
        "word": "Nudel",
        "plural": "die Nudeln",
        "phonetic": "",
        "ar": "المكرونة",
        "note": "غالباً في الجمع.",
        "examples": [
          {
            "text": "Italienische Nudeln.",
            "ar": "مكرونة إيطالية."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 4,
    "level": "A1",
    "words": [
      {
        "article": "das",
        "word": "Fleisch",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "اللحم",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Ich brate das Fleisch.",
            "ar": "أشوي اللحم."
          }
        ]
      },
      {
        "article": "das",
        "word": "Hähnchen",
        "plural": "die Hähnchen",
        "phonetic": "",
        "ar": "الدجاج",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Ein gegrilltes Hähnchen.",
            "ar": "دجاجة مشوية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Fisch",
        "plural": "die Fische",
        "phonetic": "",
        "ar": "السمك",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Wir essen frischen Fisch.",
            "ar": "نأكل سمكاً طازجاً."
          }
        ]
      },
      {
        "article": "die",
        "word": "Suppe",
        "plural": "die Suppen",
        "phonetic": "",
        "ar": "الشوربة / الحساء",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Suppe ist heiß.",
            "ar": "الشوربة ساخنة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Soße",
        "plural": "die Soßen",
        "phonetic": "",
        "ar": "الصلصة / الصوص",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Soße schmeckt gut.",
            "ar": "الصوص لذيذ."
          }
        ]
      },
      {
        "article": "das",
        "word": "Öl",
        "plural": "die Öle",
        "phonetic": "",
        "ar": "الزيت",
        "note": "Olivenöl زيت زيتون.",
        "examples": [
          {
            "text": "Ich brauche etwas Öl.",
            "ar": "أحتاج قليلاً من الزيت."
          }
        ]
      },
      {
        "article": "das",
        "word": "Salz",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الملح",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Zu viel Salz ist nicht gut.",
            "ar": "الملح الكثير ليس جيداً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Pfeffer",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الفلفل الأسود",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Gib Pfeffer dazu.",
            "ar": "أضف فلفلاً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Zucker",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "السكر",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Kaffee ohne Zucker.",
            "ar": "قهوة بدون سكر."
          }
        ]
      },
      {
        "article": "die",
        "word": "Butter",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الزبدة",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Brot mit Butter.",
            "ar": "خبز بالزبدة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Honig",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "العسل",
        "note": "مفرد غالباً.",
        "examples": [
          {
            "text": "Tee mit Honig.",
            "ar": "شاي بالعسل."
          }
        ]
      },
      {
        "article": "die",
        "word": "Marmelade",
        "plural": "die Marmeladen",
        "phonetic": "",
        "ar": "المربى",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich mag Marmelade.",
            "ar": "أحب المربى."
          }
        ]
      },
      {
        "article": "der",
        "word": "Kuchen",
        "plural": "die Kuchen",
        "phonetic": "",
        "ar": "الكعكة / الكيك",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Der Kuchen ist süß.",
            "ar": "الكعكة حلوة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Eis",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الآيس كريم / الثلج",
        "note": "لها معنيان.",
        "examples": [
          {
            "text": "Ein Eis, bitte.",
            "ar": "آيس كريم من فضلك."
          }
        ]
      },
      {
        "article": "die",
        "word": "Schokolade",
        "plural": "die Schokoladen",
        "phonetic": "",
        "ar": "الشوكولاتة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Sie liebt Schokolade.",
            "ar": "هي تحب الشوكولاتة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Banane",
        "plural": "die Bananen",
        "phonetic": "",
        "ar": "الموز",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine Banane zum Frühstück.",
            "ar": "موزة للإفطار."
          }
        ]
      },
      {
        "article": "die",
        "word": "Orange",
        "plural": "die Orangen",
        "phonetic": "",
        "ar": "البرتقال",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Orangensaft ist frisch.",
            "ar": "عصير البرتقال طازج."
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
        "word": "Zitrone",
        "plural": "die Zitronen",
        "phonetic": "",
        "ar": "الليمون",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Wasser mit Zitrone.",
            "ar": "ماء بالليمون."
          }
        ]
      },
      {
        "article": "der",
        "word": "Saft",
        "plural": "die Säfte",
        "phonetic": "",
        "ar": "العصير",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ich trinke Apfelsaft.",
            "ar": "أشرب عصير تفاح."
          }
        ]
      },
      {
        "article": "das",
        "word": "Frühstück",
        "plural": "die Frühstücke",
        "phonetic": "",
        "ar": "الإفطار",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Frühstück ist fertig.",
            "ar": "الإفطار جاهز."
          }
        ]
      },
      {
        "article": "das",
        "word": "Mittagessen",
        "plural": "die Mittagessen",
        "phonetic": "",
        "ar": "الغداء",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Was gibt es zum Mittagessen?",
            "ar": "ماذا يوجد للغداء؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Abendessen",
        "plural": "die Abendessen",
        "phonetic": "",
        "ar": "العشاء",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Wir treffen uns zum Abendessen.",
            "ar": "نلتقي للعشاء."
          }
        ]
      },
      {
        "article": "die",
        "word": "Flasche",
        "plural": "die Flaschen",
        "phonetic": "",
        "ar": "الزجاجة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine Flasche Wasser.",
            "ar": "زجاجة ماء."
          }
        ]
      },
      {
        "article": "das",
        "word": "Glas",
        "plural": "die Gläser",
        "phonetic": "",
        "ar": "الكوب الزجاجي",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Das Glas ist leer.",
            "ar": "الكوب فارغ."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tasse",
        "plural": "die Tassen",
        "phonetic": "",
        "ar": "الفنجان",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine Tasse Kaffee.",
            "ar": "فنجان قهوة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Löffel",
        "plural": "die Löffel",
        "phonetic": "",
        "ar": "الملعقة",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Ich brauche einen Löffel.",
            "ar": "أحتاج ملعقة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Topf",
        "plural": "die Töpfe",
        "phonetic": "",
        "ar": "الحلة / القدر",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Das Wasser kocht im Topf.",
            "ar": "الماء يغلي في الحلة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Pfanne",
        "plural": "die Pfannen",
        "phonetic": "",
        "ar": "الطاسة / المقلاة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Pfanne ist heiß.",
            "ar": "الطاسة ساخنة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Geschmack",
        "plural": "die Geschmäcker",
        "phonetic": "",
        "ar": "الطعم / الذوق",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ein toller Geschmack.",
            "ar": "طعم رائع."
          }
        ]
      },
      {
        "article": "der",
        "word": "Hunger",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الجوع",
        "note": "Ich habe Hunger.",
        "examples": [
          {
            "text": "Ich habe großen Hunger.",
            "ar": "أنا جائع جداً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Durst",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "العطش",
        "note": "Ich habe Durst.",
        "examples": [
          {
            "text": "Hast du Durst?",
            "ar": "هل أنت عطشان؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Rezept",
        "plural": "die Rezepte",
        "phonetic": "",
        "ar": "الوصفة / الروشتة",
        "note": "للطبخ وللطبيب.",
        "examples": [
          {
            "text": "Ich brauche das Rezept.",
            "ar": "أحتاج الوصفة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Bestellung",
        "plural": "die Bestellungen",
        "phonetic": "",
        "ar": "الطلب (أوردر)",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Die Bestellung kommt gleich.",
            "ar": "الطلب سيصل حالاً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Trinkgeld",
        "plural": "die Trinkgelder",
        "phonetic": "",
        "ar": "البقشيش",
        "note": "في المطاعم.",
        "examples": [
          {
            "text": "Ich gebe gern Trinkgeld.",
            "ar": "أعطي بقشيشاً بسرور."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 6,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Platz",
        "plural": "die Plätze",
        "phonetic": "",
        "ar": "الميدان / المكان",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Der Platz ist voll.",
            "ar": "الميدان مزدحم."
          }
        ]
      },
      {
        "article": "die",
        "word": "Brücke",
        "plural": "die Brücken",
        "phonetic": "",
        "ar": "الكوبري / الجسر",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Wir gehen über die Brücke.",
            "ar": "نعبر الكوبري."
          }
        ]
      },
      {
        "article": "die",
        "word": "Ecke",
        "plural": "die Ecken",
        "phonetic": "",
        "ar": "الزاوية / الناصية",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "An der Ecke rechts.",
            "ar": "على الناصية يميناً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Auto",
        "plural": "die Autos",
        "phonetic": "",
        "ar": "السيارة",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Mein Auto ist neu.",
            "ar": "سيارتي جديدة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Fahrrad",
        "plural": "die Fahrräder",
        "phonetic": "",
        "ar": "الدراجة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ich fahre Fahrrad.",
            "ar": "أركب الدراجة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Taxi",
        "plural": "die Taxis",
        "phonetic": "",
        "ar": "التاكسي",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Wir rufen ein Taxi.",
            "ar": "نطلب تاكسي."
          }
        ]
      },
      {
        "article": "das",
        "word": "Flugzeug",
        "plural": "die Flugzeuge",
        "phonetic": "",
        "ar": "الطائرة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Flugzeug startet.",
            "ar": "الطائرة تقلع."
          }
        ]
      },
      {
        "article": "das",
        "word": "Schiff",
        "plural": "die Schiffe",
        "phonetic": "",
        "ar": "السفينة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Schiff fährt los.",
            "ar": "السفينة تتحرك."
          }
        ]
      },
      {
        "article": "der",
        "word": "Hafen",
        "plural": "die Häfen",
        "phonetic": "",
        "ar": "الميناء",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Der Hafen ist nah.",
            "ar": "الميناء قريب."
          }
        ]
      },
      {
        "article": "die",
        "word": "U-Bahn",
        "plural": "die U-Bahnen",
        "phonetic": "",
        "ar": "المترو",
        "note": "Untergrundbahn.",
        "examples": [
          {
            "text": "Die U-Bahn ist schnell.",
            "ar": "المترو سريع."
          }
        ]
      },
      {
        "article": "die",
        "word": "Straßenbahn",
        "plural": "die Straßenbahnen",
        "phonetic": "",
        "ar": "الترام",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Ich nehme die Straßenbahn.",
            "ar": "آخذ الترام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Fahrplan",
        "plural": "die Fahrpläne",
        "phonetic": "",
        "ar": "جدول المواعيد",
        "note": "للمواصلات.",
        "examples": [
          {
            "text": "Ich schaue in den Fahrplan.",
            "ar": "أنظر في جدول المواعيد."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gleis",
        "plural": "die Gleise",
        "phonetic": "",
        "ar": "رصيف القطار",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Zug fährt auf Gleis vier.",
            "ar": "القطار على رصيف أربعة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Abfahrt",
        "plural": "die Abfahrten",
        "phonetic": "",
        "ar": "المغادرة / التحرك",
        "note": "عكسها Ankunft.",
        "examples": [
          {
            "text": "Die Abfahrt ist um acht.",
            "ar": "المغادرة الثامنة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Ankunft",
        "plural": "die Ankünfte",
        "phonetic": "",
        "ar": "الوصول",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Die Ankunft ist pünktlich.",
            "ar": "الوصول في الموعد."
          }
        ]
      },
      {
        "article": "die",
        "word": "Verspätung",
        "plural": "die Verspätungen",
        "phonetic": "",
        "ar": "التأخير",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Der Zug hat Verspätung.",
            "ar": "القطار متأخر."
          }
        ]
      },
      {
        "article": "der",
        "word": "Anschluss",
        "plural": "die Anschlüsse",
        "phonetic": "",
        "ar": "التحويلة / التوصيل",
        "note": "للمواصلات.",
        "examples": [
          {
            "text": "Ich verpasse den Anschluss.",
            "ar": "فاتتني التحويلة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 7,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Pass",
        "plural": "die Pässe",
        "phonetic": "",
        "ar": "جواز السفر",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Hast du deinen Pass?",
            "ar": "هل معك جواز سفرك؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Visum",
        "plural": "die Visa",
        "phonetic": "",
        "ar": "التأشيرة / الفيزا",
        "note": "جمع لاتيني.",
        "examples": [
          {
            "text": "Ich brauche ein Visum.",
            "ar": "أحتاج تأشيرة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Flug",
        "plural": "die Flüge",
        "phonetic": "",
        "ar": "الرحلة الجوية",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Der Flug war ruhig.",
            "ar": "الرحلة كانت هادئة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gepäck",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الأمتعة / الحقائب",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Wo ist mein Gepäck?",
            "ar": "أين أمتعتي؟"
          }
        ]
      },
      {
        "article": "der",
        "word": "Rucksack",
        "plural": "die Rucksäcke",
        "phonetic": "",
        "ar": "حقيبة الظهر",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Mein Rucksack ist leicht.",
            "ar": "حقيبتي خفيفة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tasche",
        "plural": "die Taschen",
        "phonetic": "",
        "ar": "الحقيبة / الجيب",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Tasche ist schwer.",
            "ar": "الحقيبة ثقيلة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Eingang",
        "plural": "die Eingänge",
        "phonetic": "",
        "ar": "المدخل",
        "note": "عكسها Ausgang.",
        "examples": [
          {
            "text": "Dort ist der Eingang.",
            "ar": "هناك المدخل."
          }
        ]
      },
      {
        "article": "der",
        "word": "Ausgang",
        "plural": "die Ausgänge",
        "phonetic": "",
        "ar": "المخرج",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Wo ist der Ausgang?",
            "ar": "أين المخرج؟"
          }
        ]
      },
      {
        "article": "die",
        "word": "Richtung",
        "plural": "die Richtungen",
        "phonetic": "",
        "ar": "الاتجاه",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "In welche Richtung?",
            "ar": "في أي اتجاه؟"
          }
        ]
      },
      {
        "article": "die",
        "word": "Entfernung",
        "plural": "die Entfernungen",
        "phonetic": "",
        "ar": "المسافة",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Die Entfernung ist weit.",
            "ar": "المسافة بعيدة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Kreuzung",
        "plural": "die Kreuzungen",
        "phonetic": "",
        "ar": "التقاطع",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Links an der Kreuzung.",
            "ar": "يساراً عند التقاطع."
          }
        ]
      },
      {
        "article": "der",
        "word": "Parkplatz",
        "plural": "die Parkplätze",
        "phonetic": "",
        "ar": "موقف السيارات",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Hier gibt es einen Parkplatz.",
            "ar": "هنا يوجد موقف سيارات."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tankstelle",
        "plural": "die Tankstellen",
        "phonetic": "",
        "ar": "محطة البنزين",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Wir fahren zur Tankstelle.",
            "ar": "نذهب لمحطة البنزين."
          }
        ]
      },
      {
        "article": "der",
        "word": "Verkehr",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "المرور / الزحام",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Heute ist viel Verkehr.",
            "ar": "اليوم يوجد زحام كثير."
          }
        ]
      },
      {
        "article": "der",
        "word": "Stau",
        "plural": "die Staus",
        "phonetic": "",
        "ar": "الزحمة المرورية",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Wir stehen im Stau.",
            "ar": "نحن عالقون في الزحام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Unfall",
        "plural": "die Unfälle",
        "phonetic": "",
        "ar": "الحادث",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ein kleiner Unfall.",
            "ar": "حادث بسيط."
          }
        ]
      },
      {
        "article": "die",
        "word": "Polizei",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الشرطة",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ruf die Polizei!",
            "ar": "اتصل بالشرطة!"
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
        "word": "Park",
        "plural": "die Parks",
        "phonetic": "",
        "ar": "المنتزه / الحديقة العامة",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Wir laufen im Park.",
            "ar": "نمشي في المنتزه."
          }
        ]
      },
      {
        "article": "das",
        "word": "Zentrum",
        "plural": "die Zentren",
        "phonetic": "",
        "ar": "المركز / وسط البلد",
        "note": "تُجمع بـ en.",
        "examples": [
          {
            "text": "Ich bin im Zentrum.",
            "ar": "أنا في وسط البلد."
          }
        ]
      },
      {
        "article": "die",
        "word": "Post",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "البريد",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ich gehe zur Post.",
            "ar": "أذهب إلى البريد."
          }
        ]
      },
      {
        "article": "die",
        "word": "Bank",
        "plural": "die Banken",
        "phonetic": "",
        "ar": "البنك / المقعد",
        "note": "تُجمع Bänke للمقعد.",
        "examples": [
          {
            "text": "Die Bank ist offen.",
            "ar": "البنك مفتوح."
          }
        ]
      },
      {
        "article": "die",
        "word": "Apotheke",
        "plural": "die Apotheken",
        "phonetic": "",
        "ar": "الصيدلية",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Medikamente aus der Apotheke.",
            "ar": "أدوية من الصيدلية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Supermarkt",
        "plural": "die Supermärkte",
        "phonetic": "",
        "ar": "السوبرماركت",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ich kaufe im Supermarkt ein.",
            "ar": "أشتري من السوبرماركت."
          }
        ]
      },
      {
        "article": "die",
        "word": "Bäckerei",
        "plural": "die Bäckereien",
        "phonetic": "",
        "ar": "المخبز",
        "note": "تنتهي بـ -ei مؤنثة.",
        "examples": [
          {
            "text": "Frisches Brot aus der Bäckerei.",
            "ar": "خبز طازج من المخبز."
          }
        ]
      },
      {
        "article": "das",
        "word": "Kino",
        "plural": "die Kinos",
        "phonetic": "",
        "ar": "السينما",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Wir gehen ins Kino.",
            "ar": "نذهب إلى السينما."
          }
        ]
      },
      {
        "article": "das",
        "word": "Museum",
        "plural": "die Museen",
        "phonetic": "",
        "ar": "المتحف",
        "note": "جمع خاص.",
        "examples": [
          {
            "text": "Das Museum ist interessant.",
            "ar": "المتحف ممتع."
          }
        ]
      },
      {
        "article": "die",
        "word": "Kirche",
        "plural": "die Kirchen",
        "phonetic": "",
        "ar": "الكنيسة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine alte Kirche.",
            "ar": "كنيسة قديمة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Moschee",
        "plural": "die Moscheen",
        "phonetic": "",
        "ar": "المسجد",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Moschee ist groß.",
            "ar": "المسجد كبير."
          }
        ]
      },
      {
        "article": "das",
        "word": "Büro",
        "plural": "die Büros",
        "phonetic": "",
        "ar": "المكتب",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Ich arbeite im Büro.",
            "ar": "أعمل في المكتب."
          }
        ]
      },
      {
        "article": "die",
        "word": "Firma",
        "plural": "die Firmen",
        "phonetic": "",
        "ar": "الشركة",
        "note": "جمع خاص.",
        "examples": [
          {
            "text": "Die Firma ist international.",
            "ar": "الشركة دولية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Betrieb",
        "plural": "die Betriebe",
        "phonetic": "",
        "ar": "المؤسسة / المصنع",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ein großer Betrieb.",
            "ar": "مؤسسة كبيرة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Stelle",
        "plural": "die Stellen",
        "phonetic": "",
        "ar": "الوظيفة / المكان",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich suche eine neue Stelle.",
            "ar": "أبحث عن وظيفة جديدة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gehalt",
        "plural": "die Gehälter",
        "phonetic": "",
        "ar": "الراتب",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Das Gehalt ist gut.",
            "ar": "الراتب جيد."
          }
        ]
      },
      {
        "article": "der",
        "word": "Lohn",
        "plural": "die Löhne",
        "phonetic": "",
        "ar": "الأجر",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Der Lohn kommt pünktlich.",
            "ar": "الأجر يصل في موعده."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 9,
    "level": "A1",
    "words": [
      {
        "article": "die",
        "word": "Schicht",
        "plural": "die Schichten",
        "phonetic": "",
        "ar": "الوردية / الشيفت",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Ich habe heute Frühschicht.",
            "ar": "لدي شيفت صباحي اليوم."
          }
        ]
      },
      {
        "article": "die",
        "word": "Überstunde",
        "plural": "die Überstunden",
        "phonetic": "",
        "ar": "ساعة العمل الإضافي",
        "note": "غالباً في الجمع.",
        "examples": [
          {
            "text": "Ich mache Überstunden.",
            "ar": "أعمل ساعات إضافية."
          }
        ]
      },
      {
        "article": "die",
        "word": "Besprechung",
        "plural": "die Besprechungen",
        "phonetic": "",
        "ar": "الاجتماع",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Die Besprechung beginnt gleich.",
            "ar": "الاجتماع يبدأ حالاً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Kunde",
        "plural": "die Kunden",
        "phonetic": "",
        "ar": "العميل / الزبون",
        "note": "المؤنث die Kundin.",
        "examples": [
          {
            "text": "Der Kunde hat recht.",
            "ar": "العميل على حق."
          }
        ]
      },
      {
        "article": "der",
        "word": "Erfolg",
        "plural": "die Erfolge",
        "phonetic": "",
        "ar": "النجاح",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Viel Erfolg!",
            "ar": "بالتوفيق!"
          }
        ]
      },
      {
        "article": "der",
        "word": "Fehler",
        "plural": "die Fehler",
        "phonetic": "",
        "ar": "الخطأ",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Jeder macht Fehler.",
            "ar": "الكل يخطئ."
          }
        ]
      },
      {
        "article": "der",
        "word": "Plan",
        "plural": "die Pläne",
        "phonetic": "",
        "ar": "الخطة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Hast du einen Plan?",
            "ar": "هل لديك خطة؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Projekt",
        "plural": "die Projekte",
        "phonetic": "",
        "ar": "المشروع",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Projekt ist fertig.",
            "ar": "المشروع جاهز."
          }
        ]
      },
      {
        "article": "die",
        "word": "Idee",
        "plural": "die Ideen",
        "phonetic": "",
        "ar": "الفكرة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine gute Idee!",
            "ar": "فكرة جيدة!"
          }
        ]
      },
      {
        "article": "die",
        "word": "Frage",
        "plural": "die Fragen",
        "phonetic": "",
        "ar": "السؤال",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich habe eine Frage.",
            "ar": "لدي سؤال."
          }
        ]
      },
      {
        "article": "die",
        "word": "Erklärung",
        "plural": "die Erklärungen",
        "phonetic": "",
        "ar": "الشرح / التوضيح",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Danke für die Erklärung.",
            "ar": "شكراً على الشرح."
          }
        ]
      },
      {
        "article": "das",
        "word": "Beispiel",
        "plural": "die Beispiele",
        "phonetic": "",
        "ar": "المثال",
        "note": "zum Beispiel = مثلاً.",
        "examples": [
          {
            "text": "Gib mir ein Beispiel.",
            "ar": "أعطني مثالاً."
          }
        ]
      },
      {
        "article": "die",
        "word": "Schule",
        "plural": "die Schulen",
        "phonetic": "",
        "ar": "المدرسة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Schule beginnt um acht.",
            "ar": "المدرسة تبدأ الثامنة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Universität",
        "plural": "die Universitäten",
        "phonetic": "",
        "ar": "الجامعة",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Sie studiert an der Universität.",
            "ar": "هي تدرس بالجامعة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Lehrer",
        "plural": "die Lehrer",
        "phonetic": "",
        "ar": "المعلم / الأستاذ",
        "note": "المؤنث die Lehrerin.",
        "examples": [
          {
            "text": "Der Lehrer erklärt gut.",
            "ar": "المعلم يشرح جيداً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schüler",
        "plural": "die Schüler",
        "phonetic": "",
        "ar": "التلميذ",
        "note": "المؤنث die Schülerin.",
        "examples": [
          {
            "text": "Die Schüler lernen fleißig.",
            "ar": "التلاميذ يتعلمون بجد."
          }
        ]
      },
      {
        "article": "der",
        "word": "Student",
        "plural": "die Studenten",
        "phonetic": "",
        "ar": "الطالب الجامعي",
        "note": "المؤنث die Studentin.",
        "examples": [
          {
            "text": "Er ist Student.",
            "ar": "هو طالب جامعي."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 10,
    "level": "A1",
    "words": [
      {
        "article": "der",
        "word": "Unterricht",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الحصة / الدرس",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Der Unterricht macht Spaß.",
            "ar": "الحصة ممتعة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Hausaufgabe",
        "plural": "die Hausaufgaben",
        "phonetic": "",
        "ar": "الواجب المنزلي",
        "note": "غالباً في الجمع.",
        "examples": [
          {
            "text": "Ich mache meine Hausaufgaben.",
            "ar": "أعمل واجبي."
          }
        ]
      },
      {
        "article": "das",
        "word": "Buch",
        "plural": "die Bücher",
        "phonetic": "",
        "ar": "الكتاب",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Ich lese ein Buch.",
            "ar": "أقرأ كتاباً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Heft",
        "plural": "die Hefte",
        "phonetic": "",
        "ar": "الكراسة / الدفتر",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Schreib es ins Heft.",
            "ar": "اكتبه في الدفتر."
          }
        ]
      },
      {
        "article": "der",
        "word": "Stift",
        "plural": "die Stifte",
        "phonetic": "",
        "ar": "القلم",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Hast du einen Stift?",
            "ar": "هل معك قلم؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Wörterbuch",
        "plural": "die Wörterbücher",
        "phonetic": "",
        "ar": "القاموس",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Ich benutze ein Wörterbuch.",
            "ar": "أستخدم قاموساً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Wort",
        "plural": "die Wörter",
        "phonetic": "",
        "ar": "الكلمة",
        "note": "Worte للمعاني.",
        "examples": [
          {
            "text": "Ein neues Wort.",
            "ar": "كلمة جديدة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Satz",
        "plural": "die Sätze",
        "phonetic": "",
        "ar": "الجملة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Bilden Sie einen Satz.",
            "ar": "كوّن جملة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Sprache",
        "plural": "die Sprachen",
        "phonetic": "",
        "ar": "اللغة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Deutsch ist eine schöne Sprache.",
            "ar": "الألمانية لغة جميلة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Seite",
        "plural": "die Seiten",
        "phonetic": "",
        "ar": "الصفحة / الجانب",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Lies Seite zehn.",
            "ar": "اقرأ صفحة عشرة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Brief",
        "plural": "die Briefe",
        "phonetic": "",
        "ar": "الرسالة / الخطاب",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ich schreibe einen Brief.",
            "ar": "أكتب رسالة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Unterschrift",
        "plural": "die Unterschriften",
        "phonetic": "",
        "ar": "التوقيع",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Hier fehlt Ihre Unterschrift.",
            "ar": "هنا ينقص توقيعك."
          }
        ]
      },
      {
        "article": "das",
        "word": "Datum",
        "plural": "die Daten",
        "phonetic": "",
        "ar": "التاريخ",
        "note": "جمع خاص.",
        "examples": [
          {
            "text": "Welches Datum ist heute?",
            "ar": "ما تاريخ اليوم؟"
          }
        ]
      },
      {
        "article": "der",
        "word": "Kalender",
        "plural": "die Kalender",
        "phonetic": "",
        "ar": "التقويم / النتيجة",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Schau in den Kalender.",
            "ar": "انظر في التقويم."
          }
        ]
      },
      {
        "article": "der",
        "word": "Mittag",
        "plural": "die Mittage",
        "phonetic": "",
        "ar": "الظهيرة / الظهر",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Zu Mittag essen.",
            "ar": "الأكل ظهراً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Nachmittag",
        "plural": "die Nachmittage",
        "phonetic": "",
        "ar": "بعد الظهر",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Am Nachmittag habe ich Zeit.",
            "ar": "بعد الظهر لدي وقت."
          }
        ]
      },
      {
        "article": "die",
        "word": "Nacht",
        "plural": "die Nächte",
        "phonetic": "",
        "ar": "الليل",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Gute Nacht!",
            "ar": "تصبح على خير!"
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
        "word": "Sekunde",
        "plural": "die Sekunden",
        "phonetic": "",
        "ar": "الثانية",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Nur eine Sekunde!",
            "ar": "ثانية واحدة فقط!"
          }
        ]
      },
      {
        "article": "das",
        "word": "Wochenende",
        "plural": "die Wochenenden",
        "phonetic": "",
        "ar": "عطلة نهاية الأسبوع",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Schönes Wochenende!",
            "ar": "عطلة نهاية أسبوع سعيدة!"
          }
        ]
      },
      {
        "article": "der",
        "word": "Feiertag",
        "plural": "die Feiertage",
        "phonetic": "",
        "ar": "يوم العيد / الإجازة الرسمية",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Morgen ist Feiertag.",
            "ar": "غداً عطلة رسمية."
          }
        ]
      },
      {
        "article": "die",
        "word": "Zukunft",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "المستقبل",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ich plane meine Zukunft.",
            "ar": "أخطط لمستقبلي."
          }
        ]
      },
      {
        "article": "die",
        "word": "Vergangenheit",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الماضي",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Lass die Vergangenheit ruhen.",
            "ar": "اترك الماضي."
          }
        ]
      },
      {
        "article": "der",
        "word": "Körper",
        "plural": "die Körper",
        "phonetic": "",
        "ar": "الجسم",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Der Körper braucht Ruhe.",
            "ar": "الجسم يحتاج راحة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gesicht",
        "plural": "die Gesichter",
        "phonetic": "",
        "ar": "الوجه",
        "note": "تُجمع بإضافة er.",
        "examples": [
          {
            "text": "Ich wasche mein Gesicht.",
            "ar": "أغسل وجهي."
          }
        ]
      },
      {
        "article": "das",
        "word": "Auge",
        "plural": "die Augen",
        "phonetic": "",
        "ar": "العين",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Meine Augen sind müde.",
            "ar": "عيناي متعبتان."
          }
        ]
      },
      {
        "article": "das",
        "word": "Ohr",
        "plural": "die Ohren",
        "phonetic": "",
        "ar": "الأذن",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Mein Ohr tut weh.",
            "ar": "أذني تؤلمني."
          }
        ]
      },
      {
        "article": "die",
        "word": "Nase",
        "plural": "die Nasen",
        "phonetic": "",
        "ar": "الأنف",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich habe eine kalte Nase.",
            "ar": "أنفي بارد."
          }
        ]
      },
      {
        "article": "der",
        "word": "Mund",
        "plural": "die Münder",
        "phonetic": "",
        "ar": "الفم",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Mach den Mund auf.",
            "ar": "افتح فمك."
          }
        ]
      },
      {
        "article": "der",
        "word": "Zahn",
        "plural": "die Zähne",
        "phonetic": "",
        "ar": "السن / الضرس",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ich putze meine Zähne.",
            "ar": "أغسل أسناني."
          }
        ]
      },
      {
        "article": "der",
        "word": "Hals",
        "plural": "die Hälse",
        "phonetic": "",
        "ar": "الحلق / الرقبة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Mein Hals schmerzt.",
            "ar": "حلقي يؤلمني."
          }
        ]
      },
      {
        "article": "die",
        "word": "Schulter",
        "plural": "die Schultern",
        "phonetic": "",
        "ar": "الكتف",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Meine Schulter ist verspannt.",
            "ar": "كتفي مشدود."
          }
        ]
      },
      {
        "article": "der",
        "word": "Rücken",
        "plural": "die Rücken",
        "phonetic": "",
        "ar": "الظهر",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Rückenschmerzen sind unangenehm.",
            "ar": "ألم الظهر مزعج."
          }
        ]
      },
      {
        "article": "der",
        "word": "Arm",
        "plural": "die Arme",
        "phonetic": "",
        "ar": "الذراع",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Mein Arm tut weh.",
            "ar": "ذراعي تؤلمني."
          }
        ]
      },
      {
        "article": "der",
        "word": "Finger",
        "plural": "die Finger",
        "phonetic": "",
        "ar": "الإصبع",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Ich habe zehn Finger.",
            "ar": "لدي عشرة أصابع."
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
        "article": "das",
        "word": "Bein",
        "plural": "die Beine",
        "phonetic": "",
        "ar": "الساق / الرجل",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Mein Bein ist müde.",
            "ar": "ساقي متعبة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Fuß",
        "plural": "die Füße",
        "phonetic": "",
        "ar": "القدم",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Ich gehe zu Fuß.",
            "ar": "أذهب سيراً على الأقدام."
          }
        ]
      },
      {
        "article": "das",
        "word": "Herz",
        "plural": "die Herzen",
        "phonetic": "",
        "ar": "القلب",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Mein Herz schlägt schnell.",
            "ar": "قلبي ينبض بسرعة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Bauch",
        "plural": "die Bäuche",
        "phonetic": "",
        "ar": "البطن",
        "note": "au تتحول إلى äu.",
        "examples": [
          {
            "text": "Ich habe Bauchschmerzen.",
            "ar": "لدي ألم في البطن."
          }
        ]
      },
      {
        "article": "die",
        "word": "Haut",
        "plural": "die Häute",
        "phonetic": "",
        "ar": "الجلد / البشرة",
        "note": "au تتحول إلى äu.",
        "examples": [
          {
            "text": "Die Haut ist trocken.",
            "ar": "البشرة جافة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Blut",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الدم",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Blut ist rot.",
            "ar": "الدم أحمر."
          }
        ]
      },
      {
        "article": "die",
        "word": "Krankheit",
        "plural": "die Krankheiten",
        "phonetic": "",
        "ar": "المرض",
        "note": "تنتهي بـ -heit مؤنثة.",
        "examples": [
          {
            "text": "Eine leichte Krankheit.",
            "ar": "مرض بسيط."
          }
        ]
      },
      {
        "article": "das",
        "word": "Fieber",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الحمى / السخونية",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Das Kind hat Fieber.",
            "ar": "الطفل لديه حمى."
          }
        ]
      },
      {
        "article": "der",
        "word": "Husten",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "السعال / الكحة",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ich habe starken Husten.",
            "ar": "لدي كحة شديدة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schnupfen",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الزكام / البرد",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Er hat Schnupfen.",
            "ar": "لديه زكام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schmerz",
        "plural": "die Schmerzen",
        "phonetic": "",
        "ar": "الألم",
        "note": "غالباً في الجمع.",
        "examples": [
          {
            "text": "Ich habe Schmerzen.",
            "ar": "لدي ألم."
          }
        ]
      },
      {
        "article": "das",
        "word": "Medikament",
        "plural": "die Medikamente",
        "phonetic": "",
        "ar": "الدواء",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Nimm das Medikament.",
            "ar": "تناول الدواء."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tablette",
        "plural": "die Tabletten",
        "phonetic": "",
        "ar": "الحبة / القرص",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine Tablette am Tag.",
            "ar": "قرص واحد يومياً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Krankenhaus",
        "plural": "die Krankenhäuser",
        "phonetic": "",
        "ar": "المستشفى",
        "note": "au تتحول إلى äu.",
        "examples": [
          {
            "text": "Er liegt im Krankenhaus.",
            "ar": "هو في المستشفى."
          }
        ]
      },
      {
        "article": "die",
        "word": "Gesundheit",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الصحة",
        "note": "تُقال أيضاً عند العطس.",
        "examples": [
          {
            "text": "Gesundheit ist wichtig.",
            "ar": "الصحة مهمة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Massage",
        "plural": "die Massagen",
        "phonetic": "",
        "ar": "المساج / التدليك",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine gute Massage entspannt.",
            "ar": "المساج الجيد يريح."
          }
        ]
      },
      {
        "article": "die",
        "word": "Entspannung",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الاسترخاء",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Ich brauche Entspannung.",
            "ar": "أحتاج استرخاء."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 13,
    "level": "A2",
    "words": [
      {
        "article": "der",
        "word": "Schlaf",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "النوم",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Guter Schlaf ist nötig.",
            "ar": "النوم الجيد ضروري."
          }
        ]
      },
      {
        "article": "der",
        "word": "Traum",
        "plural": "die Träume",
        "phonetic": "",
        "ar": "الحلم",
        "note": "au تتحول إلى äu.",
        "examples": [
          {
            "text": "Ich hatte einen schönen Traum.",
            "ar": "حلمت حلماً جميلاً."
          }
        ]
      },
      {
        "article": "der",
        "word": "Wind",
        "plural": "die Winde",
        "phonetic": "",
        "ar": "الرياح",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Wind ist stark.",
            "ar": "الرياح قوية."
          }
        ]
      },
      {
        "article": "die",
        "word": "Wolke",
        "plural": "die Wolken",
        "phonetic": "",
        "ar": "السحابة / الغيمة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Viele Wolken am Himmel.",
            "ar": "سحب كثيرة في السماء."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schnee",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الثلج",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Im Winter gibt es Schnee.",
            "ar": "في الشتاء يوجد ثلج."
          }
        ]
      },
      {
        "article": "der",
        "word": "Himmel",
        "plural": "die Himmel",
        "phonetic": "",
        "ar": "السماء",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Der Himmel ist blau.",
            "ar": "السماء زرقاء."
          }
        ]
      },
      {
        "article": "das",
        "word": "Meer",
        "plural": "die Meere",
        "phonetic": "",
        "ar": "البحر",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Das Meer in Dahab ist klar.",
            "ar": "البحر في دهب صافٍ."
          }
        ]
      },
      {
        "article": "der",
        "word": "Strand",
        "plural": "die Strände",
        "phonetic": "",
        "ar": "الشاطئ",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Wir gehen an den Strand.",
            "ar": "نذهب للشاطئ."
          }
        ]
      },
      {
        "article": "der",
        "word": "Berg",
        "plural": "die Berge",
        "phonetic": "",
        "ar": "الجبل",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Die Berge sind hoch.",
            "ar": "الجبال عالية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Wald",
        "plural": "die Wälder",
        "phonetic": "",
        "ar": "الغابة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Wir wandern im Wald.",
            "ar": "نتنزه في الغابة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Baum",
        "plural": "die Bäume",
        "phonetic": "",
        "ar": "الشجرة",
        "note": "au تتحول إلى äu.",
        "examples": [
          {
            "text": "Ein alter Baum.",
            "ar": "شجرة قديمة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Blume",
        "plural": "die Blumen",
        "phonetic": "",
        "ar": "الزهرة / الوردة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Blumen sind bunt.",
            "ar": "الزهور ملونة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Frühling",
        "plural": "die Frühlinge",
        "phonetic": "",
        "ar": "الربيع",
        "note": "der للـفصول.",
        "examples": [
          {
            "text": "Im Frühling wird es warm.",
            "ar": "في الربيع يدفأ الجو."
          }
        ]
      },
      {
        "article": "der",
        "word": "Sommer",
        "plural": "die Sommer",
        "phonetic": "",
        "ar": "الصيف",
        "note": "der للفصول.",
        "examples": [
          {
            "text": "Der Sommer ist heiß.",
            "ar": "الصيف حار."
          }
        ]
      },
      {
        "article": "der",
        "word": "Herbst",
        "plural": "die Herbste",
        "phonetic": "",
        "ar": "الخريف",
        "note": "der للفصول.",
        "examples": [
          {
            "text": "Im Herbst fallen die Blätter.",
            "ar": "في الخريف تتساقط الأوراق."
          }
        ]
      },
      {
        "article": "der",
        "word": "Winter",
        "plural": "die Winter",
        "phonetic": "",
        "ar": "الشتاء",
        "note": "der للفصول.",
        "examples": [
          {
            "text": "Der Winter ist kalt.",
            "ar": "الشتاء بارد."
          }
        ]
      },
      {
        "article": "",
        "word": "machen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يفعل / يصنع",
        "note": "فعل أساسي جداً.",
        "examples": [
          {
            "text": "Was machst du heute?",
            "ar": "ماذا تفعل اليوم؟"
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 14,
    "level": "A2",
    "words": [
      {
        "article": "",
        "word": "tun",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يفعل",
        "note": "schade / weh tun.",
        "examples": [
          {
            "text": "Das tut mir leid.",
            "ar": "أنا آسف لذلك."
          }
        ]
      },
      {
        "article": "",
        "word": "gehen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يذهب (مشياً)",
        "note": "Perfekt: ist gegangen.",
        "examples": [
          {
            "text": "Ich gehe nach Hause.",
            "ar": "أذهب إلى البيت."
          }
        ]
      },
      {
        "article": "",
        "word": "kommen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يأتي",
        "note": "Perfekt: ist gekommen.",
        "examples": [
          {
            "text": "Komm bitte rein.",
            "ar": "تفضل بالدخول."
          }
        ]
      },
      {
        "article": "",
        "word": "fahren",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يسافر / يقود",
        "note": "بوسيلة مواصلات.",
        "examples": [
          {
            "text": "Wir fahren nach Kairo.",
            "ar": "نسافر للقاهرة."
          }
        ]
      },
      {
        "article": "",
        "word": "fliegen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يطير / يسافر بالطائرة",
        "note": "Perfekt: ist geflogen.",
        "examples": [
          {
            "text": "Ich fliege nach Berlin.",
            "ar": "أسافر بالطائرة لبرلين."
          }
        ]
      },
      {
        "article": "",
        "word": "bleiben",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يبقى / يمكث",
        "note": "Perfekt: ist geblieben.",
        "examples": [
          {
            "text": "Ich bleibe zu Hause.",
            "ar": "أبقى في المنزل."
          }
        ]
      },
      {
        "article": "",
        "word": "wohnen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يسكن",
        "note": "للإقامة الدائمة.",
        "examples": [
          {
            "text": "Ich wohne in Dahab.",
            "ar": "أسكن في دهب."
          }
        ]
      },
      {
        "article": "",
        "word": "leben",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يعيش",
        "note": "للحياة عموماً.",
        "examples": [
          {
            "text": "Das Leben ist schön.",
            "ar": "الحياة جميلة."
          }
        ]
      },
      {
        "article": "",
        "word": "arbeiten",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يعمل",
        "note": "Perfekt: hat gearbeitet.",
        "examples": [
          {
            "text": "Ich arbeite jeden Tag.",
            "ar": "أعمل كل يوم."
          }
        ]
      },
      {
        "article": "",
        "word": "lernen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يتعلم / يذاكر",
        "note": "Perfekt: hat gelernt.",
        "examples": [
          {
            "text": "Ich lerne Deutsch.",
            "ar": "أتعلم الألمانية."
          }
        ]
      },
      {
        "article": "",
        "word": "studieren",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يدرس بالجامعة",
        "note": "Perfekt: hat studiert.",
        "examples": [
          {
            "text": "Sie studiert Medizin.",
            "ar": "هي تدرس الطب."
          }
        ]
      },
      {
        "article": "",
        "word": "sprechen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يتحدث",
        "note": "du sprichst.",
        "examples": [
          {
            "text": "Sprichst du Deutsch?",
            "ar": "هل تتحدث الألمانية؟"
          }
        ]
      },
      {
        "article": "",
        "word": "sagen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يقول",
        "note": "Perfekt: hat gesagt.",
        "examples": [
          {
            "text": "Was hast du gesagt?",
            "ar": "ماذا قلت؟"
          }
        ]
      },
      {
        "article": "",
        "word": "fragen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يسأل",
        "note": "Perfekt: hat gefragt.",
        "examples": [
          {
            "text": "Darf ich etwas fragen?",
            "ar": "هل يمكنني أن أسأل شيئاً؟"
          }
        ]
      },
      {
        "article": "",
        "word": "antworten",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يجيب / يرد",
        "note": "Perfekt: hat geantwortet.",
        "examples": [
          {
            "text": "Bitte antworte schnell.",
            "ar": "أجب بسرعة من فضلك."
          }
        ]
      },
      {
        "article": "",
        "word": "verstehen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يفهم",
        "note": "Perfekt: hat verstanden.",
        "examples": [
          {
            "text": "Ich verstehe das gut.",
            "ar": "أفهم هذا جيداً."
          }
        ]
      },
      {
        "article": "",
        "word": "wissen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يعرف (معلومة)",
        "note": "ich weiß.",
        "examples": [
          {
            "text": "Ich weiß es nicht.",
            "ar": "لا أعرف."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 15,
    "level": "A2",
    "words": [
      {
        "article": "",
        "word": "kennen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يعرف (شخص/مكان)",
        "note": "Perfekt: hat gekannt.",
        "examples": [
          {
            "text": "Ich kenne ihn.",
            "ar": "أنا أعرفه."
          }
        ]
      },
      {
        "article": "",
        "word": "glauben",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يعتقد / يصدق",
        "note": "Perfekt: hat geglaubt.",
        "examples": [
          {
            "text": "Ich glaube ja.",
            "ar": "أعتقد نعم."
          }
        ]
      },
      {
        "article": "",
        "word": "denken",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يفكر",
        "note": "Perfekt: hat gedacht.",
        "examples": [
          {
            "text": "Ich denke oft daran.",
            "ar": "أفكر في ذلك كثيراً."
          }
        ]
      },
      {
        "article": "",
        "word": "finden",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يجد / يرى أن",
        "note": "Perfekt: hat gefunden.",
        "examples": [
          {
            "text": "Ich finde das super.",
            "ar": "أجد هذا رائعاً."
          }
        ]
      },
      {
        "article": "",
        "word": "suchen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يبحث عن",
        "note": "مع Akkusativ.",
        "examples": [
          {
            "text": "Ich suche meinen Schlüssel.",
            "ar": "أبحث عن مفتاحي."
          }
        ]
      },
      {
        "article": "",
        "word": "sehen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يرى",
        "note": "du siehst.",
        "examples": [
          {
            "text": "Ich sehe dich.",
            "ar": "أراك."
          }
        ]
      },
      {
        "article": "",
        "word": "hören",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يسمع",
        "note": "Perfekt: hat gehört.",
        "examples": [
          {
            "text": "Ich höre Musik.",
            "ar": "أسمع موسيقى."
          }
        ]
      },
      {
        "article": "",
        "word": "lesen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يقرأ",
        "note": "du liest.",
        "examples": [
          {
            "text": "Ich lese gern.",
            "ar": "أحب القراءة."
          }
        ]
      },
      {
        "article": "",
        "word": "schreiben",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يكتب",
        "note": "Perfekt: hat geschrieben.",
        "examples": [
          {
            "text": "Ich schreibe eine E-Mail.",
            "ar": "أكتب بريداً إلكترونياً."
          }
        ]
      },
      {
        "article": "",
        "word": "essen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يأكل",
        "note": "du isst.",
        "examples": [
          {
            "text": "Wir essen zusammen.",
            "ar": "نأكل معاً."
          }
        ]
      },
      {
        "article": "",
        "word": "trinken",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يشرب",
        "note": "Perfekt: hat getrunken.",
        "examples": [
          {
            "text": "Ich trinke Tee.",
            "ar": "أشرب الشاي."
          }
        ]
      },
      {
        "article": "",
        "word": "kochen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يطبخ",
        "note": "Perfekt: hat gekocht.",
        "examples": [
          {
            "text": "Ich koche gern italienisch.",
            "ar": "أحب الطبخ الإيطالي."
          }
        ]
      },
      {
        "article": "",
        "word": "backen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يخبز",
        "note": "Perfekt: hat gebacken.",
        "examples": [
          {
            "text": "Sie backt Brot.",
            "ar": "هي تخبز الخبز."
          }
        ]
      },
      {
        "article": "",
        "word": "kaufen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يشتري",
        "note": "Perfekt: hat gekauft.",
        "examples": [
          {
            "text": "Ich kaufe Obst.",
            "ar": "أشتري فاكهة."
          }
        ]
      },
      {
        "article": "",
        "word": "verkaufen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يبيع",
        "note": "غير منفصل.",
        "examples": [
          {
            "text": "Er verkauft sein Auto.",
            "ar": "هو يبيع سيارته."
          }
        ]
      },
      {
        "article": "",
        "word": "bezahlen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يدفع المال",
        "note": "Perfekt: hat bezahlt.",
        "examples": [
          {
            "text": "Ich bezahle mit Karte.",
            "ar": "أدفع بالبطاقة."
          }
        ]
      },
      {
        "article": "",
        "word": "kosten",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يكلف",
        "note": "للأسعار.",
        "examples": [
          {
            "text": "Was kostet das?",
            "ar": "كم يكلف هذا؟"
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
        "article": "",
        "word": "geben",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يعطي",
        "note": "es gibt = يوجد.",
        "examples": [
          {
            "text": "Gib mir das Buch.",
            "ar": "أعطني الكتاب."
          }
        ]
      },
      {
        "article": "",
        "word": "nehmen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يأخذ",
        "note": "du nimmst.",
        "examples": [
          {
            "text": "Ich nehme den Bus.",
            "ar": "آخذ الباص."
          }
        ]
      },
      {
        "article": "",
        "word": "bringen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحضر / يجلب",
        "note": "Perfekt: hat gebracht.",
        "examples": [
          {
            "text": "Bring bitte Wasser.",
            "ar": "أحضر ماء من فضلك."
          }
        ]
      },
      {
        "article": "",
        "word": "holen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يجلب / يذهب ليأتي بـ",
        "note": "Perfekt: hat geholt.",
        "examples": [
          {
            "text": "Ich hole Kaffee.",
            "ar": "أذهب لأحضر القهوة."
          }
        ]
      },
      {
        "article": "",
        "word": "helfen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يساعد",
        "note": "مع Dativ.",
        "examples": [
          {
            "text": "Kannst du mir helfen?",
            "ar": "هل يمكنك مساعدتي؟"
          }
        ]
      },
      {
        "article": "",
        "word": "brauchen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحتاج",
        "note": "مع Akkusativ.",
        "examples": [
          {
            "text": "Ich brauche Hilfe.",
            "ar": "أحتاج مساعدة."
          }
        ]
      },
      {
        "article": "",
        "word": "warten",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينتظر",
        "note": "auf + Akk.",
        "examples": [
          {
            "text": "Ich warte auf dich.",
            "ar": "أنتظرك."
          }
        ]
      },
      {
        "article": "",
        "word": "treffen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يقابل",
        "note": "du triffst.",
        "examples": [
          {
            "text": "Wir treffen uns morgen.",
            "ar": "نتقابل غداً."
          }
        ]
      },
      {
        "article": "",
        "word": "besuchen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يزور",
        "note": "غير منفصل.",
        "examples": [
          {
            "text": "Ich besuche Freunde.",
            "ar": "أزور أصدقاء."
          }
        ]
      },
      {
        "article": "",
        "word": "einladen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يدعو",
        "note": "فعل منفصل.",
        "examples": [
          {
            "text": "Ich lade dich ein.",
            "ar": "أدعوك."
          }
        ]
      },
      {
        "article": "",
        "word": "anrufen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يتصل هاتفياً",
        "note": "فعل منفصل.",
        "examples": [
          {
            "text": "Ich rufe dich an.",
            "ar": "سأتصل بك."
          }
        ]
      },
      {
        "article": "",
        "word": "aufstehen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يستيقظ / ينهض",
        "note": "فعل منفصل.",
        "examples": [
          {
            "text": "Ich stehe um acht auf.",
            "ar": "أستيقظ الثامنة."
          }
        ]
      },
      {
        "article": "",
        "word": "schlafen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينام",
        "note": "du schläfst.",
        "examples": [
          {
            "text": "Ich schlafe gut.",
            "ar": "أنام جيداً."
          }
        ]
      },
      {
        "article": "",
        "word": "waschen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يغسل",
        "note": "du wäschst.",
        "examples": [
          {
            "text": "Ich wasche meine Hände.",
            "ar": "أغسل يدي."
          }
        ]
      },
      {
        "article": "",
        "word": "duschen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يستحم",
        "note": "Perfekt: hat geduscht.",
        "examples": [
          {
            "text": "Ich dusche morgens.",
            "ar": "أستحم صباحاً."
          }
        ]
      },
      {
        "article": "",
        "word": "putzen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينظف",
        "note": "Perfekt: hat geputzt.",
        "examples": [
          {
            "text": "Ich putze die Wohnung.",
            "ar": "أنظف الشقة."
          }
        ]
      },
      {
        "article": "",
        "word": "öffnen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يفتح",
        "note": "مرادف: aufmachen.",
        "examples": [
          {
            "text": "Bitte öffne die Tür.",
            "ar": "افتح الباب من فضلك."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 17,
    "level": "A2",
    "words": [
      {
        "article": "",
        "word": "schließen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يغلق",
        "note": "مرادف: zumachen.",
        "examples": [
          {
            "text": "Der Laden schließt um zehn.",
            "ar": "المحل يغلق العاشرة."
          }
        ]
      },
      {
        "article": "",
        "word": "beginnen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يبدأ",
        "note": "مرادف: anfangen.",
        "examples": [
          {
            "text": "Der Film beginnt.",
            "ar": "الفيلم يبدأ."
          }
        ]
      },
      {
        "article": "",
        "word": "enden",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينتهي",
        "note": "مرادف: aufhören.",
        "examples": [
          {
            "text": "Die Pause endet.",
            "ar": "الاستراحة تنتهي."
          }
        ]
      },
      {
        "article": "",
        "word": "vergessen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينسى",
        "note": "du vergisst.",
        "examples": [
          {
            "text": "Vergiss das nicht!",
            "ar": "لا تنس هذا!"
          }
        ]
      },
      {
        "article": "",
        "word": "erinnern",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يتذكر / يذكّر",
        "note": "sich erinnern an.",
        "examples": [
          {
            "text": "Ich erinnere mich gut.",
            "ar": "أتذكر جيداً."
          }
        ]
      },
      {
        "article": "",
        "word": "hoffen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يأمل / يتمنى",
        "note": "Perfekt: hat gehofft.",
        "examples": [
          {
            "text": "Ich hoffe, es klappt.",
            "ar": "آمل أن ينجح الأمر."
          }
        ]
      },
      {
        "article": "",
        "word": "wünschen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يتمنى",
        "note": "Perfekt: hat gewünscht.",
        "examples": [
          {
            "text": "Ich wünsche dir Glück.",
            "ar": "أتمنى لك الحظ."
          }
        ]
      },
      {
        "article": "",
        "word": "lieben",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحب (بقوة)",
        "note": "Perfekt: hat geliebt.",
        "examples": [
          {
            "text": "Ich liebe das Meer.",
            "ar": "أحب البحر."
          }
        ]
      },
      {
        "article": "",
        "word": "mögen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحب / يفضل",
        "note": "ich mag.",
        "examples": [
          {
            "text": "Ich mag Kaffee.",
            "ar": "أحب القهوة."
          }
        ]
      },
      {
        "article": "",
        "word": "wollen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يريد",
        "note": "ich will.",
        "examples": [
          {
            "text": "Ich will lernen.",
            "ar": "أريد أن أتعلم."
          }
        ]
      },
      {
        "article": "",
        "word": "können",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يستطيع",
        "note": "ich kann.",
        "examples": [
          {
            "text": "Ich kann schwimmen.",
            "ar": "أستطيع السباحة."
          }
        ]
      },
      {
        "article": "",
        "word": "müssen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يجب (إلزام)",
        "note": "ich muss.",
        "examples": [
          {
            "text": "Ich muss arbeiten.",
            "ar": "يجب أن أعمل."
          }
        ]
      },
      {
        "article": "",
        "word": "dürfen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يُسمح لـ",
        "note": "ich darf.",
        "examples": [
          {
            "text": "Darf ich hier sitzen?",
            "ar": "هل يُسمح لي بالجلوس هنا؟"
          }
        ]
      },
      {
        "article": "",
        "word": "sollen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينبغي",
        "note": "ich soll.",
        "examples": [
          {
            "text": "Du sollst schlafen.",
            "ar": "ينبغي أن تنام."
          }
        ]
      },
      {
        "article": "",
        "word": "spielen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يلعب / يعزف",
        "note": "Perfekt: hat gespielt.",
        "examples": [
          {
            "text": "Wir spielen Fußball.",
            "ar": "نلعب كرة القدم."
          }
        ]
      },
      {
        "article": "",
        "word": "schwimmen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يسبح",
        "note": "Perfekt: ist geschwommen.",
        "examples": [
          {
            "text": "Ich schwimme gern.",
            "ar": "أحب السباحة."
          }
        ]
      },
      {
        "article": "",
        "word": "laufen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يجري / يمشي",
        "note": "du läufst.",
        "examples": [
          {
            "text": "Er läuft schnell.",
            "ar": "هو يجري بسرعة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 18,
    "level": "A2",
    "words": [
      {
        "article": "",
        "word": "spazieren",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يتنزه مشياً",
        "note": "spazieren gehen.",
        "examples": [
          {
            "text": "Wir gehen spazieren.",
            "ar": "نذهب للتنزه."
          }
        ]
      },
      {
        "article": "",
        "word": "reisen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يسافر",
        "note": "Perfekt: ist gereist.",
        "examples": [
          {
            "text": "Ich reise gern.",
            "ar": "أحب السفر."
          }
        ]
      },
      {
        "article": "",
        "word": "buchen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحجز",
        "note": "Perfekt: hat gebucht.",
        "examples": [
          {
            "text": "Ich buche ein Zimmer.",
            "ar": "أحجز غرفة."
          }
        ]
      },
      {
        "article": "",
        "word": "packen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحزم / يجهز",
        "note": "Perfekt: hat gepackt.",
        "examples": [
          {
            "text": "Ich packe meine Tasche.",
            "ar": "أجهز حقيبتي."
          }
        ]
      },
      {
        "article": "",
        "word": "einsteigen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يركب (يصعد)",
        "note": "فعل منفصل.",
        "examples": [
          {
            "text": "Steig bitte ein.",
            "ar": "اركب من فضلك."
          }
        ]
      },
      {
        "article": "",
        "word": "aussteigen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينزل (من مركبة)",
        "note": "فعل منفصل.",
        "examples": [
          {
            "text": "Hier steige ich aus.",
            "ar": "هنا أنزل."
          }
        ]
      },
      {
        "article": "",
        "word": "umsteigen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يبدل المواصلات",
        "note": "فعل منفصل.",
        "examples": [
          {
            "text": "Wir müssen umsteigen.",
            "ar": "علينا تبديل القطار."
          }
        ]
      },
      {
        "article": "",
        "word": "parken",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يركن السيارة",
        "note": "Perfekt: hat geparkt.",
        "examples": [
          {
            "text": "Hier darf man parken.",
            "ar": "هنا مسموح الركن."
          }
        ]
      },
      {
        "article": "",
        "word": "tanken",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يملأ الوقود",
        "note": "Perfekt: hat getankt.",
        "examples": [
          {
            "text": "Ich muss tanken.",
            "ar": "يجب أن أموّن."
          }
        ]
      },
      {
        "article": "",
        "word": "reparieren",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يصلح",
        "note": "Perfekt: hat repariert.",
        "examples": [
          {
            "text": "Er repariert das Handy.",
            "ar": "يصلح الموبايل."
          }
        ]
      },
      {
        "article": "",
        "word": "zeigen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يري / يعرض",
        "note": "Perfekt: hat gezeigt.",
        "examples": [
          {
            "text": "Zeig mir das Foto.",
            "ar": "أرني الصورة."
          }
        ]
      },
      {
        "article": "",
        "word": "schicken",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يرسل",
        "note": "مرادف: senden.",
        "examples": [
          {
            "text": "Ich schicke dir die Datei.",
            "ar": "سأرسل لك الملف."
          }
        ]
      },
      {
        "article": "",
        "word": "bekommen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحصل على",
        "note": "غير منفصل.",
        "examples": [
          {
            "text": "Ich bekomme eine Nachricht.",
            "ar": "أتلقى رسالة."
          }
        ]
      },
      {
        "article": "",
        "word": "verlieren",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يخسر / يضيع",
        "note": "Perfekt: hat verloren.",
        "examples": [
          {
            "text": "Ich habe mein Geld verloren.",
            "ar": "أضعت مالي."
          }
        ]
      },
      {
        "article": "",
        "word": "gewinnen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يفوز / يكسب",
        "note": "Perfekt: hat gewonnen.",
        "examples": [
          {
            "text": "Unser Team gewinnt.",
            "ar": "فريقنا يفوز."
          }
        ]
      },
      {
        "article": "",
        "word": "feiern",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحتفل",
        "note": "Perfekt: hat gefeiert.",
        "examples": [
          {
            "text": "Wir feiern heute.",
            "ar": "نحتفل اليوم."
          }
        ]
      },
      {
        "article": "",
        "word": "lachen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يضحك",
        "note": "Perfekt: hat gelacht.",
        "examples": [
          {
            "text": "Alle lachen laut.",
            "ar": "الكل يضحك بصوت عالٍ."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 19,
    "level": "A2",
    "words": [
      {
        "article": "",
        "word": "weinen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يبكي",
        "note": "Perfekt: hat geweint.",
        "examples": [
          {
            "text": "Das Kind weint.",
            "ar": "الطفل يبكي."
          }
        ]
      },
      {
        "article": "",
        "word": "träumen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحلم",
        "note": "von + Dat.",
        "examples": [
          {
            "text": "Ich träume von Deutschland.",
            "ar": "أحلم بألمانيا."
          }
        ]
      },
      {
        "article": "",
        "word": "versuchen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "يحاول",
        "note": "Perfekt: hat versucht.",
        "examples": [
          {
            "text": "Ich versuche es nochmal.",
            "ar": "سأحاول مرة أخرى."
          }
        ]
      },
      {
        "article": "",
        "word": "schaffen",
        "plural": "(فعل)",
        "phonetic": "",
        "ar": "ينجح في / ينجز",
        "note": "Perfekt: hat geschafft.",
        "examples": [
          {
            "text": "Du schaffst das!",
            "ar": "أنت قدها!"
          }
        ]
      },
      {
        "article": "",
        "word": "gut",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "جيد / بخير",
        "note": "عكسها schlecht.",
        "examples": [
          {
            "text": "Alles ist gut.",
            "ar": "كل شيء بخير."
          }
        ]
      },
      {
        "article": "",
        "word": "schlecht",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "سيء",
        "note": "عكسها gut.",
        "examples": [
          {
            "text": "Das Wetter ist schlecht.",
            "ar": "الطقس سيء."
          }
        ]
      },
      {
        "article": "",
        "word": "groß",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "كبير",
        "note": "عكسها klein.",
        "examples": [
          {
            "text": "Das Haus ist groß.",
            "ar": "المنزل كبير."
          }
        ]
      },
      {
        "article": "",
        "word": "klein",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "صغير",
        "note": "عكسها groß.",
        "examples": [
          {
            "text": "Ein kleines Zimmer.",
            "ar": "غرفة صغيرة."
          }
        ]
      },
      {
        "article": "",
        "word": "lang",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "طويل",
        "note": "عكسها kurz.",
        "examples": [
          {
            "text": "Der Weg ist lang.",
            "ar": "الطريق طويل."
          }
        ]
      },
      {
        "article": "",
        "word": "kurz",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "قصير",
        "note": "عكسها lang.",
        "examples": [
          {
            "text": "Eine kurze Pause.",
            "ar": "استراحة قصيرة."
          }
        ]
      },
      {
        "article": "",
        "word": "neu",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "جديد",
        "note": "عكسها alt.",
        "examples": [
          {
            "text": "Mein Handy ist neu.",
            "ar": "موبايلي جديد."
          }
        ]
      },
      {
        "article": "",
        "word": "alt",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "قديم / كبير السن",
        "note": "عكسها neu / jung.",
        "examples": [
          {
            "text": "Das Gebäude ist alt.",
            "ar": "المبنى قديم."
          }
        ]
      },
      {
        "article": "",
        "word": "jung",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "شاب / صغير السن",
        "note": "عكسها alt.",
        "examples": [
          {
            "text": "Er ist noch jung.",
            "ar": "هو ما زال شاباً."
          }
        ]
      },
      {
        "article": "",
        "word": "schön",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "جميل",
        "note": "عكسها hässlich.",
        "examples": [
          {
            "text": "Ein schöner Tag.",
            "ar": "يوم جميل."
          }
        ]
      },
      {
        "article": "",
        "word": "hässlich",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "قبيح",
        "note": "عكسها schön.",
        "examples": [
          {
            "text": "Das Kleid ist hässlich.",
            "ar": "الفستان قبيح."
          }
        ]
      },
      {
        "article": "",
        "word": "hell",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مضيء / فاتح",
        "note": "عكسها dunkel.",
        "examples": [
          {
            "text": "Das Zimmer ist hell.",
            "ar": "الغرفة مضيئة."
          }
        ]
      },
      {
        "article": "",
        "word": "dunkel",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مظلم / غامق",
        "note": "عكسها hell.",
        "examples": [
          {
            "text": "Es ist schon dunkel.",
            "ar": "الطقس مظلم بالفعل."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 20,
    "level": "A2",
    "words": [
      {
        "article": "",
        "word": "warm",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "دافئ",
        "note": "عكسها kalt.",
        "examples": [
          {
            "text": "Die Suppe ist warm.",
            "ar": "الشوربة دافئة."
          }
        ]
      },
      {
        "article": "",
        "word": "kalt",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "بارد",
        "note": "عكسها warm / heiß.",
        "examples": [
          {
            "text": "Das Wasser ist kalt.",
            "ar": "الماء بارد."
          }
        ]
      },
      {
        "article": "",
        "word": "heiß",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "ساخن / حار",
        "note": "عكسها kalt.",
        "examples": [
          {
            "text": "Der Kaffee ist heiß.",
            "ar": "القهوة ساخنة."
          }
        ]
      },
      {
        "article": "",
        "word": "schnell",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "سريع",
        "note": "عكسها langsam.",
        "examples": [
          {
            "text": "Der Zug ist schnell.",
            "ar": "القطار سريع."
          }
        ]
      },
      {
        "article": "",
        "word": "langsam",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "بطيء",
        "note": "عكسها schnell.",
        "examples": [
          {
            "text": "Sprich bitte langsam.",
            "ar": "تحدث ببطء من فضلك."
          }
        ]
      },
      {
        "article": "",
        "word": "laut",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "عالي الصوت / صاخب",
        "note": "عكسها leise.",
        "examples": [
          {
            "text": "Die Musik ist zu laut.",
            "ar": "الموسيقى عالية جداً."
          }
        ]
      },
      {
        "article": "",
        "word": "leise",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "هادئ الصوت / خافت",
        "note": "عكسها laut.",
        "examples": [
          {
            "text": "Sei bitte leise.",
            "ar": "كن هادئاً من فضلك."
          }
        ]
      },
      {
        "article": "",
        "word": "ruhig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "هادئ",
        "note": "مرادف لـ still.",
        "examples": [
          {
            "text": "Hier ist es ruhig.",
            "ar": "هنا الجو هادئ."
          }
        ]
      },
      {
        "article": "",
        "word": "voll",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "ممتلئ / مزدحم",
        "note": "عكسها leer.",
        "examples": [
          {
            "text": "Der Bus ist voll.",
            "ar": "الباص ممتلئ."
          }
        ]
      },
      {
        "article": "",
        "word": "leer",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "فارغ",
        "note": "عكسها voll.",
        "examples": [
          {
            "text": "Mein Glas ist leer.",
            "ar": "كوبي فارغ."
          }
        ]
      },
      {
        "article": "",
        "word": "teuer",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "غالي الثمن",
        "note": "عكسها billig.",
        "examples": [
          {
            "text": "Das ist zu teuer.",
            "ar": "هذا غالي جداً."
          }
        ]
      },
      {
        "article": "",
        "word": "billig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "رخيص",
        "note": "عكسها teuer.",
        "examples": [
          {
            "text": "Sehr billig hier.",
            "ar": "رخيص جداً هنا."
          }
        ]
      },
      {
        "article": "",
        "word": "günstig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مناسب السعر",
        "note": "أرقى من billig.",
        "examples": [
          {
            "text": "Ein günstiger Preis.",
            "ar": "سعر مناسب."
          }
        ]
      },
      {
        "article": "",
        "word": "leicht",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "سهل / خفيف",
        "note": "عكسها schwer.",
        "examples": [
          {
            "text": "Die Übung ist leicht.",
            "ar": "التمرين سهل."
          }
        ]
      },
      {
        "article": "",
        "word": "schwer",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "صعب / ثقيل",
        "note": "عكسها leicht.",
        "examples": [
          {
            "text": "Der Koffer ist schwer.",
            "ar": "الحقيبة ثقيلة."
          }
        ]
      },
      {
        "article": "",
        "word": "einfach",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "بسيط / سهل",
        "note": "عكسها kompliziert.",
        "examples": [
          {
            "text": "Ganz einfach!",
            "ar": "بسيط جداً!"
          }
        ]
      },
      {
        "article": "",
        "word": "schwierig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "صعب",
        "note": "للمهام والأسئلة.",
        "examples": [
          {
            "text": "Eine schwierige Frage.",
            "ar": "سؤال صعب."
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
        "article": "",
        "word": "richtig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "صحيح / صح",
        "note": "عكسها falsch.",
        "examples": [
          {
            "text": "Deine Antwort ist richtig.",
            "ar": "إجابتك صحيحة."
          }
        ]
      },
      {
        "article": "",
        "word": "falsch",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "خطأ / غلط",
        "note": "عكسها richtig.",
        "examples": [
          {
            "text": "Das ist falsch.",
            "ar": "هذا خطأ."
          }
        ]
      },
      {
        "article": "",
        "word": "wichtig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مهم",
        "note": "عكسها unwichtig.",
        "examples": [
          {
            "text": "Gesundheit ist wichtig.",
            "ar": "الصحة مهمة."
          }
        ]
      },
      {
        "article": "",
        "word": "interessant",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "ممتع / شيق",
        "note": "عكسها langweilig.",
        "examples": [
          {
            "text": "Ein interessantes Buch.",
            "ar": "كتاب شيق."
          }
        ]
      },
      {
        "article": "",
        "word": "langweilig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "ممل",
        "note": "عكسها interessant.",
        "examples": [
          {
            "text": "Der Film ist langweilig.",
            "ar": "الفيلم ممل."
          }
        ]
      },
      {
        "article": "",
        "word": "lustig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مضحك / مرح",
        "note": "مرادف: witzig.",
        "examples": [
          {
            "text": "Er ist sehr lustig.",
            "ar": "هو مرح جداً."
          }
        ]
      },
      {
        "article": "",
        "word": "nett",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "لطيف",
        "note": "للأشخاص.",
        "examples": [
          {
            "text": "Sehr nett von dir.",
            "ar": "لطيف جداً منك."
          }
        ]
      },
      {
        "article": "",
        "word": "freundlich",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "ودود",
        "note": "عكسها unfreundlich.",
        "examples": [
          {
            "text": "Alle sind freundlich.",
            "ar": "الجميع ودودون."
          }
        ]
      },
      {
        "article": "",
        "word": "müde",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "متعب / نعسان",
        "note": "Ich bin müde.",
        "examples": [
          {
            "text": "Ich bin sehr müde.",
            "ar": "أنا متعب جداً."
          }
        ]
      },
      {
        "article": "",
        "word": "wach",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مستيقظ",
        "note": "عكسها müde.",
        "examples": [
          {
            "text": "Ich bin noch wach.",
            "ar": "ما زلت مستيقظاً."
          }
        ]
      },
      {
        "article": "",
        "word": "krank",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مريض",
        "note": "عكسها gesund.",
        "examples": [
          {
            "text": "Heute bin ich krank.",
            "ar": "اليوم أنا مريض."
          }
        ]
      },
      {
        "article": "",
        "word": "gesund",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "صحي / سليم",
        "note": "عكسها krank.",
        "examples": [
          {
            "text": "Obst ist gesund.",
            "ar": "الفاكهة صحية."
          }
        ]
      },
      {
        "article": "",
        "word": "stark",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "قوي",
        "note": "عكسها schwach.",
        "examples": [
          {
            "text": "Ein starker Kaffee.",
            "ar": "قهوة قوية."
          }
        ]
      },
      {
        "article": "",
        "word": "schwach",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "ضعيف",
        "note": "عكسها stark.",
        "examples": [
          {
            "text": "Das Signal ist schwach.",
            "ar": "الإشارة ضعيفة."
          }
        ]
      },
      {
        "article": "",
        "word": "sauber",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "نظيف",
        "note": "عكسها schmutzig.",
        "examples": [
          {
            "text": "Die Küche ist sauber.",
            "ar": "المطبخ نظيف."
          }
        ]
      },
      {
        "article": "",
        "word": "schmutzig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "متسخ",
        "note": "عكسها sauber.",
        "examples": [
          {
            "text": "Meine Schuhe sind schmutzig.",
            "ar": "حذائي متسخ."
          }
        ]
      },
      {
        "article": "",
        "word": "frisch",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "طازج / منعش",
        "note": "للأكل والهواء.",
        "examples": [
          {
            "text": "Frisches Brot.",
            "ar": "خبز طازج."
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
        "article": "",
        "word": "süß",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "حلو / لطيف",
        "note": "للأكل والأشخاص.",
        "examples": [
          {
            "text": "Der Tee ist süß.",
            "ar": "الشاي حلو."
          }
        ]
      },
      {
        "article": "",
        "word": "sauer",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "حامض / غاضب",
        "note": "لها معنيان.",
        "examples": [
          {
            "text": "Die Zitrone ist sauer.",
            "ar": "الليمونة حامضة."
          }
        ]
      },
      {
        "article": "",
        "word": "salzig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مالح",
        "note": "للطعام.",
        "examples": [
          {
            "text": "Die Suppe ist salzig.",
            "ar": "الشوربة مالحة."
          }
        ]
      },
      {
        "article": "",
        "word": "scharf",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "حار (سبايسي) / حاد",
        "note": "للطعام والسكين.",
        "examples": [
          {
            "text": "Sehr scharf!",
            "ar": "حار جداً!"
          }
        ]
      },
      {
        "article": "",
        "word": "lecker",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "لذيذ",
        "note": "للطعام والشراب.",
        "examples": [
          {
            "text": "Das Essen ist lecker.",
            "ar": "الطعام لذيذ."
          }
        ]
      },
      {
        "article": "",
        "word": "fertig",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "جاهز / منتهٍ",
        "note": "Ich bin fertig.",
        "examples": [
          {
            "text": "Bist du fertig?",
            "ar": "هل أنت جاهز؟"
          }
        ]
      },
      {
        "article": "",
        "word": "bereit",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مستعد",
        "note": "Ich bin bereit.",
        "examples": [
          {
            "text": "Wir sind bereit.",
            "ar": "نحن مستعدون."
          }
        ]
      },
      {
        "article": "",
        "word": "frei",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "حر / فارغ / مجاني",
        "note": "لها عدة معانٍ.",
        "examples": [
          {
            "text": "Ist der Platz frei?",
            "ar": "هل المكان فارغ؟"
          }
        ]
      },
      {
        "article": "",
        "word": "besetzt",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مشغول / محجوز",
        "note": "عكسها frei.",
        "examples": [
          {
            "text": "Die Leitung ist besetzt.",
            "ar": "الخط مشغول."
          }
        ]
      },
      {
        "article": "",
        "word": "offen",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مفتوح",
        "note": "عكسها geschlossen.",
        "examples": [
          {
            "text": "Das Fenster ist offen.",
            "ar": "الشباك مفتوح."
          }
        ]
      },
      {
        "article": "",
        "word": "geschlossen",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مغلق",
        "note": "عكسها offen.",
        "examples": [
          {
            "text": "Heute geschlossen.",
            "ar": "مغلق اليوم."
          }
        ]
      },
      {
        "article": "",
        "word": "pünktlich",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "دقيق في الموعد",
        "note": "عكسها spät.",
        "examples": [
          {
            "text": "Der Zug ist pünktlich.",
            "ar": "القطار في موعده."
          }
        ]
      },
      {
        "article": "",
        "word": "spät",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "متأخر",
        "note": "عكسها früh.",
        "examples": [
          {
            "text": "Es ist schon spät.",
            "ar": "الوقت تأخر بالفعل."
          }
        ]
      },
      {
        "article": "",
        "word": "früh",
        "plural": "(صفة)",
        "phonetic": "",
        "ar": "مبكر",
        "note": "عكسها spät.",
        "examples": [
          {
            "text": "Sehr früh am Morgen.",
            "ar": "مبكراً جداً صباحاً."
          }
        ]
      },
      {
        "article": "",
        "word": "heute",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "اليوم",
        "note": "ظرف زمان.",
        "examples": [
          {
            "text": "Heute habe ich Zeit.",
            "ar": "اليوم لدي وقت."
          }
        ]
      },
      {
        "article": "",
        "word": "morgen",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "غداً",
        "note": "بحرف صغير.",
        "examples": [
          {
            "text": "Bis morgen!",
            "ar": "إلى اللقاء غداً!"
          }
        ]
      },
      {
        "article": "",
        "word": "gestern",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "أمس",
        "note": "للماضي.",
        "examples": [
          {
            "text": "Gestern war schön.",
            "ar": "أمس كان جميلاً."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 23,
    "level": "B1",
    "words": [
      {
        "article": "",
        "word": "jetzt",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "الآن",
        "note": "ظرف زمان.",
        "examples": [
          {
            "text": "Jetzt fangen wir an.",
            "ar": "الآن نبدأ."
          }
        ]
      },
      {
        "article": "",
        "word": "gleich",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "حالاً / نفس الشيء",
        "note": "لها معنيان.",
        "examples": [
          {
            "text": "Ich komme gleich.",
            "ar": "آتي حالاً."
          }
        ]
      },
      {
        "article": "",
        "word": "bald",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "قريباً",
        "note": "ظرف زمان.",
        "examples": [
          {
            "text": "Bis bald!",
            "ar": "إلى اللقاء قريباً!"
          }
        ]
      },
      {
        "article": "",
        "word": "immer",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "دائماً",
        "note": "عكسها nie.",
        "examples": [
          {
            "text": "Er ist immer nett.",
            "ar": "هو دائماً لطيف."
          }
        ]
      },
      {
        "article": "",
        "word": "oft",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "غالباً / كثيراً",
        "note": "عكسها selten.",
        "examples": [
          {
            "text": "Ich gehe oft schwimmen.",
            "ar": "أذهب للسباحة كثيراً."
          }
        ]
      },
      {
        "article": "",
        "word": "manchmal",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "أحياناً",
        "note": "ظرف تكرار.",
        "examples": [
          {
            "text": "Manchmal regnet es.",
            "ar": "أحياناً تمطر."
          }
        ]
      },
      {
        "article": "",
        "word": "selten",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "نادراً",
        "note": "عكسها oft.",
        "examples": [
          {
            "text": "Sehr selten.",
            "ar": "نادراً جداً."
          }
        ]
      },
      {
        "article": "",
        "word": "nie",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "أبداً",
        "note": "عكسها immer.",
        "examples": [
          {
            "text": "Ich trinke nie Alkohol.",
            "ar": "لا أشرب الكحول أبداً."
          }
        ]
      },
      {
        "article": "",
        "word": "hier",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "هنا",
        "note": "ظرف مكان.",
        "examples": [
          {
            "text": "Ich bin hier.",
            "ar": "أنا هنا."
          }
        ]
      },
      {
        "article": "",
        "word": "dort",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "هناك",
        "note": "مرادف: da.",
        "examples": [
          {
            "text": "Er steht dort.",
            "ar": "هو يقف هناك."
          }
        ]
      },
      {
        "article": "",
        "word": "oben",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "فوق / أعلى",
        "note": "عكسها unten.",
        "examples": [
          {
            "text": "Mein Zimmer ist oben.",
            "ar": "غرفتي في الأعلى."
          }
        ]
      },
      {
        "article": "",
        "word": "unten",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "تحت / أسفل",
        "note": "عكسها oben.",
        "examples": [
          {
            "text": "Warte bitte unten.",
            "ar": "انتظر بالأسفل من فضلك."
          }
        ]
      },
      {
        "article": "",
        "word": "rechts",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "يمين",
        "note": "عكسها links.",
        "examples": [
          {
            "text": "Geh rechts.",
            "ar": "اذهب يميناً."
          }
        ]
      },
      {
        "article": "",
        "word": "links",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "يسار",
        "note": "عكسها rechts.",
        "examples": [
          {
            "text": "Links abbiegen.",
            "ar": "انعطف يساراً."
          }
        ]
      },
      {
        "article": "",
        "word": "geradeaus",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "مباشرةً للأمام",
        "note": "للوصف.",
        "examples": [
          {
            "text": "Immer geradeaus.",
            "ar": "للأمام مباشرةً."
          }
        ]
      },
      {
        "article": "",
        "word": "sehr",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "جداً",
        "note": "للتقوية.",
        "examples": [
          {
            "text": "Sehr gut!",
            "ar": "جيد جداً!"
          }
        ]
      },
      {
        "article": "",
        "word": "viel",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "كثيراً",
        "note": "عكسها wenig.",
        "examples": [
          {
            "text": "Vielen Dank!",
            "ar": "شكراً جزيلاً!"
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 24,
    "level": "B1",
    "words": [
      {
        "article": "",
        "word": "wenig",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "قليلاً",
        "note": "عكسها viel.",
        "examples": [
          {
            "text": "Ich habe wenig Zeit.",
            "ar": "لدي وقت قليل."
          }
        ]
      },
      {
        "article": "",
        "word": "mehr",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "أكثر",
        "note": "عكسها weniger.",
        "examples": [
          {
            "text": "Ich will mehr lernen.",
            "ar": "أريد أن أتعلم أكثر."
          }
        ]
      },
      {
        "article": "",
        "word": "zusammen",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "معاً / سوياً",
        "note": "عكسها allein.",
        "examples": [
          {
            "text": "Wir arbeiten zusammen.",
            "ar": "نعمل معاً."
          }
        ]
      },
      {
        "article": "",
        "word": "allein",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "بمفرده / وحيداً",
        "note": "عكسها zusammen.",
        "examples": [
          {
            "text": "Ich wohne allein.",
            "ar": "أسكن وحدي."
          }
        ]
      },
      {
        "article": "",
        "word": "vielleicht",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "ربما",
        "note": "للاحتمال.",
        "examples": [
          {
            "text": "Vielleicht morgen.",
            "ar": "ربما غداً."
          }
        ]
      },
      {
        "article": "",
        "word": "natürlich",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "بالطبع / طبيعي",
        "note": "مرادف: klar.",
        "examples": [
          {
            "text": "Ja, natürlich!",
            "ar": "نعم، بالطبع!"
          }
        ]
      },
      {
        "article": "",
        "word": "wirklich",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "حقاً / فعلاً",
        "note": "للتأكيد.",
        "examples": [
          {
            "text": "Das ist wirklich gut.",
            "ar": "هذا جيد حقاً."
          }
        ]
      },
      {
        "article": "",
        "word": "genau",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "بالظبط / تماماً",
        "note": "للموافقة.",
        "examples": [
          {
            "text": "Genau so!",
            "ar": "بالظبط هكذا!"
          }
        ]
      },
      {
        "article": "",
        "word": "leider",
        "plural": "(ظرف)",
        "phonetic": "",
        "ar": "للأسف",
        "note": "للاعتذار.",
        "examples": [
          {
            "text": "Leider habe ich keine Zeit.",
            "ar": "للأسف ليس لدي وقت."
          }
        ]
      },
      {
        "article": "die",
        "word": "Musik",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الموسيقى",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ich höre gern Musik.",
            "ar": "أحب سماع الموسيقى."
          }
        ]
      },
      {
        "article": "das",
        "word": "Lied",
        "plural": "die Lieder",
        "phonetic": "",
        "ar": "الأغنية",
        "note": "تُجمع بإضافة er.",
        "examples": [
          {
            "text": "Ein schönes Lied.",
            "ar": "أغنية جميلة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Film",
        "plural": "die Filme",
        "phonetic": "",
        "ar": "الفيلم",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Film war super.",
            "ar": "الفيلم كان رائعاً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Foto",
        "plural": "die Fotos",
        "phonetic": "",
        "ar": "الصورة الفوتوغرافية",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Mach bitte ein Foto.",
            "ar": "التقط صورة من فضلك."
          }
        ]
      },
      {
        "article": "die",
        "word": "Kamera",
        "plural": "die Kameras",
        "phonetic": "",
        "ar": "الكاميرا",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Eine gute Kamera.",
            "ar": "كاميرا جيدة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Spiel",
        "plural": "die Spiele",
        "phonetic": "",
        "ar": "اللعبة / المباراة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ein spannendes Spiel.",
            "ar": "مباراة مشوقة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Fußball",
        "plural": "die Fußbälle",
        "phonetic": "",
        "ar": "كرة القدم",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ich spiele Fußball.",
            "ar": "ألعب كرة القدم."
          }
        ]
      },
      {
        "article": "der",
        "word": "Ball",
        "plural": "die Bälle",
        "phonetic": "",
        "ar": "الكرة",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Wirf den Ball!",
            "ar": "ارمِ الكرة!"
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 25,
    "level": "B1",
    "words": [
      {
        "article": "das",
        "word": "Meerwasser",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "ماء البحر",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Das Meerwasser ist salzig.",
            "ar": "ماء البحر مالح."
          }
        ]
      },
      {
        "article": "der",
        "word": "Hund",
        "plural": "die Hunde",
        "phonetic": "",
        "ar": "الكلب",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ein kleiner Hund.",
            "ar": "كلب صغير."
          }
        ]
      },
      {
        "article": "die",
        "word": "Katze",
        "plural": "die Katzen",
        "phonetic": "",
        "ar": "القطة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Die Katze schläft.",
            "ar": "القطة تنام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Vogel",
        "plural": "die Vögel",
        "phonetic": "",
        "ar": "الطائر",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Die Vögel singen.",
            "ar": "الطيور تغرد."
          }
        ]
      },
      {
        "article": "das",
        "word": "Tier",
        "plural": "die Tiere",
        "phonetic": "",
        "ar": "الحيوان",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ich mag Tiere.",
            "ar": "أحب الحيوانات."
          }
        ]
      },
      {
        "article": "der",
        "word": "Mann",
        "plural": "die Männer",
        "phonetic": "",
        "ar": "الرجل",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Der Mann liest.",
            "ar": "الرجل يقرأ."
          }
        ]
      },
      {
        "article": "die",
        "word": "Frau",
        "plural": "die Frauen",
        "phonetic": "",
        "ar": "المرأة / السيدة",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Die Frau lacht.",
            "ar": "المرأة تضحك."
          }
        ]
      },
      {
        "article": "das",
        "word": "Kind",
        "plural": "die Kinder",
        "phonetic": "",
        "ar": "الطفل",
        "note": "تُجمع بإضافة er.",
        "examples": [
          {
            "text": "Die Kinder spielen.",
            "ar": "الأطفال يلعبون."
          }
        ]
      },
      {
        "article": "der",
        "word": "Junge",
        "plural": "die Jungen",
        "phonetic": "",
        "ar": "الولد / الصبي",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Der Junge rennt.",
            "ar": "الولد يجري."
          }
        ]
      },
      {
        "article": "das",
        "word": "Mädchen",
        "plural": "die Mädchen",
        "phonetic": "",
        "ar": "البنت / الفتاة",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Das Mädchen singt.",
            "ar": "البنت تغني."
          }
        ]
      },
      {
        "article": "das",
        "word": "Baby",
        "plural": "die Babys",
        "phonetic": "",
        "ar": "الرضيع",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Das Baby schläft.",
            "ar": "الرضيع ينام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Mensch",
        "plural": "die Menschen",
        "phonetic": "",
        "ar": "الإنسان",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Alle Menschen sind gleich.",
            "ar": "كل الناس سواسية."
          }
        ]
      },
      {
        "article": "die",
        "word": "Person",
        "plural": "die Personen",
        "phonetic": "",
        "ar": "الشخص",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Eine nette Person.",
            "ar": "شخص لطيف."
          }
        ]
      },
      {
        "article": "die",
        "word": "Leute",
        "plural": "(جمع دائماً)",
        "phonetic": "",
        "ar": "الناس",
        "note": "ليس لها مفرد.",
        "examples": [
          {
            "text": "Viele Leute sind hier.",
            "ar": "ناس كثيرون هنا."
          }
        ]
      },
      {
        "article": "die",
        "word": "Welt",
        "plural": "die Welten",
        "phonetic": "",
        "ar": "العالم",
        "note": "غالباً مفرد.",
        "examples": [
          {
            "text": "Die Welt ist groß.",
            "ar": "العالم كبير."
          }
        ]
      },
      {
        "article": "das",
        "word": "Land",
        "plural": "die Länder",
        "phonetic": "",
        "ar": "البلد / الريف",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ein schönes Land.",
            "ar": "بلد جميل."
          }
        ]
      },
      {
        "article": "die",
        "word": "Heimat",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الوطن",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Ich liebe meine Heimat.",
            "ar": "أحب وطني."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 26,
    "level": "B1",
    "words": [
      {
        "article": "der",
        "word": "Text",
        "plural": "die Texte",
        "phonetic": "",
        "ar": "النص",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Lies den Text.",
            "ar": "اقرأ النص."
          }
        ]
      },
      {
        "article": "die",
        "word": "Zeitung",
        "plural": "die Zeitungen",
        "phonetic": "",
        "ar": "الجريدة",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Er liest die Zeitung.",
            "ar": "يقرأ الجريدة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Zeitschrift",
        "plural": "die Zeitschriften",
        "phonetic": "",
        "ar": "المجلة",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Eine interessante Zeitschrift.",
            "ar": "مجلة شيقة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Drucker",
        "plural": "die Drucker",
        "phonetic": "",
        "ar": "الطابعة",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Der Drucker druckt.",
            "ar": "الطابعة تطبع."
          }
        ]
      },
      {
        "article": "der",
        "word": "Bildschirm",
        "plural": "die Bildschirme",
        "phonetic": "",
        "ar": "الشاشة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der Bildschirm ist groß.",
            "ar": "الشاشة كبيرة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Tastatur",
        "plural": "die Tastaturen",
        "phonetic": "",
        "ar": "لوحة المفاتيح",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Eine neue Tastatur.",
            "ar": "لوحة مفاتيح جديدة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Maus",
        "plural": "die Mäuse",
        "phonetic": "",
        "ar": "الفأرة / الماوس",
        "note": "au تتحول إلى äu.",
        "examples": [
          {
            "text": "Die Maus klickt.",
            "ar": "الماوس تنقر."
          }
        ]
      },
      {
        "article": "das",
        "word": "Kabel",
        "plural": "die Kabel",
        "phonetic": "",
        "ar": "الكابل / السلك",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Wo ist das Kabel?",
            "ar": "أين الكابل؟"
          }
        ]
      },
      {
        "article": "der",
        "word": "Akku",
        "plural": "die Akkus",
        "phonetic": "",
        "ar": "البطارية (الشحن)",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Der Akku ist leer.",
            "ar": "البطارية فارغة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Ladegerät",
        "plural": "die Ladegeräte",
        "phonetic": "",
        "ar": "الشاحن",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Hast du ein Ladegerät?",
            "ar": "هل معك شاحن؟"
          }
        ]
      },
      {
        "article": "das",
        "word": "Internet",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الإنترنت",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Das Internet ist schnell.",
            "ar": "الإنترنت سريع."
          }
        ]
      },
      {
        "article": "die",
        "word": "Webseite",
        "plural": "die Webseiten",
        "phonetic": "",
        "ar": "الموقع الإلكتروني",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine tolle Webseite.",
            "ar": "موقع رائع."
          }
        ]
      },
      {
        "article": "die",
        "word": "App",
        "plural": "die Apps",
        "phonetic": "",
        "ar": "التطبيق",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Die App ist kostenlos.",
            "ar": "التطبيق مجاني."
          }
        ]
      },
      {
        "article": "das",
        "word": "Video",
        "plural": "die Videos",
        "phonetic": "",
        "ar": "الفيديو",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Ein kurzes Video.",
            "ar": "فيديو قصير."
          }
        ]
      },
      {
        "article": "der",
        "word": "Ton",
        "plural": "die Töne",
        "phonetic": "",
        "ar": "الصوت / النغمة",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Der Ton ist klar.",
            "ar": "الصوت واضح."
          }
        ]
      },
      {
        "article": "die",
        "word": "Datei",
        "plural": "die Dateien",
        "phonetic": "",
        "ar": "الملف (الرقمي)",
        "note": "تنتهي بـ -ei مؤنثة.",
        "examples": [
          {
            "text": "Ich lade die Datei hoch.",
            "ar": "أرفع الملف."
          }
        ]
      },
      {
        "article": "der",
        "word": "Ordner",
        "plural": "die Ordner",
        "phonetic": "",
        "ar": "المجلد / الفولدر",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Speichere es im Ordner.",
            "ar": "احفظه في المجلد."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 27,
    "level": "B1",
    "words": [
      {
        "article": "die",
        "word": "Verbindung",
        "plural": "die Verbindungen",
        "phonetic": "",
        "ar": "الاتصال",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Gute Verbindung.",
            "ar": "اتصال جيد."
          }
        ]
      },
      {
        "article": "die",
        "word": "Hilfe",
        "plural": "die Hilfen",
        "phonetic": "",
        "ar": "المساعدة",
        "note": "غالباً مفرد.",
        "examples": [
          {
            "text": "Vielen Dank für die Hilfe!",
            "ar": "شكراً جزيلاً على المساعدة!"
          }
        ]
      },
      {
        "article": "das",
        "word": "Problem",
        "plural": "die Probleme",
        "phonetic": "",
        "ar": "المشكلة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Kein Problem!",
            "ar": "لا مشكلة!"
          }
        ]
      },
      {
        "article": "der",
        "word": "Anfang",
        "plural": "die Anfänge",
        "phonetic": "",
        "ar": "البداية",
        "note": "عكسها Ende.",
        "examples": [
          {
            "text": "Am Anfang war es schwer.",
            "ar": "في البداية كان صعباً."
          }
        ]
      },
      {
        "article": "das",
        "word": "Ende",
        "plural": "die Enden",
        "phonetic": "",
        "ar": "النهاية",
        "note": "عكسها Anfang.",
        "examples": [
          {
            "text": "Alles hat ein Ende.",
            "ar": "لكل شيء نهاية."
          }
        ]
      },
      {
        "article": "die",
        "word": "Mitte",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "المنتصف",
        "note": "in der Mitte.",
        "examples": [
          {
            "text": "In der Mitte des Raumes.",
            "ar": "في منتصف الغرفة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Teil",
        "plural": "die Teile",
        "phonetic": "",
        "ar": "الجزء",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Der erste Teil.",
            "ar": "الجزء الأول."
          }
        ]
      },
      {
        "article": "das",
        "word": "Stück",
        "plural": "die Stücke",
        "phonetic": "",
        "ar": "القطعة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ein Stück Kuchen.",
            "ar": "قطعة كيك."
          }
        ]
      },
      {
        "article": "der",
        "word": "Rest",
        "plural": "die Reste",
        "phonetic": "",
        "ar": "الباقي",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Hier ist der Rest.",
            "ar": "ها هو الباقي."
          }
        ]
      },
      {
        "article": "die",
        "word": "Nummer",
        "plural": "die Nummern",
        "phonetic": "",
        "ar": "الرقم",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Welche Nummer ist das?",
            "ar": "ما هو هذا الرقم؟"
          }
        ]
      },
      {
        "article": "die",
        "word": "Zahl",
        "plural": "die Zahlen",
        "phonetic": "",
        "ar": "العدد / الرقم",
        "note": "تُجمع بإضافة en.",
        "examples": [
          {
            "text": "Lerne die Zahlen.",
            "ar": "تعلّم الأرقام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Zentimeter",
        "plural": "die Zentimeter",
        "phonetic": "",
        "ar": "السنتيمتر",
        "note": "وحدة قياس.",
        "examples": [
          {
            "text": "Zehn Zentimeter.",
            "ar": "عشرة سنتيمتر."
          }
        ]
      },
      {
        "article": "der",
        "word": "Meter",
        "plural": "die Meter",
        "phonetic": "",
        "ar": "المتر",
        "note": "وحدة قياس.",
        "examples": [
          {
            "text": "Zwei Meter lang.",
            "ar": "طوله متران."
          }
        ]
      },
      {
        "article": "der",
        "word": "Kilometer",
        "plural": "die Kilometer",
        "phonetic": "",
        "ar": "الكيلومتر",
        "note": "وحدة قياس.",
        "examples": [
          {
            "text": "Fünf Kilometer weit.",
            "ar": "على بعد خمسة كيلومتر."
          }
        ]
      },
      {
        "article": "das",
        "word": "Kilo",
        "plural": "die Kilos",
        "phonetic": "",
        "ar": "الكيلو",
        "note": "كيلوجرام.",
        "examples": [
          {
            "text": "Ein Kilo Äpfel.",
            "ar": "كيلو تفاح."
          }
        ]
      },
      {
        "article": "das",
        "word": "Gramm",
        "plural": "die Gramm",
        "phonetic": "",
        "ar": "الجرام",
        "note": "وحدة وزن.",
        "examples": [
          {
            "text": "Zweihundert Gramm.",
            "ar": "مئتا جرام."
          }
        ]
      },
      {
        "article": "der",
        "word": "Liter",
        "plural": "die Liter",
        "phonetic": "",
        "ar": "اللتر",
        "note": "وحدة حجم.",
        "examples": [
          {
            "text": "Ein Liter Milch.",
            "ar": "لتر حليب."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 28,
    "level": "B1",
    "words": [
      {
        "article": "die",
        "word": "Prozent",
        "plural": "(غالباً جمع)",
        "phonetic": "",
        "ar": "بالمئة",
        "note": "50 Prozent.",
        "examples": [
          {
            "text": "Fünfzig Prozent Rabatt.",
            "ar": "خصم خمسين بالمئة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Euro",
        "plural": "die Euro",
        "phonetic": "",
        "ar": "اليورو",
        "note": "العملة الأوروبية.",
        "examples": [
          {
            "text": "Das kostet zehn Euro.",
            "ar": "هذا يكلف عشرة يورو."
          }
        ]
      },
      {
        "article": "der",
        "word": "Cent",
        "plural": "die Cent",
        "phonetic": "",
        "ar": "السنت",
        "note": "أصغر من اليورو.",
        "examples": [
          {
            "text": "Fünfzig Cent.",
            "ar": "خمسون سنتاً."
          }
        ]
      },
      {
        "article": "die",
        "word": "Münze",
        "plural": "die Münzen",
        "phonetic": "",
        "ar": "العملة المعدنية",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich habe keine Münzen.",
            "ar": "ليس معي عملات معدنية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schein",
        "plural": "die Scheine",
        "phonetic": "",
        "ar": "الورقة النقدية",
        "note": "Geldschein.",
        "examples": [
          {
            "text": "Ein Fünfzig-Euro-Schein.",
            "ar": "ورقة خمسين يورو."
          }
        ]
      },
      {
        "article": "die",
        "word": "Quittung",
        "plural": "die Quittungen",
        "phonetic": "",
        "ar": "الإيصال",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Die Quittung, bitte.",
            "ar": "الإيصال من فضلك."
          }
        ]
      },
      {
        "article": "der",
        "word": "Rabatt",
        "plural": "die Rabatte",
        "phonetic": "",
        "ar": "الخصم / التخفيض",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Es gibt guten Rabatt.",
            "ar": "يوجد خصم جيد."
          }
        ]
      },
      {
        "article": "das",
        "word": "Angebot",
        "plural": "die Angebote",
        "phonetic": "",
        "ar": "العرض",
        "note": "Sonderangebot.",
        "examples": [
          {
            "text": "Ein tolles Angebot.",
            "ar": "عرض رائع."
          }
        ]
      },
      {
        "article": "die",
        "word": "Größe",
        "plural": "die Größen",
        "phonetic": "",
        "ar": "المقاس / الحجم",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Welche Größe haben Sie?",
            "ar": "ما هو مقاسك؟"
          }
        ]
      },
      {
        "article": "die",
        "word": "Kleidung",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الملابس",
        "note": "مفرد دائماً.",
        "examples": [
          {
            "text": "Moderne Kleidung.",
            "ar": "ملابس عصرية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Mantel",
        "plural": "die Mäntel",
        "phonetic": "",
        "ar": "المعطف / البالطو",
        "note": "a تتحول إلى ä.",
        "examples": [
          {
            "text": "Ein warmer Mantel.",
            "ar": "معطف دافئ."
          }
        ]
      },
      {
        "article": "die",
        "word": "Jacke",
        "plural": "die Jacken",
        "phonetic": "",
        "ar": "الجاكيت",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Zieh die Jacke an.",
            "ar": "ارتدِ الجاكيت."
          }
        ]
      },
      {
        "article": "der",
        "word": "Pullover",
        "plural": "die Pullover",
        "phonetic": "",
        "ar": "البلوفر",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Ein blauer Pullover.",
            "ar": "بلوفر أزرق."
          }
        ]
      },
      {
        "article": "das",
        "word": "T-Shirt",
        "plural": "die T-Shirts",
        "phonetic": "",
        "ar": "التيشيرت",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Ein weißes T-Shirt.",
            "ar": "تيشيرت أبيض."
          }
        ]
      },
      {
        "article": "der",
        "word": "Rock",
        "plural": "die Röcke",
        "phonetic": "",
        "ar": "التنورة / الجيبة",
        "note": "o تتحول إلى ö.",
        "examples": [
          {
            "text": "Ein kurzer Rock.",
            "ar": "تنورة قصيرة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Kleid",
        "plural": "die Kleider",
        "phonetic": "",
        "ar": "الفستان",
        "note": "تُجمع بإضافة er.",
        "examples": [
          {
            "text": "Ein schönes Kleid.",
            "ar": "فستان جميل."
          }
        ]
      },
      {
        "article": "der",
        "word": "Anzug",
        "plural": "die Anzüge",
        "phonetic": "",
        "ar": "البدلة",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Er trägt einen Anzug.",
            "ar": "يرتدي بدلة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 29,
    "level": "B1",
    "words": [
      {
        "article": "die",
        "word": "Socke",
        "plural": "die Socken",
        "phonetic": "",
        "ar": "الجورب / الشراب",
        "note": "غالباً في الجمع.",
        "examples": [
          {
            "text": "Warme Socken.",
            "ar": "جوارب دافئة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Hut",
        "plural": "die Hüte",
        "phonetic": "",
        "ar": "القبعة",
        "note": "u تتحول إلى ü.",
        "examples": [
          {
            "text": "Ein schöner Hut.",
            "ar": "قبعة جميلة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Mütze",
        "plural": "die Mützen",
        "phonetic": "",
        "ar": "الآيس كاب / الطاقية",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Im Winter eine Mütze.",
            "ar": "طاقية في الشتاء."
          }
        ]
      },
      {
        "article": "der",
        "word": "Schal",
        "plural": "die Schals",
        "phonetic": "",
        "ar": "الوشاح / الكوفية",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Ein langer Schal.",
            "ar": "كوفية طويلة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Brille",
        "plural": "die Brillen",
        "phonetic": "",
        "ar": "النظارة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Ich brauche eine Brille.",
            "ar": "أحتاج نظارة."
          }
        ]
      },
      {
        "article": "die",
        "word": "Sonnenbrille",
        "plural": "die Sonnenbrillen",
        "phonetic": "",
        "ar": "نظارة الشمس",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Wo ist meine Sonnenbrille?",
            "ar": "أين نظارة شمسي؟"
          }
        ]
      },
      {
        "article": "der",
        "word": "Ring",
        "plural": "die Ringe",
        "phonetic": "",
        "ar": "الخاتم",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Ein goldener Ring.",
            "ar": "خاتم ذهبي."
          }
        ]
      },
      {
        "article": "die",
        "word": "Kette",
        "plural": "die Ketten",
        "phonetic": "",
        "ar": "السلسلة / العقد",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine silberne Kette.",
            "ar": "سلسلة فضية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Regenschirm",
        "plural": "die Regenschirme",
        "phonetic": "",
        "ar": "الشمسية / المظلة",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Nimm den Regenschirm mit.",
            "ar": "خذ المظلة معك."
          }
        ]
      },
      {
        "article": "die",
        "word": "Kerze",
        "plural": "die Kerzen",
        "phonetic": "",
        "ar": "الشمعة",
        "note": "تُجمع بإضافة n.",
        "examples": [
          {
            "text": "Eine Kerze anzünden.",
            "ar": "إشعال شمعة."
          }
        ]
      },
      {
        "article": "das",
        "word": "Geschenk",
        "plural": "die Geschenke",
        "phonetic": "",
        "ar": "الهدية",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Danke für das Geschenk!",
            "ar": "شكراً على الهدية!"
          }
        ]
      },
      {
        "article": "der",
        "word": "Geburtstag",
        "plural": "die Geburtstage",
        "phonetic": "",
        "ar": "عيد الميلاد",
        "note": "Alles Gute zum Geburtstag!",
        "examples": [
          {
            "text": "Heute ist mein Geburtstag.",
            "ar": "اليوم عيد ميلادي."
          }
        ]
      },
      {
        "article": "die",
        "word": "Party",
        "plural": "die Partys",
        "phonetic": "",
        "ar": "الحفلة",
        "note": "تُجمع بإضافة s.",
        "examples": [
          {
            "text": "Wir machen eine Party.",
            "ar": "نعمل حفلة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Urlauber",
        "plural": "die Urlauber",
        "phonetic": "",
        "ar": "السائح / المصيف",
        "note": "نفس الشكل في الجمع.",
        "examples": [
          {
            "text": "Viele Urlauber in Dahab.",
            "ar": "سياح كثيرون في دهب."
          }
        ]
      },
      {
        "article": "der",
        "word": "Tourist",
        "plural": "die Touristen",
        "phonetic": "",
        "ar": "السائح",
        "note": "المؤنث die Touristin.",
        "examples": [
          {
            "text": "Die Touristen lieben das Meer.",
            "ar": "السياح يحبون البحر."
          }
        ]
      },
      {
        "article": "die",
        "word": "Rechnung",
        "plural": "die Rechnungen",
        "phonetic": "",
        "ar": "الحساب / الفاتورة",
        "note": "تنتهي بـ -ung مؤنثة.",
        "examples": [
          {
            "text": "Die Rechnung stimmt.",
            "ar": "الحساب صحيح."
          }
        ]
      },
      {
        "article": "der",
        "word": "Service",
        "plural": "(لا يُجمع)",
        "phonetic": "",
        "ar": "الخدمة",
        "note": "في المطاعم والفنادق.",
        "examples": [
          {
            "text": "Der Service ist top.",
            "ar": "الخدمة ممتازة."
          }
        ]
      }
    ]
  },
  {
    "lessonNum": 30,
    "level": "B1",
    "words": [
      {
        "article": "die",
        "word": "Qualität",
        "plural": "die Qualitäten",
        "phonetic": "",
        "ar": "الجودة",
        "note": "غالباً مفرد.",
        "examples": [
          {
            "text": "Hohe Qualität.",
            "ar": "جودة عالية."
          }
        ]
      },
      {
        "article": "der",
        "word": "Vorteil",
        "plural": "die Vorteile",
        "phonetic": "",
        "ar": "الميزة",
        "note": "عكسها Nachteil.",
        "examples": [
          {
            "text": "Ein großer Vorteil.",
            "ar": "ميزة كبيرة."
          }
        ]
      },
      {
        "article": "der",
        "word": "Nachteil",
        "plural": "die Nachteile",
        "phonetic": "",
        "ar": "العيب / السلبية",
        "note": "عكسها Vorteil.",
        "examples": [
          {
            "text": "Hat das einen Nachteil?",
            "ar": "هل لهذا عيب؟"
          }
        ]
      },
      {
        "article": "der",
        "word": "Unterschied",
        "plural": "die Unterschiede",
        "phonetic": "",
        "ar": "الفرق / الاختلاف",
        "note": "تُجمع بإضافة e.",
        "examples": [
          {
            "text": "Was ist der Unterschied?",
            "ar": "ما هو الفرق؟"
          }
        ]
      }
    ]
  }
];

  BATCH_500_DATA.forEach(group => {
    let targetLesson = CURRICULUM_DATA.de.lessons.find(l => l.num === group.lessonNum);
    if (targetLesson && Array.isArray(targetLesson.words)) {
      targetLesson.words.push(...group.words);
    }
  });
})();
