/* ============================================================================
   WordFlow - محرّك التطبيق الرئيسي (app.js)
   يربط بين: langs.js + lessons.js + stories.js + واجهة index.html
============================================================================ */

const STORAGE_KEY = 'wordflow_modular_v1';
let userState = loadState();
let currentLang = userState.targetLang || 'de';
let currentVoice = userState.voiceId || 'male_calm';

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { xp: 75, targetLang: 'de', voiceId: 'male_calm', completed: [], userName: 'وحيد' };
}

function saveState() {
    try {
        userState.targetLang = currentLang;
        userState.voiceId = currentVoice;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (e) {}
    const xpEl = document.getElementById('xp-val');
    if (xpEl) xpEl.innerText = userState.xp;
    const progXp = document.getElementById('progress-xp');
    if (progXp) progXp.innerText = `${userState.xp} XP`;
    const nameEl = document.getElementById('progress-username');
    if (nameEl) nameEl.innerText = `أنت (${userState.userName || 'وحيد'})`;
}

function speakText(text) {
    if (typeof speakWordFlow === 'function') {
        speakWordFlow(text, currentLang, currentVoice);
    }
}

/* ==========================================
   1. خريطة المسار التفاعلية (30 درس + امتحان)
=========================================== */
function generateNodePositions() {
    const total = typeof TOTAL_LESSONS !== 'undefined' ? TOTAL_LESSONS : 30;
    const positions = [];
    const stepY = 92;
    const totalHeight = (total + 1) * stepY + 120;

    for (let i = 1; i <= total; i++) {
        const wave = Math.sin(i * 0.85);
        const xPercent = 50 + Math.round(wave * 24);
        const yPos = totalHeight - (i * stepY) - 60;
        positions.push({
            num: i,
            type: 'lesson',
            x: xPercent,
            y: yPos,
            labelSide: xPercent >= 50 ? 'left' : 'right'
        });
    }

    positions.push({ num: 'exam', type: 'exam', x: 50, y: 40, labelSide: 'left' });
    return { positions, totalHeight };
}

function getLessonStatus(num) {
    const total = typeof TOTAL_LESSONS !== 'undefined' ? TOTAL_LESSONS : 30;
    if (num === 'exam') {
        return userState.completed.length >= total ? 'current' : 'locked';
    }
    if (userState.completed.includes(num)) return 'done';
    let firstIncomplete = total + 1;
    for (let i = 1; i <= total; i++) {
        if (!userState.completed.includes(i)) {
            firstIncomplete = i;
            break;
        }
    }
    return num === firstIncomplete ? 'current' : 'locked';
}

function renderRoadmap() {
    const container = document.getElementById('roadmap-nodes');
    const wrapper = document.getElementById('roadmap-container');
    if (!container || !wrapper) return;

    const { positions, totalHeight } = generateNodePositions();
    wrapper.style.height = `${totalHeight}px`;
    container.innerHTML = '';

    const svg = wrapper.querySelector('svg');
    if (svg) {
        svg.setAttribute('viewBox', `0 0 360 ${totalHeight}`);
        const pts = positions.map(p => ({ x: (p.x / 100) * 360, y: p.y + 24 }));
        let dPath = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 1; i < pts.length; i++) {
            const prev = pts[i - 1];
            const curr = pts[i];
            const midY = (prev.y + curr.y) / 2;
            dPath += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
        }
        svg.innerHTML = `
            <path d="${dPath}" fill="none" stroke="#e4dac2" stroke-width="28" stroke-linecap="round" class="dark:opacity-25"/>
            <path d="${dPath}" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round" class="opacity-80 dark:opacity-20"/>
        `;
    }

    positions.forEach(l => {
        const status = getLessonStatus(l.num);
        const nodeWrap = document.createElement('div');
        nodeWrap.className = 'absolute flex items-center gap-3 -translate-x-1/2';
        nodeWrap.style.top = `${l.y}px`;
        nodeWrap.style.left = `${l.x}%`;

        let btnClass = 'node-locked text-[#7e7562] dark:text-sage-300';
        let icon = l.type === 'exam' ? '<i class="fa-solid fa-graduation-cap text-xl"></i>' : '<i class="fa-solid fa-lock text-sm"></i>';

        if (status === 'done') {
            btnClass = 'node-done text-white';
            icon = '<i class="fa-solid fa-check text-lg"></i>';
        } else if (status === 'current') {
            btnClass = 'node-current text-[#6e4c14]';
            icon = l.type === 'exam' ? '<i class="fa-solid fa-trophy text-xl"></i>' : '<i class="fa-solid fa-person-hiking text-xl"></i>';
        }

        const clickFn = l.type === 'exam' ? `openExamModal('${status}')` : `startLessonStepByStep(${l.num}, '${status}')`;
        const nodeBtn = `<button onclick="${clickFn}" class="w-14 h-11 rounded-full ${btnClass} flex items-center justify-center transition active:scale-95 shrink-0">${icon}</button>`;

        const labelText = l.type === 'exam' ? 'الامتحان النهائي' : `الدرس ${l.num}`;
        const statusText = status === 'done' ? 'مكتمل ✓' : (status === 'current' ? 'أنت هنا' : 'مقفل');
        const labelHtml = `
            <div class="text-right whitespace-nowrap cursor-pointer bg-white/85 dark:bg-[#242d29]/85 px-2.5 py-1 rounded-xl border border-[#e7e2d5] dark:border-sage-700/40" onclick="${clickFn}">
                <div class="text-xs font-extrabold text-sage-800 dark:text-white">${labelText}</div>
                <div class="text-[10px] font-bold ${status === 'done' ? 'text-sage-600' : status === 'current' ? 'text-[#b88424]' : 'text-sage-400'}">${statusText}</div>
            </div>
        `;

        nodeWrap.innerHTML = l.labelSide === 'right' ? `${labelHtml}${nodeBtn}` : `${nodeBtn}${labelHtml}`;
        container.appendChild(nodeWrap);
    });

    saveState();
}

