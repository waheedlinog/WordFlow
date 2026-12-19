/* ============================================================================
   WordFlow - قسم القصص (stories.js)
   مسؤول عن: القصص القصيرة، الاسكربت، الترجمة، والنطق الصوتي
============================================================================ */

const STORIES_DATA = {
    de: [
        {
            id: 'de_cafe',
            level: 'A1',
            duration: '3 دقائق',
            title: 'Ein ruhiger Morgen im Café',
            titleAr: 'صباح هادئ في المقهى',
            lines: [
                { text: 'Guten Morgen! Ich möchte eine Tasse Kaffee, bitte.', ar: 'صباح الخير! أريد فنجان قهوة من فضلك.' },
                { text: 'Möchten Sie auch ein frisches Brot mit Käse?', ar: 'هل تريد أيضاً خبزاً طازجاً بالجبن؟' },
                { text: 'Ja, gern! Und ein Glas kaltes Wasser.', ar: 'نعم، بكل سرور! وكوب ماء بارد.' },
                { text: 'Die Rechnung, bitte. Das Essen schmeckt wunderbar!', ar: 'الفاتورة من فضلك. الطعام طعمه رائع!' }
            ]
        },
        {
            id: 'de_kitchen',
            level: 'A1',
            duration: '2 دقيقة',
            title: 'In der Küche',
            titleAr: 'في المطبخ',
            lines: [
                { text: 'Heute arbeite ich in einer großen Küche.', ar: 'اليوم أعمل في مطبخ كبير.' },
                { text: 'Ich brauche ein scharfes Messer und einen sauberen Teller.', ar: 'أحتاج سكيناً حادة وطبقاً نظيفاً.' },
                { text: 'Die Gäste kommen gleich ins Restaurant.', ar: 'الضيوف قادمون إلى المطعم حالاً.' }
            ]
        }
    ],
    en: [
        {
            id: 'en_cafe',
            level: 'A1',
            duration: '2 دقيقة',
            title: 'A Quiet Morning at the Café',
            titleAr: 'صباح هادئ في المقهى',
            lines: [
                { text: 'Good morning! I would like a cup of coffee, please.', ar: 'صباح الخير! أريد فنجان قهوة من فضلك.' },
                { text: 'Would you like fresh bread with cheese?', ar: 'هل تريد خبزاً طازجاً بالجبن؟' },
                { text: 'Yes, please! And a glass of cold water.', ar: 'نعم من فضلك! وكوب ماء بارد.' }
            ]
        }
    ],
    es: [
        {
            id: 'es_cafe',
            level: 'A1',
            duration: '2 دقيقة',
            title: 'Una mañana tranquila',
            titleAr: 'صباح هادئ',
            lines: [
                { text: '¡Buenos días! Un café, por favor.', ar: 'صباح الخير! قهوة من فضلك.' },
                { text: 'La cocina está muy limpia hoy.', ar: 'المطبخ نظيف جداً اليوم.' }
            ]
        }
    ]
};
