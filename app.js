/* WordFlow - المحرّك الرئيسي للتطبيق */
(function () {
  const state = {
    learnLang: localStorage.getItem("wf_learn_lang") || "de",
    nativeLang: localStorage.getItem("wf_native_lang") || "ar",
    activeTab: "lessons",
    selectedLesson: null
  };

  const els = {
    learnSelect: document.getElementById("learn-lang-select"),
    nativeSelect: document.getElementById("native-lang-select"),
    tabs: document.querySelectorAll(".tab"),
    panels: {
      lessons: document.getElementById("tab-lessons"),
      stories: document.getElementById("tab-stories"),
      quiz: document.getElementById("tab-quiz"),
      match: document.getElementById("tab-match")
    }
  };

  // النطق الصوتي عبر المتصفح
  function speak(text, langCode) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const info = window.WF_LANGS && window.WF_LANGS[langCode];
    utter.lang = (info && info.voice) ? info.voice : langCode;
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }
  window.wfSpeak = speak;

  // ملء قوائم اللغات
  function populateLangSelects() {
    const langs = Object.values(window.WF_LANGS || {});
    const optionsHtml = langs.map(l => `<option value="${l.code}">${l.flag} ${l.name}</option>`).join("");
    els.learnSelect.innerHTML = optionsHtml;
    els.nativeSelect.innerHTML = optionsHtml;

    if (!window.WF_LANGS[state.learnLang]) state.learnLang = langs[0]?.code || "de";
    if (!window.WF_LANGS[state.nativeLang]) state.nativeLang = "ar";

    els.learnSelect.value = state.learnLang;
    els.nativeSelect.value = state.nativeLang;

    els.learnSelect.onchange = () => {
      state.learnLang = els.learnSelect.value;
      state.selectedLesson = null;
      localStorage.setItem("wf_learn_lang", state.learnLang);
      renderActiveTab();
    };

    els.nativeSelect.onchange = () => {
      state.nativeLang = els.nativeSelect.value;
      localStorage.setItem("wf_native_lang", state.nativeLang);
      renderActiveTab();
    };
  }

  // تبديل التبويبات
  function bindTabs() {
    els.tabs.forEach(tab => {
      tab.onclick = () => {
        const target = tab.getAttribute("data-tab");
        state.activeTab = target;
        els.tabs.forEach(t => t.classList.toggle("active", t === tab));
        Object.entries(els.panels).forEach(([key, panel]) => {
          panel.classList.toggle("active", key === target);
        });
        renderActiveTab();
      };
    });
  }

  // عرض تبويب الدروس والكلمات
  function renderLessons() {
    const container = els.panels.lessons;
    const lang = state.learnLang;
    const info = (window.WF_LANGS && window.WF_LANGS[lang]) || { name: lang, dir: "ltr" };
    const lessons = (window.WF_LESSONS && window.WF_LESSONS[lang]) ? window.WF_LESSONS[lang] : [];
    const words = (window.WF_WORDS && window.WF_WORDS[lang]) ? window.WF_WORDS[lang] : [];

    if (!lessons.length) {
      container.innerHTML = `
        <div class="card">
          <h2>الدروس والكلمات (${info.name})</h2>
          <p class="muted">لا توجد دروس مضافة لهذه اللغة بعد في <code>lessons.js</code>.</p>
        </div>
      `;
      return;
    }

    const activeLessonNum = state.selectedLesson || lessons[0].num;
    const activeLesson = lessons.find(l => l.num === activeLessonNum) || lessons[0];
    const lessonWords = words.filter(w => w.lesson === activeLesson.num);

    container.innerHTML = `
      <div class="card">
        <div class="row" style="justify-content:space-between; margin-bottom:10px;">
          <h2 style="margin:0;">الدروس — ${info.flag || ""} ${info.name}</h2>
          <span class="badge">${lessons.length} دروس • ${words.length} كلمة</span>
        </div>
        <div class="row">
          ${lessons.map(l => `
            <button class="btn sm ${l.num === activeLesson.num ? "" : "secondary"}" data-lesson="${l.num}">
              درس ${l.num} (${l.level})
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="row" style="justify-content:space-between; margin-bottom:12px;">
          <div>
            <h2 style="margin:0;">درس ${activeLesson.num}: ${activeLesson.title}</h2>
            <span class="muted">المستوى: ${activeLesson.level}</span>
          </div>
          <span class="badge">${lessonWords.length} كلمات</span>
        </div>

        ${lessonWords.length ? lessonWords.map(w => {
          const fullWord = (w.article ? w.article + " " : "") + w.word;
          const safeWord = fullWord.replace(/'/g, "\\'");
          return `
            <div class="word-card">
              <div class="word-head">
                <div class="word-title" style="direction:${info.dir};">${fullWord}</div>
                <button class="btn secondary sm" onclick="wfSpeak('${safeWord}', '${lang}')">🔊 استمع</button>
              </div>
              <div class="word-meaning">${w.meaning}</div>
              <div class="word-meta">
                ${w.plural ? `الجمع: <strong>${w.plural}</strong>` : ""}
                ${w.plural && w.note ? " • " : ""}
                ${w.note ? w.note : ""}
              </div>
              ${Array.isArray(w.examples) && w.examples.length ? w.examples.map(ex => {
                const safeEx = ex.text.replace(/'/g, "\\'");
                return `
                  <div class="example">
                    <div class="row" style="justify-content:space-between; align-items:flex-start;">
                      <div class="ex-text" style="direction:${info.dir};">${ex.text}</div>
                      <button class="btn secondary sm" style="padding:2px 8px; font-size:11px;" onclick="wfSpeak('${safeEx}', '${lang}')">🔊</button>
                    </div>
                    <div class="ex-ar">${ex.ar}</div>
                  </div>
                `;
              }).join("") : ""}
            </div>
          `;
        }).join("") : `<p class="muted">لا توجد كلمات في هذا الدرس بعد. أضف كلمات له في <code>words.js</code>.</p>`}
      </div>
    `;

    container.querySelectorAll("button[data-lesson]").forEach(btn => {
      btn.onclick = () => {
        state.selectedLesson = parseInt(btn.getAttribute("data-lesson"), 10);
        renderLessons();
      };
    });
  }

  // عرض تبويب القصص
  function renderStories() {
    const container = els.panels.stories;
    const lang = state.learnLang;
    const info = (window.WF_LANGS && window.WF_LANGS[lang]) || { name: lang, dir: "ltr" };
    const stories = (window.WF_STORIES && window.WF_STORIES[lang]) ? window.WF_STORIES[lang] : [];

    if (!stories.length) {
      container.innerHTML = `
        <div class="card">
          <h2>القصص (${info.name})</h2>
          <p class="muted">لا توجد قصص مضافة لهذه اللغة بعد في <code>stories.js</code>.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = stories.map(st => {
      const fullText = st.lines.map(l => l.text).join(" ").replace(/'/g, "\\'");
      return `
        <div class="card">
          <div class="row" style="justify-content:space-between; margin-bottom:10px;">
            <div>
              <h2 style="margin:0;">${st.title}</h2>
              <span class="muted">${st.titleAr} • المستوى: ${st.level}</span>
            </div>
            <button class="btn secondary sm" onclick="wfSpeak('${fullText}', '${lang}')">🔊 قراءة القصة</button>
          </div>
          ${st.lines.map(line => {
            const safeLine = line.text.replace(/'/g, "\\'");
            return `
              <div class="example" style="margin-bottom:8px;">
                <div class="row" style="justify-content:space-between; align-items:flex-start;">
                  <div class="ex-text" style="direction:${info.dir}; font-size:15px;">${line.text}</div>
                  <button class="btn secondary sm" style="padding:2px 8px; font-size:11px;" onclick="wfSpeak('${safeLine}', '${lang}')">🔊</button>
                </div>
                <div class="ex-ar" style="margin-top:4px;">${line.ar}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }).join("");
  }

  function renderActiveTab() {
    if (state.activeTab === "lessons") renderLessons();
    else if (state.activeTab === "stories") renderStories();
    else if (state.activeTab === "quiz" && window.WFQuiz) window.WFQuiz.start(state.learnLang, els.panels.quiz);
    else if (state.activeTab === "match" && window.WFMatch) window.WFMatch.start(state.learnLang, els.panels.match);
  }

  // تشغيل التطبيق
  populateLangSelects();
  bindTabs();
  renderActiveTab();
})();
