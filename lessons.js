/* ============================================================================
   WordFlow - قسم الدروس والكلمات (lessons.js)
   الدرس 1 (الألمانية A1): 30 كلمة كاملة (مفرد + جمع + شرح + 3 أمثلة)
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
                tip: 'في الألمانية تُكتب الأسماء دائماً بحرف كبير في بدايتها، وأداة الجمع هي die دائماً.',
                words: [
                    {
                        article: 'die', word: 'Küche', plural: 'die Küchen', phonetic: '[ˈkʏçə]', ar: 'المطبخ',
                        note: 'تُستخدم لمكان الطبخ المنزلي أو مطبخ المطعم، وتُستخدم أيضاً بمعنى أسلوب الطبخ.',
                        examples: [
                            { text: 'Die Küche ist heute sehr sauber.', ar: 'المطبخ نظيف جداً اليوم.' },
                            { text: 'Ich arbeite in einer großen Küche.', ar: 'أنا أعمل في مطبخ كبير.' },
                            { text: 'Die italienische Küche schmeckt wunderbar.', ar: 'المطبخ الإيطالي طعمه رائع.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Restaurant', plural: 'die Restaurants', phonetic: '[ʁɛstoˈʁɑ̃ː]', ar: 'المطعم',
                        note: 'كلمة أجنبية الأصل، لذلك تُجمع بإضافة حرف s في النهاية.',
                        examples: [
                            { text: 'Das Restaurant öffnet um neun Uhr.', ar: 'المطعم يفتح الساعة التاسعة.' },
                            { text: 'Wir gehen heute in ein gutes Restaurant.', ar: 'سنذهب اليوم إلى مطعم جيد.' },
                            { text: 'In dieser Stadt gibt es viele Restaurants.', ar: 'في هذه المدينة يوجد العديد من المطاعم.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Koch', plural: 'die Köche', phonetic: '[kɔx]', ar: 'الطباخ / الشيف',
                        note: 'للمؤنث نستخدم die Köchin. في الجمع يتحول حرف o إلى ö ويُضاف e.',
                        examples: [
                            { text: 'Der Koch bereitet das Essen vor.', ar: 'الشيف يُحضّر الطعام.' },
                            { text: 'Unser Koch kocht sehr gut italienisch.', ar: 'طباخنا يطبخ الإيطالي جيداً جداً.' },
                            { text: 'Die Köche arbeiten ab morgens zusammen.', ar: 'الطباخون يعملون معاً منذ الصباح.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Kellner', plural: 'die Kellner', phonetic: '[ˈkɛlnɐ]', ar: 'النادل / الجرسون',
                        note: 'للمؤنث نستخدم die Kellnerin. صيغة الجمع المذكر لا تتغير، تتغير الأداة فقط إلى die.',
                        examples: [
                            { text: 'Der Kellner bringt die Getränke.', ar: 'النادل يُحضر المشروبات.' },
                            { text: 'Entschuldigung, Herr Kellner, die Karte bitte!', ar: 'عفواً يا نادل، قائمة الطعام من فضلك!' },
                            { text: 'Die Kellner sind heute sehr freundlich.', ar: 'النُدُل ودودون جداً اليوم.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Gast', plural: 'die Gäste', phonetic: '[ɡast]', ar: 'الضيف / الزبون',
                        note: 'في الجمع يتحول حرف a إلى ä ويُضاف e في النهاية.',
                        examples: [
                            { text: 'Der Gast trinkt eine Tasse Kaffee.', ar: 'الضيف يشرب فنجان قهوة.' },
                            { text: 'Heute kommen viele Gäste ins Restaurant.', ar: 'اليوم يأتي العديد من الضيوف إلى المطعم.' },
                            { text: 'Der Gast ist sehr zufrieden mit dem Essen.', ar: 'الضيف راضٍ جداً عن الطعام.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Speisekarte', plural: 'die Speisekarten', phonetic: '[ˈʃpaɪ̯zəˌkaʁtə]', ar: 'قائمة الطعام (المنيو)',
                        note: 'كلمة مركبة من Speise (طعام) + Karte (بطاقة)، وأداتها دائماً تتبع الكلمة الثانية.',
                        examples: [
                            { text: 'Kann ich bitte die Speisekarte haben?', ar: 'هل يمكنني الحصول على قائمة الطعام من فضلك؟' },
                            { text: 'Die Speisekarte hat viele neue Gerichte.', ar: 'قائمة الطعام بها العديد من الأطباق الجديدة.' },
                            { text: 'Die Speisekarten liegen auf den Tischen.', ar: 'قوائم الطعام موجودة على الطاولات.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Bestellung', plural: 'die Bestellungen', phonetic: '[bəˈʃtɛlʊŋ]', ar: 'الطلب (الأوردر)',
                        note: 'أي اسم ينتهي بـ -ung يكون مؤنثاً (die) ويُجمع بإضافة -en.',
                        examples: [
                            { text: 'Die Bestellung ist gleich fertig.', ar: 'الطلب سيكون جاهزاً حالاً.' },
                            { text: 'Der Kellner schreibt die Bestellung auf.', ar: 'النادل يكتب الطلب.' },
                            { text: 'Am Abend gibt es viele Bestellungen.', ar: 'في المساء يوجد العديد من الطلبات.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Rechnung', plural: 'die Rechnungen', phonetic: '[ˈʁɛçnʊŋ]', ar: 'الفاتورة',
                        note: 'تُستخدم لطلب الحساب في المطعم أو الفاتورة عموماً.',
                        examples: [
                            { text: 'Die Rechnung, bitte!', ar: 'الفاتورة من فضلك!' },
                            { text: 'Kann ich die Rechnung mit Karte bezahlen?', ar: 'هل يمكنني دفع الفاتورة بالبطاقة؟' },
                            { text: 'Ich habe die Rechnungen schon geprüft.', ar: 'لقد راجعت الفواتير بالفعل.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Trinkgeld', plural: 'die Trinkgelder', phonetic: '[ˈtʁɪŋkɡɛlt]', ar: 'البقشيش / الإكرامية',
                        note: 'كلمة مركبة من trinken (يشرب) + Geld (مال).',
                        examples: [
                            { text: 'Der Gast gibt ein gutes Trinkgeld.', ar: 'الضيف يعطي بقشيشاً جيداً.' },
                            { text: 'Vielen Dank für das Trinkgeld!', ar: 'شكراً جزيلاً على البقشيش!' },
                            { text: 'Trinkgeld ist hier üblich.', ar: 'البقشيش أمر معتاد هنا.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Messer', plural: 'die Messer', phonetic: '[ˈmɛsɐ]', ar: 'السكين',
                        note: 'لا يتغير شكل الكلمة في الجمع، يتغير فقط الأداة من das إلى die.',
                        examples: [
                            { text: 'Das Messer liegt auf dem Tisch.', ar: 'السكين موضوع على الطاولة.' },
                            { text: 'Dieses Messer ist sehr scharf.', ar: 'هذه السكين حادة جداً.' },
                            { text: 'Die Messer sind schon sauber.', ar: 'السكاكين نظيفة بالفعل.' }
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
                    },
                    {
                        article: 'der', word: 'Löffel', plural: 'die Löffel', phonetic: '[ˈlœfl̩]', ar: 'الملعقة',
                        note: 'نفس الشكل في المفرد والجمع، تتغير الأداة فقط من der إلى die.',
                        examples: [
                            { text: 'Ich esse die Suppe mit einem Löffel.', ar: 'آكل الشوربة بملعقة.' },
                            { text: 'Der Löffel ist noch nicht sauber.', ar: 'الملعقة ليست نظيفة بعد.' },
                            { text: 'Leg die Löffel neben die Teller.', ar: 'ضع الملاعق بجانب الأطباق.' }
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
                        article: 'das', word: 'Glas', plural: 'die Gläser', phonetic: '[ɡlaːs]', ar: 'الكوب الزجاجي',
                        note: 'في الجمع يتحول حرف a إلى ä ويُضاف -er.',
                        examples: [
                            { text: 'Ein Glas Wasser, bitte.', ar: 'كوب ماء من فضلك.' },
                            { text: 'Das Glas ist voll mit Saft.', ar: 'الكوب مليء بالعصير.' },
                            { text: 'Stell die Gläser auf den Tisch.', ar: 'ضع الأكواب على الطاولة.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Tasse', plural: 'die Tassen', phonetic: '[ˈtasə]', ar: 'الفنجان / الكوب (للمشروبات الساخنة)',
                        note: 'تُستخدم للقهوة والشاي. تُجمع بإضافة n.',
                        examples: [
                            { text: 'Ich trinke morgens eine Tasse Kaffee.', ar: 'أشرب في الصباح فنجان قهوة.' },
                            { text: 'Die Tasse Tee ist sehr warm.', ar: 'فنجان الشاي دافئ جداً.' },
                            { text: 'Wir brauchen noch vier Tassen.', ar: 'نحتاج أربعة فناجين أخرى.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Tisch', plural: 'die Tische', phonetic: '[tɪʃ]', ar: 'الطاولة / الترابيزة',
                        note: 'تُجمع بإضافة حرف e في النهاية.',
                        examples: [
                            { text: 'Ist dieser Tisch noch frei?', ar: 'هل هذه الطاولة ما زالت متاحة؟' },
                            { text: 'Das Essen steht schon auf dem Tisch.', ar: 'الطعام موجود على الطاولة بالفعل.' },
                            { text: 'Alle Tische im Restaurant sind besetzt.', ar: 'جميع الطاولات في المطعم مشغولة.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Stuhl', plural: 'die Stühle', phonetic: '[ʃtuːl]', ar: 'الكرسي',
                        note: 'في الجمع يتحول حرف u إلى ü ويُضاف e.',
                        examples: [
                            { text: 'Der Stuhl ist sehr bequem.', ar: 'الكرسي مريح جداً.' },
                            { text: 'Bitte nimm einen Stuhl und setz dich.', ar: 'من فضلك خذ كرسياً واجلس.' },
                            { text: 'Die Stühle stehen um den Tisch.', ar: 'الكراسي موضوعة حول الطاولة.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Topf', plural: 'die Töpfe', phonetic: '[tɔpf]', ar: 'الحلة / القدر',
                        note: 'في الجمع يتحول حرف o إلى ö ويُضاف e.',
                        examples: [
                            { text: 'Die Suppe kocht im großen Topf.', ar: 'الشوربة تغلي في الحلة الكبيرة.' },
                            { text: 'Der Topf ist sehr heiß, Vorsicht!', ar: 'الحلة ساخنة جداً، احذر!' },
                            { text: 'Spül bitte die Töpfe nach dem Kochen.', ar: 'اغسل الحلل بعد الطبخ من فضلك.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Pfanne', plural: 'die Pfannen', phonetic: '[ˈpfanə]', ar: 'الطاسة / المقلاة',
                        note: 'تُجمع بإضافة حرف n فقط.',
                        examples: [
                            { text: 'Ich brate das Fleisch in der Pfanne.', ar: 'أقلي/أشوح اللحم في الطاسة.' },
                            { text: 'Die Pfanne braucht etwas Öl.', ar: 'الطاسة تحتاج قليلاً من الزيت.' },
                            { text: 'Diese Pfannen sind neu.', ar: 'هذه الطاسات جديدة.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Herd', plural: 'die Herde', phonetic: '[heːɐ̯t]', ar: 'البوتاجاز / الموقد',
                        note: 'تُجمع بإضافة حرف e.',
                        examples: [
                            { text: 'Der Herd ist noch an.', ar: 'البوتاجاز ما زال شغالاً.' },
                            { text: 'Stell den Topf auf den Herd.', ar: 'ضع الحلة على البوتاجاز.' },
                            { text: 'In der neuen Küche gibt es zwei Herde.', ar: 'في المطبخ الجديد يوجد بوتاجازان.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Kühlschrank', plural: 'die Kühlschränke', phonetic: '[ˈkyːlˌʃʁaŋk]', ar: 'الثلاجة',
                        note: 'كلمة مركبة من kühl (بارد) + Schrank (خزانة). الجمع يتبع كلمة Schrank.',
                        examples: [
                            { text: 'Die Milch steht im Kühlschrank.', ar: 'الحليب موجود في الثلاجة.' },
                            { text: 'Der Kühlschrank ist heute ganz voll.', ar: 'الثلاجة ممتلئة تماماً اليوم.' },
                            { text: 'Alle Kühlschränke müssen sauber sein.', ar: 'يجب أن تكون جميع الثلاجات نظيفة.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Ofen', plural: 'die Öfen', phonetic: '[ˈoːfn̩]', ar: 'الفرن',
                        note: 'في الجمع يتحول حرف o إلى ö فقط دون إضافة أحرف.',
                        examples: [
                            { text: 'Das Brot ist schon im Ofen.', ar: 'الخبز موجود في الفرن بالفعل.' },
                            { text: 'Der Ofen ist sehr heiß.', ar: 'الفرن ساخن جداً.' },
                            { text: 'Moderne Öfen arbeiten sehr schnell.', ar: 'الأفران الحديثة تعمل بسرعة كبيرة.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Salz', plural: 'die Salze', phonetic: '[zalt͡s]', ar: 'الملح',
                        note: 'غالباً تُستخدم مفردة كاسم غير معدود.',
                        examples: [
                            { text: 'Gib mir bitte das Salz.', ar: 'أعطني الملح من فضلك.' },
                            { text: 'Die Suppe braucht noch etwas Salz.', ar: 'الشوربة تحتاج قليلاً من الملح بعد.' },
                            { text: 'Zu viel Salz ist nicht gesund.', ar: 'الكثير من الملح ليس صحياً.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Pfeffer', plural: 'die Pfeffer', phonetic: '[ˈpfɛfɐ]', ar: 'الفلفل الأسود',
                        note: 'لا يتغير شكلها في الجمع.',
                        examples: [
                            { text: 'Ich mag Salz und Pfeffer auf dem Essen.', ar: 'أحب الملح والفلفل على الطعام.' },
                            { text: 'Der Pfeffer ist sehr scharf.', ar: 'الفلفل حار جداً.' },
                            { text: 'Wo steht der Pfeffer?', ar: 'أين الفلفل؟' }
                        ]
                    },
                    {
                        article: 'das', word: 'Öl', plural: 'die Öle', phonetic: '[øːl]', ar: 'الزيت',
                        note: 'مثل Olivenöl (زيت الزيتون). تُجمع بإضافة e.',
                        examples: [
                            { text: 'Ich benutze gern Olivenöl.', ar: 'أحب استخدام زيت الزيتون.' },
                            { text: 'Gieß ein wenig Öl in die Pfanne.', ar: 'صب قليلاً من الزيت في الطاسة.' },
                            { text: 'Italienische Öle schmecken sehr gut.', ar: 'الزيوت الإيطالية طعمها جيد جداً.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Soße', plural: 'die Soßen', phonetic: '[ˈzoːsə]', ar: 'الصوص / الصلصة',
                        note: 'تُكتب أيضاً Sauce، وتُجمع بإضافة n.',
                        examples: [
                            { text: 'Die Soße schmeckt fantastisch!', ar: 'الصوص طعمه رائع!' },
                            { text: 'Ich mache eine frische Tomatensoße.', ar: 'أنا أصنع صلصة طماطم طازجة.' },
                            { text: 'Wir servieren verschiedene Soßen.', ar: 'نحن نقدم صلصات متنوعة.' }
                        ]
                    },
                    {
                        article: 'der', word: 'Salat', plural: 'die Salate', phonetic: '[zaˈlaːt]', ar: 'السلطة',
                        note: 'تُجمع بإضافة حرف e في النهاية.',
                        examples: [
                            { text: 'Der Salat ist sehr frisch und gesund.', ar: 'السلطة طازجة وصحية جداً.' },
                            { text: 'Ich esse gern einen gemischten Salat.', ar: 'أحب أكل سلطة مشكلة.' },
                            { text: 'Alle Salate werden täglich vorbereitet.', ar: 'جميع السلطات تُحضّر يومياً.' }
                        ]
                    },
                    {
                        article: 'die', word: 'Suppe', plural: 'die Suppen', phonetic: '[ˈzʊpə]', ar: 'الشوربة / الحساء',
                        note: 'تُجمع بإضافة حرف n فقط.',
                        examples: [
                            { text: 'Die Suppe ist heute besonders lecker.', ar: 'الشوربة لذيذة بشكل خاص اليوم.' },
                            { text: 'Möchtest du eine warme Suppe essen?', ar: 'هل تريد أكل شوربة دافئة؟' },
                            { text: 'Im Winter kochen wir oft Suppen.', ar: 'في الشتاء نطبخ الشوربات كثيراً.' }
                        ]
                    },
                    {
                        article: 'das', word: 'Fleisch', plural: '(لا يُجمع عادةً)', phonetic: '[flaɪ̯ʃ]', ar: 'اللحم',
                        note: 'اسم غير معدود، يُستخدم بالمفرد فقط.',
                        examples: [
                            { text: 'Das Fleisch ist sehr zart und lecker.', ar: 'اللحم طري ولذيذ جداً.' },
                            { text: 'Ich schneide das Fleisch mit einem Messer.', ar: 'أقطع اللحم بسكين.' },
                            { text: 'Isst du gern Fleisch oder Fisch?', ar: 'هل تحب أكل اللحم أم السمك؟' }
                        ]
                    },
                    {
                        article: 'der', word: 'Fisch', plural: 'die Fische', phonetic: '[fɪʃ]', ar: 'السمك',
                        note: 'تُجمع بإضافة حرف e في النهاية.',
                        examples: [
                            { text: 'Frischer Fisch schmeckt am besten.', ar: 'السمك الطازج طعمه هو الأفضل.' },
                            { text: 'Heute gibt es Fisch mit Reis.', ar: 'اليوم يوجد سمك مع أرز.' },
                            { text: 'Im Meer gibt es viele bunte Fische.', ar: 'في البحر يوجد العديد من الأسماك الملونة.' }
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