/* ==========================================
   2. نظام دراسة الدرس كلمة بكلمة
=========================================== */
let activeLessonWords = [];
let activeLessonNum = null;
let activeWordIdx = 0;

function startLessonStepByStep(num, status) {
    if (status === 'locked') {
        showModal(`الدرس ${num} مقفل`, 'أكمل الدرس الحالي أولاً لفتح هذا الدرس.');
        return;
    }
    const langData = (typeof CURRICULUM_DATA !== 'undefined' && CURRICULUM_DATA[currentLang]) || CURRICULUM_DATA.de;
    const lesson = langData.lessons.find(l => l.num === num) || langData.lessons[(num - 1) % langData.lessons.length];
    activeLessonNum = num;
    activeLessonWords = lesson.words;
    activeWordIdx = 0;
    renderCurrentStepCard(lesson.title, lesson.tip);
    document.getElementById('info-modal').classList.remove('hidden');
}

function renderCurrentStepCard(title, tip) {
    const w = activeLessonWords[activeWordIdx];
    const total = activeLessonWords.length;
    const pct = Math.round(((activeWordIdx + 1) / total) * 100);
    const fullWord = (w.article ? w.article + ' ' : '') + w.word;
    const safeWord = fullWord.replace(/'/g, "\\'");

    const exList = w.examples ? w.examples : (w.ex ? [{ text: w.ex, ar: '' }] : []);
    const examplesHtml = exList.map((ex, i) => {
        const safeEx = ex.text.replace(/'/g, "\\'");
        return `
            <div class="p-2.5 rounded-2xl bg-white/90 dark:bg-[#1a211e]/80 flex items-start justify-between gap-2 text-right border border-sage-100 dark:border-sage-700/40">
                <div class="flex-1">
                    <div class="text-xs font-bold text-sage-800 dark:text-sage-100 latin-text text-left">${i + 1}. ${ex.text}</div>
                    ${ex.ar ? `<div class="text-[11px] text-sage-500 dark:text-sage-300 mt-1">${ex.ar}</div>` : ''}
                </div>
                <button onclick="speakText('${safeEx}')" class="w-8 h-8 rounded-xl bg-sage-100 dark:bg-sage-800 text-sage-700 dark:text-sage-200 shrink-0 flex items-center justify-center">
                    <i class="fa-solid fa-play text-[10px]"></i>
                </button>
            </div>
        `;
    }).join('');

    document.getElementById('modal-title').innerText = `الدرس ${activeLessonNum}: ${title}`;
    document.getElementById('modal-body').innerHTML = `
        <div class="mb-3">
            <div class="flex justify-between text-[11px] font-bold text-sage-500 mb-1">
                <span>كلمة ${activeWordIdx + 1} من ${total}</span>
                <span>${pct}%</span>
            </div>
            <div class="w-full h-2.5 bg-sage-100 dark:bg-sage-800 rounded-full overflow-hidden">
                <div class="h-full bg-sage-600 rounded-full transition-all duration-300" style="width:${pct}%"></div>
            </div>
        </div>

        <div class="p-4 rounded-3xl bg-sage-50 dark:bg-sage-800/60 border border-sage-200/70 dark:border-sage-700/50 text-center mb-4 space-y-3">
            <div>
                <div class="text-2xl font-extrabold text-sage-800 dark:text-white latin-text">
                    ${w.article ? `<span class="text-sage-600 dark:text-sage-300">${w.article}</span> ` : ''}${w.word}
                </div>
                <div class="text-xs text-sage-500 mt-0.5">${w.phonetic || ''}</div>
                ${w.plural ? `<div class="inline-block mt-2 px-3 py-1 rounded-full bg-white dark:bg-[#1a211e] text-[11px] font-bold text-sage-700 dark:text-sage-200 border border-sage-200/70 dark:border-sage-700/50 latin-text">الجمع: ${w.plural}</div>` : ''}
            </div>

            <button onclick="speakText('${safeWord}')" class="px-4 py-1.5 rounded-full bg-white dark:bg-[#1a211e] text-sage-700 dark:text-sage-200 text-xs font-extrabold shadow-sm">
                <i class="fa-solid fa-volume-high ml-1"></i> استمع للكلمة
            </button>

            <div class="text-lg font-extrabold text-sage-700 dark:text-sage-100 border-t border-sage-200/70 dark:border-sage-700/40 pt-2">
                ${w.ar}
            </div>

            ${w.note ? `<div class="text-[11px] bg-[#f2ebe1] dark:bg-[#332c24] text-[#6b4f2e] dark:text-[#e5c9a3] p-2.5 rounded-xl text-right leading-relaxed"><i class="fa-solid fa-lightbulb ml-1"></i> ${w.note}</div>` : ''}

            <div class="space-y-2 text-right">
                <div class="text-[11px] font-extrabold text-sage-600 dark:text-sage-300">أمثلة الاستخدام:</div>
                ${examplesHtml}
            </div>
        </div>

        <button onclick="nextLessonStep('${title.replace(/'/g, "\\'")}', '${(tip || '').replace(/'/g, "\\'")}')" class="w-full py-3 rounded-2xl bg-sage-600 hover:bg-sage-700 text-white font-extrabold text-sm shadow-sm">
            ${activeWordIdx + 1 < total ? 'التالي ←' : 'إتمام الدرس وفتح التالي (+25 XP) ✓'}
        </button>
    `;
}

function nextLessonStep(title, tip) {
    if (activeWordIdx + 1 < activeLessonWords.length) {
        activeWordIdx++;
        renderCurrentStepCard(title, tip);
    } else {
        if (!userState.completed.includes(activeLessonNum)) {
            userState.completed.push(activeLessonNum);
            userState.xp += 25;
        }
        saveState();
        renderRoadmap();
        closeModal();
    }
}

function openExamModal(status) {
    const total = typeof TOTAL_LESSONS !== 'undefined' ? TOTAL_LESSONS : 30;
    if (status === 'locked') {
        showModal('الامتحان النهائي مقفل', `أكمل جميع الـ ${total} درساً أولاً (${userState.completed.length} / ${total}).`);
        return;
    }
    showModal('الامتحان النهائي 🎉', 'مبروك! أكملت كل الدروس الـ 30. يمكنك الآن بدء امتحان المستوى النهائي (+100 XP).');
}

/* ==========================================
   3. عرض القصص من stories.js
=========================================== */
function renderStories() {
    const listEl = document.getElementById('stories-list');
    if (!listEl || typeof STORIES_DATA === 'undefined') return;
    const stories = STORIES_DATA[currentLang] || STORIES_DATA.de || [];

    listEl.innerHTML = stories.map(st => `
        <div onclick="openStoryModal('${st.id}')" class="bg-white dark:bg-[#242d29] p-4 rounded-2xl border border-[#e6e0d2] dark:border-sage-700/40 shadow-sm cursor-pointer active:scale-[0.99] transition">
            <div class="flex justify-between items-center mb-1">
                <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-[#f2ebe1] text-[#8a6532]">${st.level}</span>
                <span class="text-xs text-sage-500">${st.duration}</span>
            </div>
            <h3 class="font-extrabold text-base text-sage-800 dark:text-white latin-text text-left mt-1">${st.title}</h3>
            <p class="text-xs text-sage-600 dark:text-sage-300 mt-0.5">${st.titleAr}</p>
        </div>
    `).join('');
}

function openStoryModal(id) {
    const stories = (typeof STORIES_DATA !== 'undefined' && STORIES_DATA[currentLang]) || [];
    const st = stories.find(s => s.id === id);
    if (!st) return;

    const linesHtml = st.lines.map((ln, i) => {
        const safe = ln.text.replace(/'/g, "\\'");
        return `
            <div class="p-3 rounded-2xl bg-sage-50 dark:bg-sage-800/60 border border-sage-200/70 dark:border-sage-700/40 flex items-start justify-between gap-2">
                <div class="flex-1 text-right">
                    <div class="text-sm font-bold text-sage-800 dark:text-white latin-text text-left">${ln.text}</div>
                    <div class="text-xs text-sage-500 dark:text-sage-300 mt-1">${ln.ar}</div>
                </div>
                <button onclick="speakText('${safe}')" class="w-8 h-8 rounded-xl bg-white dark:bg-[#1a211e] text-sage-700 dark:text-sage-200 shrink-0 flex items-center justify-center shadow-sm">
                    <i class="fa-solid fa-play text-[10px]"></i>
                </button>
            </div>
        `;
    }).join('');

    document.getElementById('modal-title').innerText = st.titleAr;
    document.getElementById('modal-body').innerHTML = `<div class="space-y-2.5 mb-4">${linesHtml}</div><button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-sage-600 text-white font-bold text-sm">إغلاق</button>`;
    document.getElementById('info-modal').classList.remove('hidden');
}

/* ==========================================
   4. التبويبات والقائمة العلوية (اللغات + الصوت + الاسم)
=========================================== */
function switchTab(tab) {
    ['lessons', 'stories', 'progress'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab);
        const btn = document.getElementById(`nav-${t}`);
        btn.className = t === tab
            ? 'flex flex-col items-center justify-center gap-1 text-sage-700 dark:text-sage-200 bg-sage-100/70 dark:bg-sage-800/60 transition'
            : 'flex flex-col items-center justify-center gap-1 text-sage-500 dark:text-sage-400 transition';
    });
    if (tab === 'stories') renderStories();
}

function toggleTopMenu(e) {
    if (e) e.stopPropagation();
    document.getElementById('top-menu').classList.toggle('hidden');
}
document.addEventListener('click', () => document.getElementById('top-menu').classList.add('hidden'));

function openMenuInfo(type) {
    document.getElementById('top-menu').classList.add('hidden');
    if (type === 'lang' && typeof LANG_META !== 'undefined') {
        const btns = ['de', 'en', 'es'].map(code => {
            const m = LANG_META[code];
            const active = currentLang === code;
            return `<button onclick="setLang('${code}')" class="p-3 rounded-xl font-bold text-sm border ${active ? 'bg-sage-600 text-white border-sage-600' : 'bg-sage-50 dark:bg-sage-800 border-sage-200 dark:border-sage-700'}">${m.flag} ${m.nameAr}</button>`;
        }).join('');
        document.getElementById('modal-title').innerText = 'اختر لغة التعلم';
        document.getElementById('modal-body').innerHTML = `<div class="grid grid-cols-1 gap-2">${btns}</div>`;
        document.getElementById('info-modal').classList.remove('hidden');
        return;
    }
    if (type === 'voice' && typeof VOICE_PERSONAS !== 'undefined') {
        const vBtns = VOICE_PERSONAS.map(v => {
            const active = currentVoice === v.id;
            return `<button onclick="setVoice('${v.id}')" class="w-full text-right p-3 rounded-xl font-bold text-sm border flex items-center justify-between ${active ? 'bg-sage-600 text-white border-sage-600' : 'bg-sage-50 dark:bg-sage-800 border-sage-200 dark:border-sage-700'}"><span>${v.name}</span><span class="text-xs opacity-80">${v.role}</span></button>`;
        }).join('');
        document.getElementById('modal-title').innerText = 'ضبط الشخصية الصوتية';
        document.getElementById('modal-body').innerHTML = `<div class="space-y-2">${vBtns}</div>`;
        document.getElementById('info-modal').classList.remove('hidden');
        return;
    }
    if (type === 'profile') {
        document.getElementById('modal-title').innerText = 'تعديل الاسم الشخصي';
        document.getElementById('modal-body').innerHTML = `
            <input id="name-input" type="text" value="${userState.userName || 'وحيد'}" class="w-full p-3 rounded-xl border border-sage-200 dark:border-sage-700 bg-sage-50 dark:bg-sage-800 text-sage-800 dark:text-white mb-3 font-bold">
            <button onclick="saveUserName()" class="w-full py-2.5 rounded-xl bg-sage-600 text-white font-bold text-sm">حفظ الاسم</button>
        `;
        document.getElementById('info-modal').classList.remove('hidden');
    }
}

function setLang(code) { currentLang = code; saveState(); renderRoadmap(); renderStories(); closeModal(); }
function setVoice(id) { currentVoice = id; saveState(); speakText('Guten Morgen!'); closeModal(); }
function saveUserName() {
    const val = document.getElementById('name-input')?.value?.trim();
    if (val) { userState.userName = val; saveState(); }
    closeModal();
}

function showModal(title, body) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-body').innerHTML = `<p class="mb-4">${body}</p><button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-sage-600 text-white font-bold text-sm">إغلاق</button>`;
    document.getElementById('info-modal').classList.remove('hidden');
}
function closeModal() { document.getElementById('info-modal').classList.add('hidden'); }
document.getElementById('theme-btn').addEventListener('click', () => document.documentElement.classList.toggle('dark'));
/* ============================================================================
   WordFlow - منع تكرار الكلمات تلقائياً عبر جميع الدروس والمستويات
============================================================================ */
function removeDuplicateWords(langCode) {
    const langData = CURRICULUM_DATA?.[langCode];
    if (!langData || !Array.isArray(langData.lessons)) return 0;

    const seenWords = new Set();
    let removedCount = 0;

    langData.lessons.forEach(lesson => {
        if (!Array.isArray(lesson.words)) return;
        const uniqueWords = [];

        lesson.words.forEach(item => {
            const normalized = (item.word || '').trim().toLowerCase();
            if (!normalized) return;

            if (!seenWords.has(normalized)) {
                seenWords.add(normalized);
                uniqueWords.push(item);
            } else {
                removedCount++;
            }
        });

        lesson.words = uniqueWords;
    });

    console.log(`[WordFlow - ${langCode}] الكلمات الفريدة: ${seenWords.size} | المكرر اللي اتشال: ${removedCount}`);
    return seenWords.size;
}

// تنظيف التكرار تلقائياً لكل اللغات قبل رسم الخريطة
['de', 'en', 'es'].forEach(code => removeDuplicateWords(code));

renderRoadmap();
renderStories();
