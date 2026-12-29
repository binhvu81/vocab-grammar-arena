(function (global) {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const CONTRACTIONS = [
    [/\bdon't\b/g, "do not"],
    [/\bdoesn't\b/g, "does not"],
    [/\bdidn't\b/g, "did not"],
    [/\bisn't\b/g, "is not"],
    [/\baren't\b/g, "are not"],
    [/\bwasn't\b/g, "was not"],
    [/\bweren't\b/g, "were not"],
    [/\bwon't\b/g, "will not"],
    [/\bcan't\b/g, "cannot"],
    [/\bcan not\b/g, "cannot"],
    [/\bcouldn't\b/g, "could not"],
    [/\bmustn't\b/g, "must not"],
    [/\bhaven't\b/g, "have not"],
    [/\bhasn't\b/g, "has not"],
    [/\bhadn't\b/g, "had not"],
    [/\bwouldn't\b/g, "would not"],
    [/\bshouldn't\b/g, "should not"],
    [/\bi'm\b/g, "i am"],
    [/\bit's\b/g, "it is"],
    [/\bthat's\b/g, "that is"],
    [/\bthere's\b/g, "there is"],
    [/\bwe're\b/g, "we are"],
    [/\bthey're\b/g, "they are"],
    [/\byou're\b/g, "you are"],
    [/\bi've\b/g, "i have"],
    [/\bwe've\b/g, "we have"],
    [/\bthey've\b/g, "they have"],
    [/\bi'll\b/g, "i will"],
    [/\bwe'll\b/g, "we will"],
    [/\bthey'll\b/g, "they will"],
    [/\bhe'll\b/g, "he will"],
    [/\bshe'll\b/g, "she will"],
    [/\byou'll\b/g, "you will"]
  ];

  function normalizeBaseGrammar(raw) {
    let s = String(raw || "")
      .replace(/[’‘`´]/g, "'")
      .trim()
      .toLowerCase()
      .replace(/\b(\d*)\s*a\.m\.?(?=\s|$|[.,;?!])/g, (_, d) => (d ? `${d} am` : "am"))
      .replace(/\b(\d*)\s*p\.m\.?(?=\s|$|[.,;?!])/g, (_, d) => (d ? `${d} pm` : "pm"))
      .replace(/\s+([,;])/g, "$1")
      .replace(/\s+/g, " ")
      .replace(/[.?!]+$/g, "")
      .trim();

    for (let i = 0; i < CONTRACTIONS.length; i++) {
      s = s.replace(CONTRACTIONS[i][0], CONTRACTIONS[i][1]);
    }
    return s.replace(/\s+/g, " ").trim();
  }

  function normalizeGrammarAnswer(raw, prefix) {
    let s = normalizeBaseGrammar(raw);
    if (prefix) {
      const pNorm = normalizeBaseGrammar(prefix).replace(/[.,;:?!]+$/g, "").trim();
      if (pNorm && s.startsWith(pNorm)) {
        const tail = s.slice(pNorm.length);
        if (/^[\s.,;:?!]/.test(tail)) {
          const stripped = tail.replace(/^[\s.,;:?!]+/, "").trim();
          if (stripped) s = stripped;
        }
      }
    }
    return s;
  }

  function gradeGrammarPro(items, userInputs) {
    const list = Array.isArray(items) ? items : [];
    const inputs = Array.isArray(userInputs) ? userInputs : [];

    const results = list.map((q, idx) => {
      const userRaw = String(inputs[idx] || "");
      const userNorm = normalizeGrammarAnswer(userRaw, q.prefix);
      const accepted = (Array.isArray(q.answers) ? q.answers : []).map((a) =>
        normalizeGrammarAnswer(a, q.prefix)
      );
      const isCorrect = Boolean(userNorm) && accepted.includes(userNorm);
      return {
        id: q.id,
        type: q.type,
        userRaw,
        isCorrect,
        displayAnswer: Array.isArray(q.answers) && q.answers.length ? q.answers[0] : ""
      };
    });

    const correctCount = results.filter((r) => r.isCorrect).length;
    const total = list.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score10 = total > 0 ? ((correctCount / total) * 10).toFixed(1) : "0.0";
    const points = correctCount * 100;

    return { results, correctCount, total, accuracy, score10, points };
  }

  const TYPE_META = {
    verb_form: { label: "Chia động từ", cls: "bg-sky-100 text-sky-800 border-sky-200" },
    word_form: { label: "Word Form", cls: "bg-violet-100 text-violet-800 border-violet-200" },
    error_fix: { label: "Sửa lỗi sai", cls: "bg-rose-100 text-rose-800 border-rose-200" },
    rewrite: { label: "Viết lại câu", cls: "bg-amber-100 text-amber-800 border-amber-200" }
  };

  const state = {
    lesson: null,
    activeItems: [],
    isRetryWrongMode: false,
    isSrsReview: false,
    grade: 6,
    onExit: null,
    onComplete: null,
    onNext: null,
    filterType: "all",
    openFormulas: new Set(),
    userInputs: [],
    startedAtMs: 0,
    submitted: false,
    lastResult: null
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function countAnsweredGP() {
    const total = state.activeItems.length;
    const answered = state.userInputs.filter((v) => String(v || "").trim().length > 0).length;
    return { answered, total };
  }

  function updateSubmitProgressUI() {
    const btn = getEl("gp-btn-submit");
    if (!btn || state.submitted) return;
    const { answered, total } = countAnsweredGP();
    btn.textContent = `✅ Nộp bài & Chấm điểm (Đã làm ${answered}/${total} câu)`;
  }

  function renderFilterBar() {
    const bar = getEl("gp-filter-bar");
    if (!bar) return;
    const tabs = [
      { id: "all", label: `Tất cả (${state.activeItems.length})` },
      { id: "verb_form", label: "Chia động từ" },
      { id: "word_form", label: "Word Form" },
      { id: "error_fix", label: "Sửa lỗi" },
      { id: "rewrite", label: "Viết lại câu" }
    ];
    bar.innerHTML = tabs
      .map((t) => {
        const active = state.filterType === t.id;
        return `
          <button type="button" data-gp-filter="${t.id}"
            class="shrink-0 px-3 py-1.5 min-h-[36px] rounded-full text-xs font-black border transition whitespace-nowrap ${
              active
                ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                : "bg-white hover:bg-slate-100 text-slate-600 border-slate-200"
            }">
            ${t.label}
          </button>`;
      })
      .join("");
  }

  function renderItems() {
    const listWrap = getEl("gp-items-list");
    if (!listWrap) return;

    const rows = state.activeItems
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => state.filterType === "all" || q.type === state.filterType);

    if (rows.length === 0) {
      listWrap.innerHTML = `<div class="p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-center text-sm font-bold text-slate-500">Không có câu hỏi nào thuộc dạng này.</div>`;
      return;
    }

    listWrap.innerHTML = rows
      .map(({ q, idx }) => {
        const meta = TYPE_META[q.type] || { label: "Tự luận", cls: "bg-slate-100 text-slate-700 border-slate-200" };
        const val = state.userInputs[idx] || "";
        const graded = state.lastResult ? state.lastResult.results[idx] : null;
        const formulaOpen = state.openFormulas.has(idx);

        let inputCls = "border-indigo-200 bg-slate-50/70 text-slate-900 focus:border-indigo-500 focus:bg-white";
        if (graded) {
          inputCls = graded.isCorrect
            ? "border-emerald-500 bg-emerald-50 text-emerald-900"
            : "border-rose-400 bg-rose-50 text-rose-900";
        }

        const prefixHtml =
          q.type === "rewrite" && q.prefix
            ? `<div class="text-xs sm:text-sm font-black text-indigo-700 bg-indigo-50/70 px-3 py-1.5 rounded-xl border border-indigo-100">→ ${escapeHtml(q.prefix)} <span class="text-slate-400 font-bold">...</span></div>`
            : "";

        const hintPlaceholder =
          q.type === "rewrite"
            ? q.prefix
              ? "Gõ phần tiếp theo của câu..."
              : "Viết lại câu hoàn chỉnh..."
            : q.type === "error_fix"
            ? "Gõ từ đã sửa đúng..."
            : "Gõ đáp án đúng...";

        const formulaHtml = q.formula
          ? `<div data-gp-formula-box="${idx}" class="${
              formulaOpen ? "" : "hidden "
            }px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-extrabold text-amber-900">💡 Công thức: ${escapeHtml(q.formula)}</div>`
          : "";

        const expHtml = graded
          ? `<div class="px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }">${
              graded.isCorrect
                ? "✅ Chính xác! "
                : `❌ Đáp án chuẩn: <span class="underline">${escapeHtml(graded.displayAnswer)}</span>. `
            }${escapeHtml(q.explanation || "")}</div>`
          : "";

        return `
          <div class="p-3.5 sm:p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="font-black text-xs sm:text-sm text-indigo-700">Câu ${idx + 1}</span>
                <span class="px-2 py-0.5 rounded-full border text-[11px] font-black ${meta.cls}">${meta.label}</span>
              </div>
              ${
                q.formula
                  ? `<button type="button" data-gp-formula="${idx}"
                      class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-black transition">
                      💡 ${formulaOpen ? "Ẩn công thức" : "Xem công thức"}
                    </button>`
                  : ""
              }
            </div>

            <div class="font-bold text-sm sm:text-base text-slate-900 leading-relaxed">${escapeHtml(q.prompt || "")}</div>
            ${prefixHtml}
            ${formulaHtml}

            <input type="text" data-gp-input="${idx}" value="${escapeHtml(val)}"
              ${state.submitted ? "readonly" : ""}
              autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
              placeholder="${hintPlaceholder}"
              class="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 font-bold text-sm sm:text-base outline-none transition ${inputCls}" />
            ${expHtml}
          </div>`;
      })
      .join("");
  }

  function renderResultBanner() {
    const banner = getEl("gp-result-banner");
    const submitWrap = getEl("gp-submit-wrap");
    const postActions = getEl("gp-post-actions");
    const retryWrongBtn = getEl("gp-btn-retry-wrong");
    if (!banner || !submitWrap || !postActions) return;

    if (!state.submitted || !state.lastResult) {
      banner.classList.add("hidden");
      submitWrap.classList.remove("hidden");
      postActions.classList.add("hidden");
      return;
    }

    const r = state.lastResult;
    const wrongCount = r.total - r.correctCount;
    const passed = r.accuracy >= 50;
    banner.classList.remove("hidden");
    banner.className = `card-base rounded-2xl p-4 border-2 shadow-sm space-y-1.5 ${
      passed
        ? "bg-emerald-50 border-emerald-300 text-emerald-950"
        : "bg-amber-50 border-amber-300 text-amber-950"
    }`;
    banner.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-black text-base sm:text-lg">
          ${state.isRetryWrongMode ? "🔄 Hoàn thành luyện lại câu sai!" : passed ? "🎉 Hoàn thành Tự luận Ngữ pháp!" : "💪 Cố gắng thêm nhé!"}
        </div>
        <div class="px-3 py-1 rounded-full bg-white border border-slate-200 font-black text-sm text-indigo-700">
          ${r.correctCount}/${r.total} câu đúng • ${r.score10} điểm (+${r.points}đ)
        </div>
      </div>
      <div class="text-xs sm:text-sm font-bold opacity-90">
        ${
          wrongCount === 0
            ? "Xuất sắc! Con đã làm đúng toàn bộ các câu tự luận."
            : `Còn ${wrongCount} câu chưa đúng — xem đáp án chuẩn bên dưới hoặc bấm "Làm lại các câu sai" để nắm chắc nhé!`
        }
      </div>`;

    if (retryWrongBtn) {
      retryWrongBtn.classList.toggle("hidden", wrongCount === 0);
      retryWrongBtn.textContent = `🔄 Làm lại ${wrongCount} câu sai`;
    }

    submitWrap.classList.add("hidden");
    postActions.classList.remove("hidden");
    const btnNext = getEl("gp-btn-next");
    if (btnNext) {
      btnNext.classList.toggle("hidden", typeof state.onNext !== "function");
    }
  }

  function handleSubmit() {
    if (!state.lesson || state.submitted) return;
    const prog = countAnsweredGP();
    if (prog.answered === 0) {
      if (typeof window !== "undefined" && typeof window.alert === "function") {
        window.alert("Con chưa nhập đáp án nào! Hãy làm ít nhất 1 câu trước khi nộp bài nhé.");
      }
      return;
    }
    if (prog.answered < prog.total && typeof window !== "undefined" && typeof window.confirm === "function") {
      const missing = prog.total - prog.answered;
      const ok = window.confirm(
        `Con mới làm ${prog.answered}/${prog.total} câu (còn ${missing} câu bỏ trống).\nCon vẫn muốn nộp bài ngay chứ?`
      );
      if (!ok) return;
    }
    const res = gradeGrammarPro(state.activeItems, state.userInputs);
    state.submitted = true;
    state.lastResult = res;

    renderResultBanner();
    renderItems();

    const elapsedSec = Math.max(1, Math.round((Date.now() - state.startedAtMs) / 1000));
    const wrongItems = state.activeItems.filter((_, idx) => !res.results[idx]?.isCorrect);
    const correctItems = state.activeItems.filter((_, idx) => res.results[idx]?.isCorrect);

    if (!state.isRetryWrongMode && typeof state.onComplete === "function") {
      state.onComplete({
        unitId: state.lesson.unitId,
        unitTitle: state.lesson.title,
        grade: state.grade,
        mode: "grammar-pro",
        score: res.points,
        accuracy: res.accuracy,
        correctCount: res.correctCount,
        total: res.total,
        elapsedSec,
        isSrsReview: state.isSrsReview,
        wrongItems,
        correctItems
      });
    }

    const banner = getEl("gp-result-banner");
    if (banner) banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function startRetryWrongRound() {
    if (!state.lastResult) return;
    const wrongItems = state.activeItems.filter((_, idx) => !state.lastResult.results[idx]?.isCorrect);
    if (wrongItems.length === 0) return;

    state.activeItems = wrongItems;
    state.isRetryWrongMode = true;
    state.filterType = "all";
    state.openFormulas = new Set();
    state.userInputs = new Array(wrongItems.length).fill("");
    state.submitted = false;
    state.lastResult = null;
    state.startedAtMs = Date.now();

    renderFilterBar();
    renderResultBanner();
    renderItems();
    updateSubmitProgressUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEventsOnce() {
    if (bindEventsOnce._bound) return;
    bindEventsOnce._bound = true;

    const btnBack = getEl("gp-btn-back");
    if (btnBack) btnBack.addEventListener("click", () => state.onExit && state.onExit());
    const btnLobby = getEl("gp-btn-lobby");
    if (btnLobby) btnLobby.addEventListener("click", () => state.onExit && state.onExit());
    const btnRetryAll = getEl("gp-btn-retry-all");
    if (btnRetryAll) {
      btnRetryAll.addEventListener("click", () => {
        if (state.lesson) {
          startLesson(state.lesson, {
            grade: state.grade,
            onExit: state.onExit,
            onComplete: state.onComplete
          });
        }
      });
    }
    const btnRetryWrong = getEl("gp-btn-retry-wrong");
    if (btnRetryWrong) btnRetryWrong.addEventListener("click", startRetryWrongRound);

    const filterBar = getEl("gp-filter-bar");
    if (filterBar) {
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-gp-filter]");
        if (!btn) return;
        state.filterType = btn.getAttribute("data-gp-filter") || "all";
        renderFilterBar();
        renderItems();
      });
    }

    const listWrap = getEl("gp-items-list");
    if (listWrap) {
      listWrap.addEventListener("click", (e) => {
        const fBtn = e.target.closest("[data-gp-formula]");
        if (!fBtn) return;
        const idx = Number(fBtn.getAttribute("data-gp-formula"));
        const isNowOpen = !state.openFormulas.has(idx);
        if (isNowOpen) state.openFormulas.add(idx);
        else state.openFormulas.delete(idx);
        // Toggle in-place to avoid re-rendering inputs & dismissing mobile keyboard
        const box = listWrap.querySelector(`[data-gp-formula-box="${idx}"]`);
        if (box) box.classList.toggle("hidden", !isNowOpen);
        fBtn.textContent = isNowOpen ? "💡 Ẩn công thức" : "💡 Xem công thức";
      });
      listWrap.addEventListener("input", (e) => {
        const inp = e.target.closest("[data-gp-input]");
        if (!inp || state.submitted) return;
        const idx = Number(inp.getAttribute("data-gp-input"));
        state.userInputs[idx] = inp.value;
        updateSubmitProgressUI();
      });
    }

    const btnSubmit = getEl("gp-btn-submit");
    if (btnSubmit) btnSubmit.addEventListener("click", handleSubmit);

    const btnNext = getEl("gp-btn-next");
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        if (typeof state.onNext === "function") state.onNext();
      });
    }
  }

  function startLesson(lesson, opts = {}) {
    if (!lesson) return;
    bindEventsOnce();

    const items = Array.isArray(lesson.items) ? lesson.items : [];
    state.lesson = lesson;
    state.activeItems = items;
    state.isRetryWrongMode = false;
    state.isSrsReview = Boolean(opts.isSrsReview);
    state.grade = Number(opts.grade) || 6;
    state.onExit = opts.onExit || null;
    state.onComplete = opts.onComplete || null;
    state.onNext = typeof opts.onNext === "function" ? opts.onNext : null;
    state.filterType = "all";
    state.openFormulas = new Set();
    state.userInputs = new Array(items.length).fill("");
    state.startedAtMs = Date.now();
    state.submitted = false;
    state.lastResult = null;

    const titleEl = getEl("gp-unit-title");
    const subEl = getEl("gp-unit-subtitle");
    if (titleEl) titleEl.textContent = lesson.title || "Tự luận Ngữ pháp";
    if (subEl) subEl.textContent = lesson.subtitle || `Tự luận nâng cao • ${items.length} câu`;

    renderFilterBar();
    renderResultBanner();
    renderItems();
    updateSubmitProgressUI();
  }

  global.VGAGrammarPro = {
    startLesson,
    gradeGrammarPro,
    normalizeGrammarAnswer
  };
})(typeof window !== "undefined" ? window : globalThis);
