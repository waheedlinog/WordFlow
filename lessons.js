/* ============================================================================
   WordFlow - قسم الدروس والكلمات (lessons.js)
   مسؤول عن: بيانات الـ 30 درس، الكلمات، المفرد والجمع، الشرح، والـ 3 أمثلة
============================================================================ */

const TOTAL_LESSONS = 30;

const CURRICULUM_DATA = {
    de: {
        speechLang: 'de-DE',
        nameAr: 'الألمانية',
        lessons: [
            {
                num: 1,
                title: 'في المطبخ والمطعم',
                tip: 'في الألمانية تُجمع الأسماء بطرق مختلفة، وأداة الجمع دائماً die.',
                words: [
                    {
                        article: 'die', word: 'Küche', plural: 'die Küchen', phonetic: '[ˈkʏçə]', ar: 'المطبخ',
                        note: 'تُستخدم للمطبخ المنزلي أو مطبخ المطعم، وتُستخدم أيضاً بمعنى أسلوب الطبخ (مثل: die italienische Küche).',
                        examples: [
                            { text: 'Die Küche ist heute sehr sauber.', ar: 'المطبخ نظيف جداً اليوم.' },
                            { text: 'Ich arbeite in einer großen Küche.', ar: 'أنا أعمل في مطبخ كبير.' },
                            { text: 'Die italienische Küche schmeckt wunderbar.', ar: 'المطبخ الإيطالي طعمه رائع.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Messer', plural: 'die Messer', phonetic: '[ˈmɛsɐ]', ar: 'السكين',
                        note: 'كلمة Messer لا يتغير شكلها في الجمع، يتغير فقط الأداة من das إلى die.',
                        examples: [
                            { text: 'Das Messer liegt auf dem Tisch.', ar: 'السكين موضوع على الطاولة.' },
                            { text: 'Dieses Messer ist sehr scharf.', ar: 'هذه السكين حادة جداً.' },
                            { text: 'Die Messer sind schon sauber.', ar: 'السكاكين نظيفة بالفعل.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Gast', plural: 'die Gäste', phonetic: '[ɡast]', ar: 'الضيف / الزبون',
                        note: 'عند الجمع يضاف حرف e ويتحول حرف a إلى ä (Umlaut).',
                        examples: [
                            { text: 'Der Gast trinkt eine Tasse Kaffee.', ar: 'الضيف يشرب فنجان قهوة.' },
                            { text: 'Heute kommen viele Gäste ins Restaurant.', ar: 'اليوم يأتي العديد من الضيوف إلى المطعم.' },
                            { text: 'Der Gast ist sehr zufrieden mit dem Essen.', ar: 'الضيف راضٍ جداً عن الطعام.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Rechnung', plural: 'die Rechnungen', phonetic: '[ˈʁɛçnʊŋ]', ar: 'الفاتورة',
                        note: 'الأسماء التي تنتهي بـ -ung دائماً مؤنثة (die) وتُجمع بإضافة -en.',
                        examples: [
                            { text: 'Die Rechnung, bitte!', ar: 'الفاتورة من فضلك!' },
                            { text: 'Kann ich die Rechnung mit Karte bezahlen?', ar: 'هل يمكنني دفع الفاتورة بالبطاقة؟' },
                            { text: 'Ich habe die Rechnungen schon geprüft.', ar: 'لقد راجعت الفواتير بالفعل.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Teller', plural: 'die Teller', phonetic: '[ˈtɛlɐ]', ar: 'الطبق',
                        note: 'لا يتغير شكل الكلمة في الجمع، الأداة فقط تصبح die.',
                        examples: [
                            { text: 'Der Teller ist sehr heiß.', ar: 'الطبق ساخن جداً.' },
                            { text: 'Bitte bring drei saubere Teller.', ar: 'من فضلك أحضر ثلاثة أطباق نظيفة.' },
                            { text: 'Die Suppe ist schon auf dem Teller.', ar: 'الشوربة أصبحت في الطبق بالفعل.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Gabel', plural: 'die Gabeln', phonetic: '[ˈɡaːbl̩]', ar: 'الشوكة',
                        note: 'تُجمع بإضافة حرف n فقط في النهاية.',
                        examples: [
                            { text: 'Wo ist meine Gabel?', ar: 'أين شوكتي؟' },
                            { text: 'Ich brauche ein Messer und eine Gabel.', ar: 'أحتاج سكيناً وشوكة.' },
                            { text: 'Die Gabeln liegen in der Schublade.', ar: 'الشوك موجودة في الدرج.' }
                        ]
                    }
                ]
            },
            {
                num: 2,
                title: 'الطعام والمشروبات',
                tip: 'احفظ الأسماء التي ليس لها جمع عادةً مثل الماء والحليب.',
                words: [
                    {
                        article: 'das', word: 'Wasser', plural: 'die Wässer (نادر)', phonetic: '[ˈvasɐ]', ar: 'الماء',
                        note: 'كلمة Wasser تُستخدم عادةً بالمفرد كاسم غير معدود.',
                        examples: [
                            { text: 'Ich trinke jeden Tag viel Wasser.', ar: 'أشرب الكثير من الماء كل يوم.' },
                            { text: 'Ein Glas kaltes Wasser, bitte.', ar: 'كوب ماء بارد من فضلك.' },
                            { text: 'Das Wasser kocht schon.', ar: 'الماء يغلي بالفعل.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Brot', plural: 'die Brote', phonetic: '[bʁoːt]', ar: 'الخبز',
                        note: 'تُجمع بإضافة -e عندما نقصد أنواع أو أرغفة خبز متعددة.',
                        examples: [
                            { text: 'Das Brot schmeckt frisch und lecker.', ar: 'الخبز طعمه طازج ولذيذ.' },
                            { text: 'Wir kaufen zwei Brote beim Bäcker.', ar: 'نشتري رغيفين خبز من المخبز.' },
                            { text: 'Möchtest du Brot mit Käse?', ar: 'هل تريد خبزاً بالجبن؟' }
                        ]
                    },
                    {
                        article: 'der', word: 'Kaffee', plural: 'die Kaffees', phonetic: '[ˈkafe]', ar: 'القهوة',
                        note: 'عند طلب أكثر من فنجان قهوة نستخدم الجمع die Kaffees.',
                        examples: [
                            { text: 'Ich trinke morgens gern einen Kaffee.', ar: 'أحب شرب قهوة في الصباح.' },
                            { text: 'Der Kaffee ist heute sehr stark.', ar: 'القهوة اليوم قوية جداً.' },
                            { text: 'Zwei Kaffees, bitte!', ar: 'فنجانان من القهوة من فضلك!' }
                        ]
                    }
                ]
            }
        ]
    },
    en: {
        speechLang: 'en-US',
        nameAr: 'الإنجليزية',
        lessons: [
            {
                num: 1,
                title: 'في المطبخ والمطعم',
                tip: 'في الإنجليزية معظم الأسماء تُجمع بإضافة s أو es.',
                words: [
                    {
                        article: '', word: 'Kitchen', plural: 'Kitchens', phonetic: '/ˈkɪtʃɪn/', ar: 'المطبخ',
                        note: 'تُستخدم لمكان الطبخ في المنزل أو المطعم.',
                        examples: [
                            { text: 'The kitchen is very clean today.', ar: 'المطبخ نظيف جداً اليوم.' },
                            { text: 'I work in a busy Italian kitchen.', ar: 'أعمل في مطبخ إيطالي مزدحم.' },
                            { text: 'Most modern kitchens have good lighting.', ar: 'معظم المطابخ الحديثة بها إضاءة جيدة.' }
                        ]
                    },
                    {
                        article: '', word: 'Knife', plural: 'Knives', phonetic: '/naɪf/', ar: 'السكين',
                        note: 'حرف k صامت، وعند الجمع تتحول fe إلى ves.',
                        examples: [
                            { text: 'Please put the knife next to the plate.', ar: 'من فضلك ضع السكين بجانب الطبق.' },
                            { text: 'This chef knife is very sharp.', ar: 'سكين الشيف هذه حادة جداً.' },
                            { text: 'Wash all the knives carefully.', ar: 'اغسل جميع السكاكين بحذر.' }
                        ]
                    }
                ]
            }
        ]
    },
    es: {
        speechLang: 'es-ES',
        nameAr: 'الإسبانية',
        lessons: [
            {
                num: 1,
                title: 'التحيات والتعارف',
                tip: 'في الإسبانية الأسماء المذكرة غالباً تنتهي بـ o والمؤنثة بـ a.',
                words: [
                    {
                        article: 'la', word: 'cocina', plural: 'las cocinas', phonetic: '/koˈsina/', ar: 'المطبخ',
                        note: 'كلمة مؤنثة تأخذ الأداة la في المفرد و las في الجمع.',
                        examples: [
                            { text: 'La cocina está muy limpia hoy.', ar: 'المطبخ نظيف جداً اليوم.' },
                            { text: 'Trabajo en una cocina italiana.', ar: 'أعمل في مطبخ إيطالي.' },
                            { text: 'Me gusta la cocina española.', ar: 'أحب المطبخ الإسباني.' }
                        ]
                    }
                ]
            }
        ]
    }
};
