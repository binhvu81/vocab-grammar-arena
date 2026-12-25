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

  function highlightEvidences(paragraph, evidences) {
    const text = String(paragraph || "");
    const list = (Array.isArray(evidences) ? evidences : [])
      .map((e) => String(e || "").trim())
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);

    // Đánh dấu khoảng [start, end] trên văn bản gốc trước khi bọc <mark> để tuyệt đối không làm hỏng thẻ HTML
    const ranges = [];
    list.forEach((ev) => {
      const idx = text.indexOf(ev);
      if (idx !== -1) {
        ranges.push([idx, idx + ev.length]);
      }
    });
    if (!ranges.length) return escapeHtml(text);

    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      const cur = ranges[i];
      if (cur[0] <= prev[1]) {
        prev[1] = Math.max(prev[1], cur[1]);
      } else {
        merged.push(cur);
      }
    }

    let out = "";
    let cursor = 0;
    merged.forEach(([s, e]) => {
      if (s > cursor) out += escapeHtml(text.slice(cursor, s));
      out += `<mark class="bg-amber-200 text-slate-900 px-1 rounded font-bold">${escapeHtml(text.slice(s, e))}</mark>`;
      cursor = e;
    });
    if (cursor < text.length) out += escapeHtml(text.slice(cursor));
    return out;
  }

  function gradeReadingLesson(lesson, clozeSelections, compSelections) {
    const clozeQs = Array.isArray(lesson?.cloze?.questions) ? lesson.cloze.questions : [];
    const compQs = Array.isArray(lesson?.comprehension?.questions) ? lesson.comprehension.questions : [];
    const cSel = Array.isArray(clozeSelections) ? clozeSelections : [];
    const rSel = Array.isArray(compSelections) ? compSelections : [];

    const clozeResults = clozeQs.map((q, idx) => {
      const selected = Number.isInteger(cSel[idx]) ? cSel[idx] : -1;
      return { selected, isCorrect: selected === q.correctIndex, correctIndex: q.correctIndex };
    });

    const compResults = compQs.map((q, idx) => {
      const selected = Number.isInteger(rSel[idx]) ? rSel[idx] : -1;
      return { selected, isCorrect: selected === q.correctIndex, correctIndex: q.correctIndex };
    });

    const clozeCorrect = clozeResults.filter((r) => r.isCorrect).length;
    const compCorrect = compResults.filter((r) => r.isCorrect).length;
    const correctCount = clozeCorrect + compCorrect;
    const total = clozeQs.length + compQs.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score10 = total > 0 ? ((correctCount / total) * 10).toFixed(1) : "0.0";
    const points = correctCount * 100;

    return {
      clozeResults,
      compResults,
      clozeCorrect,
      compCorrect,
      correctCount,
      total,
      accuracy,
      score10,
      points
    };
  }

  const state = {
    lesson: null,
    grade: 6,
    onExit: null,
    onComplete: null,
    onNext: null,
    activePart: 1, // 1 = Cloze, 2 = Comprehension
    mobilePassageCollapsed: false,
    startedAtMs: 0,
    submitted: false,
    clozeSelections: [],
    compSelections: [],
    lastResult: null
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function countAnsweredReading() {
    if (!state.lesson) return { answered: 0, total: 0, p1Ans: 0, p2Ans: 0, p2Total: 0 };
    const p1Ans = state.clozeSelections.filter((v) => Number.isInteger(v) && v >= 0).length;
    const p2Ans = state.compSelections.filter((v) => Number.isInteger(v) && v >= 0).length;
    const p1Total = state.lesson.cloze?.questions?.length || 0;
    const p2Total = state.lesson.comprehension?.questions?.length || 0;
    return { answered: p1Ans + p2Ans, total: p1Total + p2Total, p1Ans, p2Ans, p2Total };
  }

  function updateSubmitProgressUI() {
    const btn = getEl("rd-btn-submit");
    if (!btn || state.submitted) return;
    const { answered, total } = countAnsweredReading();
    btn.textContent = `✅ Nộp bài & Chấm điểm (Đã làm ${answered}/${total} câu)`;
  }

  function renderTabs() {
    const btn1 = getEl("rd-tab-part1");
    const btn2 = getEl("rd-tab-part2");
    const isP1 = state.activePart === 1;
    if (btn1) {
      btn1.className = `btn-game min-w-0 py-2.5 px-2.5 min-h-[44px] rounded-xl border-2 font-black text-xs sm:text-sm transition truncate ${
        isP1
          ? "bg-teal-600 text-white border-teal-700 shadow-sm"
          : "bg-white hover:bg-teal-50 text-slate-700 border-slate-200"
      }`;
    }
    if (btn2) {
      btn2.className = `btn-game min-w-0 py-2.5 px-2.5 min-h-[44px] rounded-xl border-2 font-black text-xs sm:text-sm transition truncate ${
        !isP1
          ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
          : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
      }`;
    }
  }

  function renderPassage() {
    const passageBox = getEl("rd-passage-content");
    const passageTitle = getEl("rd-passage-title");
    const toggleBtn = getEl("rd-btn-toggle-passage");
    const passageCard = getEl("rd-passage-card");
    if (!passageBox || !state.lesson) return;

    if (toggleBtn) {
      toggleBtn.textContent = state.mobilePassageCollapsed
        ? "📖 Mở rộng bài đọc"
        : "📖 Thu gọn bài đọc";
    }
    if (passageCard) {
      passageCard.classList.toggle("hidden", state.mobilePassageCollapsed);
      passageCard.classList.add("lg:block");
    }

    if (state.activePart === 1) {
      const cloze = state.lesson.cloze || {};
      if (passageTitle) passageTitle.textContent = cloze.title || "Part 1: Cloze Test (Đọc điền từ)";
      let text = escapeHtml(cloze.passage || "");
      text = text.replace(/\((\d+)\)\s*_*/g, (_m, num) => {
        const idx = Number(num) - 1;
        const q = (cloze.questions || [])[idx];
        const selIdx = state.clozeSelections[idx];
        const chosen = q && Number.isInteger(selIdx) && selIdx >= 0 ? q.options[selIdx] : null;
        if (state.submitted && state.lastResult) {
          const g = state.lastResult.clozeResults[idx];
          const rightWord = q ? q.options[q.correctIndex] : "";
          const badgeCls = g?.isCorrect
            ? "bg-emerald-100 text-emerald-800 border-emerald-300"
            : "bg-rose-100 text-rose-800 border-rose-300";
          return `<span class="inline-block px-1.5 py-0.5 mx-0.5 rounded-lg border font-black text-xs sm:text-sm ${badgeCls}">(${num}) ${escapeHtml(rightWord)}</span>`;
        }
        return `<span class="inline-block px-1.5 py-0.5 mx-0.5 rounded-lg border font-black text-xs sm:text-sm ${
          chosen
            ? "bg-teal-100 text-teal-900 border-teal-300"
            : "bg-slate-100 text-slate-600 border-slate-300"
        }">(${num}) ${chosen ? escapeHtml(chosen) : "_____"}</span>`;
      });
      passageBox.innerHTML = `<p class="text-sm sm:text-base text-slate-800 leading-relaxed font-semibold">${text}</p>`;
    } else {
      const comp = state.lesson.comprehension || {};
      if (passageTitle) passageTitle.textContent = comp.title || "Part 2: Reading Comprehension (Đọc hiểu)";
      const evidences = state.submitted
        ? (comp.questions || []).map((q) => q.evidence).filter(Boolean)
        : [];
      const paras = Array.isArray(comp.paragraphs) ? comp.paragraphs : [];
      passageBox.innerHTML = paras
        .map(
          (p) =>
            `<p class="text-sm sm:text-base text-slate-800 leading-relaxed font-semibold">${
              state.submitted ? highlightEvidences(p, evidences) : escapeHtml(p)
            }</p>`
        )
        .join("");
    }
  }

  function renderQuestions() {
    const qWrap = getEl("rd-questions-list");
    if (!qWrap || !state.lesson) return;

    const letters = ["A", "B", "C", "D"];
    const isP1 = state.activePart === 1;
    const questions = isP1
      ? state.lesson.cloze?.questions || []
      : state.lesson.comprehension?.questions || [];
    const selections = isP1 ? state.clozeSelections : state.compSelections;
    const results = state.lastResult
      ? isP1
        ? state.lastResult.clozeResults
        : state.lastResult.compResults
      : null;

    qWrap.innerHTML = questions
      .map((q, qIdx) => {
        const selected = selections[qIdx];
        const graded = results ? results[qIdx] : null;

        const optionsHtml = (q.options || [])
          .map((opt, oIdx) => {
            let cls = "border-slate-200 bg-white hover:bg-indigo-50/60 text-slate-800";
            if (!graded && selected === oIdx) {
              cls = "border-indigo-500 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-200";
            } else if (graded) {
              if (oIdx === q.correctIndex) {
                cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-black";
              } else if (selected === oIdx && !graded.isCorrect) {
                cls = "border-rose-400 bg-rose-50 text-rose-900";
              } else {
                cls = "border-slate-200 bg-slate-50 text-slate-400";
              }
            }

            return `
              <button type="button" data-rd-q="${qIdx}" data-rd-opt="${oIdx}"
                ${state.submitted ? "disabled" : ""}
                class="w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl border-2 font-bold text-sm transition flex items-start gap-2.5 ${cls}">
                <span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">${letters[oIdx] || oIdx + 1}</span>
                <span class="leading-snug">${escapeHtml(opt)}</span>
              </button>`;
          })
          .join("");

        const expHtml = graded
          ? `<div class="mt-2 px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }">${graded.isCorrect ? "✅ Chính xác! " : "❌ Chưa đúng. "}${escapeHtml(
              q.explanation || ""
            )}${
              !isP1 && q.evidence
                ? `<div class="mt-1 text-[11px] text-amber-900 bg-amber-100/80 px-2 py-1 rounded-lg">🔎 Dẫn chứng: "${escapeHtml(q.evidence)}"</div>`
                : ""
            }</div>`
          : "";

        const heading = isP1
          ? `<span class="text-teal-700 mr-1">Chỗ trống (${q.blank || qIdx + 1}).</span>Chọn từ đúng để điền vào bài đọc:`
          : `<span class="text-indigo-700 mr-1">Câu ${qIdx + 1}.</span>${escapeHtml(q.question || "")}`;

        return `
          <div class="p-3.5 sm:p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-2.5">
            <div class="font-black text-sm sm:text-base text-slate-900 leading-snug">${heading}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${optionsHtml}</div>
            ${expHtml}
          </div>`;
      })
      .join("");
  }

  function renderResultBanner() {
    const banner = getEl("rd-result-banner");
    const submitWrap = getEl("rd-submit-wrap");
    const postActions = getEl("rd-post-actions");
    if (!banner || !submitWrap || !postActions) return;

    if (!state.submitted || !state.lastResult) {
      banner.classList.add("hidden");
      submitWrap.classList.remove("hidden");
      postActions.classList.add("hidden");
      return;
    }

    const r = state.lastResult;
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
          ${passed ? "🎉 Hoàn thành bài Đọc hiểu!" : "💪 Cố gắng thêm nhé!"}
        </div>
        <div class="px-3 py-1 rounded-full bg-white border border-slate-200 font-black text-sm text-indigo-700">
          ${r.correctCount}/${r.total} câu đúng • ${r.score10} điểm (+${r.points}đ)
        </div>
      </div>
      <div class="text-xs font-extrabold opacity-85">
        Part 1 (Cloze): ${r.clozeCorrect}/${r.clozeResults.length} • Part 2 (Đọc hiểu): ${r.compCorrect}/${r.compResults.length} — Các câu dẫn chứng ở Part 2 đã được tô sáng màu vàng!
      </div>`;

    submitWrap.classList.add("hidden");
    postActions.classList.remove("hidden");
    const btnNext = getEl("rd-btn-next");
    if (btnNext) {
      btnNext.classList.toggle("hidden", typeof state.onNext !== "function");
    }
  }

  function handleSubmit() {
    if (!state.lesson || state.submitted) return;
    const prog = countAnsweredReading();
    if (prog.answered === 0) {
      if (typeof window !== "undefined" && typeof window.alert === "function") {
        window.alert("Con chưa chọn đáp án nào! Hãy đọc bài và làm ít nhất 1 câu trước khi nộp nhé.");
      }
      return;
    }
    if (prog.answered < prog.total && typeof window !== "undefined" && typeof window.confirm === "function") {
      const missing = prog.total - prog.answered;
      const p2Note =
        prog.p2Total > 0 && prog.p2Ans === 0
          ? "\n⚠️ Lưu ý: Con chưa làm câu nào ở Part 2 (Đọc hiểu)!"
          : "";
      const ok = window.confirm(
        `Con mới làm ${prog.answered}/${prog.total} câu (còn ${missing} câu bỏ trống).${p2Note}\nCon vẫn muốn nộp bài ngay chứ?`
      );
      if (!ok) return;
    }
    const res = gradeReadingLesson(state.lesson, state.clozeSelections, state.compSelections);
    state.submitted = true;
    state.lastResult = res;
    state.mobilePassageCollapsed = false;

    renderResultBanner();
    renderPassage();
    renderQuestions();

    const elapsedSec = Math.max(1, Math.round((Date.now() - state.startedAtMs) / 1000));
    if (typeof state.onComplete === "function") {
      state.onComplete({
        unitId: state.lesson.unitId,
        unitTitle: state.lesson.title,
        grade: state.grade,
        mode: "reading",
        score: res.points,
        accuracy: res.accuracy,
        correctCount: res.correctCount,
        total: res.total,
        elapsedSec
      });
    }

    const banner = getEl("rd-result-banner");
    if (banner) banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function bindEventsOnce() {
    if (bindEventsOnce._bound) return;
    bindEventsOnce._bound = true;

    const btnBack = getEl("rd-btn-back");
    if (btnBack) btnBack.addEventListener("click", () => state.onExit && state.onExit());
    const btnLobby = getEl("rd-btn-lobby");
    if (btnLobby) btnLobby.addEventListener("click", () => state.onExit && state.onExit());
    const btnRetry = getEl("rd-btn-retry");
    if (btnRetry) {
      btnRetry.addEventListener("click", () => {
        if (state.lesson) {
          startLesson(state.lesson, {
            grade: state.grade,
            onExit: state.onExit,
            onComplete: state.onComplete
          });
        }
      });
    }

    const btn1 = getEl("rd-tab-part1");
    if (btn1) {
      btn1.addEventListener("click", () => {
        if (state.activePart === 1) return;
        state.activePart = 1;
        renderTabs();
        renderPassage();
        renderQuestions();
        updateSubmitProgressUI();
      });
    }
    const btn2 = getEl("rd-tab-part2");
    if (btn2) {
      btn2.addEventListener("click", () => {
        if (state.activePart === 2) return;
        state.activePart = 2;
        renderTabs();
        renderPassage();
        renderQuestions();
        updateSubmitProgressUI();
      });
    }

    const toggleBtn = getEl("rd-btn-toggle-passage");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        state.mobilePassageCollapsed = !state.mobilePassageCollapsed;
        renderPassage();
      });
    }

    const qWrap = getEl("rd-questions-list");
    if (qWrap) {
      qWrap.addEventListener("click", (e) => {
        if (state.submitted) return;
        const btn = e.target.closest("[data-rd-q]");
        if (!btn) return;
        const qIdx = Number(btn.getAttribute("data-rd-q"));
        const oIdx = Number(btn.getAttribute("data-rd-opt"));
        if (state.activePart === 1) {
          state.clozeSelections[qIdx] = oIdx;
          renderPassage();
        } else {
          state.compSelections[qIdx] = oIdx;
        }
        renderQuestions();
        updateSubmitProgressUI();
      });
    }

    const btnSubmit = getEl("rd-btn-submit");
    if (btnSubmit) btnSubmit.addEventListener("click", handleSubmit);

    const btnNext = getEl("rd-btn-next");
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        if (typeof state.onNext === "function") state.onNext();
      });
    }
  }

  function startLesson(lesson, opts = {}) {
    if (!lesson) return;
    bindEventsOnce();

    state.lesson = lesson;
    state.grade = Number(opts.grade) || 6;
    state.onExit = opts.onExit || null;
    state.onComplete = opts.onComplete || null;
    state.onNext = typeof opts.onNext === "function" ? opts.onNext : null;
    state.activePart = 1;
    state.mobilePassageCollapsed = false;
    state.startedAtMs = Date.now();
    state.submitted = false;
    state.lastResult = null;
    state.clozeSelections = new Array((lesson.cloze?.questions || []).length).fill(-1);
    state.compSelections = new Array((lesson.comprehension?.questions || []).length).fill(-1);

    const titleEl = getEl("rd-unit-title");
    const subEl = getEl("rd-unit-subtitle");
    if (titleEl) titleEl.textContent = lesson.title || "Luyện đọc hiểu";
    if (subEl) subEl.textContent = lesson.subtitle || "Cloze Test & Reading Comprehension • 10 câu";

    renderTabs();
    renderResultBanner();
    renderPassage();
    renderQuestions();
    updateSubmitProgressUI();
  }

  global.VGAReading = {
    startLesson,
    gradeReadingLesson,
    highlightEvidences
  };
})(typeof window !== "undefined" ? window : globalThis);
