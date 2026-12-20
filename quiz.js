/* WordFlow - كود المسابقات التفاعلية */
window.WFQuiz = {
  state: {
    questions: [],
    index: 0,
    score: 0,
    answered: false
  },

  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  buildQuestions(lang) {
    const words = (window.WF_WORDS && window.WF_WORDS[lang]) ? window.WF_WORDS[lang] : [];
    if (words.length < 2) return [];

    const pool = this.shuffle(words);
    const maxQ = Math.min(pool.length, 10);
    const questions = [];

    for (let i = 0; i < maxQ; i++) {
      const target = pool[i];
      const others = this.shuffle(words.filter(w => w.word !== target.word)).slice(0, 3);
      const options = this.shuffle([target, ...others]);
      questions.push({ target, options });
    }
    return questions;
  },

  start(lang, container) {
    this.state.questions = this.buildQuestions(lang);
    this.state.index = 0;
    this.state.score = 0;
    this.state.answered = false;
    this.render(lang, container);
  },

  render(lang, container) {
    const { questions, index, score } = this.state;

    if (!questions.length) {
      container.innerHTML = `
        <div class="card">
          <h2>المسابقات</h2>
          <p class="muted">أضف كلمتين على الأقل في هذه اللغة داخل <code>words.js</code> لتبدأ المسابقة.</p>
        </div>
      `;
      return;
    }

    if (index >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      container.innerHTML = `
        <div class="card" style="text-align:center;">
          <h2>انتهت المسابقة!</h2>
          <p style="font-size:28px; font-weight:800; color:var(--primary); margin:10px 0;">
            ${score} / ${questions.length} (${pct}%)
          </p>
          <p class="muted" style="margin-bottom:14px;">
            ${pct >= 80 ? "ممتاز يا بطل، استمر!" : pct >= 50 ? "أداء جيد، راجع الكلمات وجرّب تاني." : "بداية كويسة، راجع الدرس وحاول مرة أخرى."}
          </p>
          <button class="btn" id="quiz-restart-btn">مسابقة جديدة</button>
        </div>
      `;
      document.getElementById("quiz-restart-btn").onclick = () => this.start(lang, container);
      return;
    }

    const q = questions[index];
    const promptWord = (q.target.article ? q.target.article + " " : "") + q.target.word;
    const langInfo = window.WF_LANGS[lang] || { dir: "ltr" };

    container.innerHTML = `
      <div class="card">
        <div class="row" style="justify-content:space-between; margin-bottom:10px;">
          <h2 style="margin:0;">المسابقات</h2>
          <span class="badge">سؤال ${index + 1} من ${questions.length}</span>
        </div>
        <p class="muted">اختر المعنى الصحيح للكلمة التالية:</p>
        <div style="font-size:26px; font-weight:800; color:var(--primary); text-align:center; padding:16px 0; direction:${langInfo.dir};">
          ${promptWord}
        </div>
        <div class="quiz-options" id="quiz-options">
          ${q.options.map((opt, idx) => `
            <button class="quiz-option" data-idx="${idx}">${opt.meaning}</button>
          `).join("")}
        </div>
        <div id="quiz-feedback" style="margin-top:12px;"></div>
      </div>
    `;

    this.state.answered = false;
    const buttons = container.querySelectorAll(".quiz-option");
    buttons.forEach(btn => {
      btn.onclick = () => {
        if (this.state.answered) return;
        this.state.answered = true;

        const chosenIdx = parseInt(btn.getAttribute("data-idx"), 10);
        const chosen = q.options[chosenIdx];
        const isCorrect = chosen.word === q.target.word;

        if (isCorrect) {
          this.state.score++;
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
          buttons.forEach((b, i) => {
            if (q.options[i].word === q.target.word) b.classList.add("correct");
          });
        }

        const fb = document.getElementById("quiz-feedback");
        fb.innerHTML = `
          <div class="row" style="justify-content:space-between;">
            <span style="font-weight:700; color:${isCorrect ? "var(--ok)" : "var(--danger)"};">
              ${isCorrect ? "إجابة صحيحة!" : "إجابة غير صحيحة"}
            </span>
            <button class="btn sm" id="quiz-next-btn">
              ${index + 1 < questions.length ? "السؤال التالي" : "عرض النتيجة"}
            </button>
          </div>
        `;
        document.getElementById("quiz-next-btn").onclick = () => {
          this.state.index++;
          this.render(lang, container);
        };
      };
    });
  }
};
