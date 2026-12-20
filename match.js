/* WordFlow - كود لعبة المطابقة */
window.WFMatch = {
  state: {
    pairs: [],
    selectedLeft: null,
    selectedRight: null,
    matchedIds: new Set(),
    attempts: 0
  },

  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  start(lang, container) {
    const words = (window.WF_WORDS && window.WF_WORDS[lang]) ? window.WF_WORDS[lang] : [];
    const chosen = this.shuffle(words).slice(0, 6);

    this.state.pairs = chosen.map((w, idx) => ({
      id: idx,
      text: (w.article ? w.article + " " : "") + w.word,
      meaning: w.meaning
    }));
    this.state.selectedLeft = null;
    this.state.selectedRight = null;
    this.state.matchedIds = new Set();
    this.state.attempts = 0;

    this.render(lang, container);
  },

  render(lang, container) {
    const { pairs, matchedIds, attempts } = this.state;
    const langInfo = window.WF_LANGS[lang] || { dir: "ltr" };

    if (pairs.length < 2) {
      container.innerHTML = `
        <div class="card">
          <h2>لعبة المطابقة</h2>
          <p class="muted">أضف كلمتين على الأقل في هذه اللغة داخل <code>words.js</code> لتبدأ اللعبة.</p>
        </div>
      `;
      return;
    }

    const leftItems = this.shuffle(pairs);
    const rightItems = this.shuffle(pairs);

    container.innerHTML = `
      <div class="card">
        <div class="row" style="justify-content:space-between; margin-bottom:8px;">
          <h2 style="margin:0;">لعبة المطابقة</h2>
          <div class="row">
            <span class="badge" id="match-progress">${matchedIds.size} / ${pairs.length}</span>
            <span class="badge" id="match-attempts">المحاولات: ${attempts}</span>
          </div>
        </div>
        <p class="muted">اضغط على الكلمة ثم اضغط على معناها الصحيح للمطابقة.</p>

        <div class="match-grid">
          <div id="match-left" style="display:grid; gap:8px;">
            ${leftItems.map(item => `
              <button class="match-tile" data-side="left" data-id="${item.id}" style="direction:${langInfo.dir};">
                ${item.text}
              </button>
            `).join("")}
          </div>
          <div id="match-right" style="display:grid; gap:8px;">
            ${rightItems.map(item => `
              <button class="match-tile" data-side="right" data-id="${item.id}">
                ${item.meaning}
              </button>
            `).join("")}
          </div>
        </div>

        <div id="match-done" style="margin-top:14px; text-align:center;"></div>
        <div class="row" style="margin-top:12px; justify-content:center;">
          <button class="btn secondary sm" id="match-restart-btn">جولة جديدة</button>
        </div>
      </div>
    `;

    document.getElementById("match-restart-btn").onclick = () => this.start(lang, container);

    const tiles = container.querySelectorAll(".match-tile");
    tiles.forEach(tile => {
      tile.onclick = () => {
        const side = tile.getAttribute("data-side");
        const id = parseInt(tile.getAttribute("data-id"), 10);
        if (this.state.matchedIds.has(id)) return;

        // إلغاء التحديد السابق من نفس العمود
        container.querySelectorAll(`.match-tile[data-side="${side}"]`).forEach(t => {
          t.classList.remove("selected", "wrong");
        });
        tile.classList.add("selected");

        if (side === "left") {
          this.state.selectedLeft = { id, el: tile };
        } else {
          this.state.selectedRight = { id, el: tile };
        }

        if (this.state.selectedLeft && this.state.selectedRight) {
          this.state.attempts++;
          document.getElementById("match-attempts").textContent = `المحاولات: ${this.state.attempts}`;

          const L = this.state.selectedLeft;
          const R = this.state.selectedRight;

          if (L.id === R.id) {
            L.el.classList.remove("selected");
            R.el.classList.remove("selected");
            L.el.classList.add("matched");
            R.el.classList.add("matched");
            this.state.matchedIds.add(L.id);
            document.getElementById("match-progress").textContent = `${this.state.matchedIds.size} / ${pairs.length}`;

            if (this.state.matchedIds.size === pairs.length) {
              document.getElementById("match-done").innerHTML = `
                <div style="font-weight:700; color:var(--ok); font-size:16px;">
                  ممتاز! أنهيت كل الكلمات في ${this.state.attempts} محاولة.
                </div>
              `;
            }
          } else {
            L.el.classList.add("wrong");
            R.el.classList.add("wrong");
            setTimeout(() => {
              L.el.classList.remove("selected", "wrong");
              R.el.classList.remove("selected", "wrong");
            }, 450);
          }

          this.state.selectedLeft = null;
          this.state.selectedRight = null;
        }
      };
    });
  }
};
