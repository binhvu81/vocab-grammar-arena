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

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function normalizeGapAnswer(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function gradeListeningLesson(lesson, mcqSelections, gapInputs) {
    const mcqList = Array.isArray(lesson?.mcq) ? lesson.mcq : [];
    const gapList = Array.isArray(lesson?.gapfill) ? lesson.gapfill : [];

    const mcqResults = mcqList.map((q, idx) => {
      const selected = Number.isInteger(mcqSelections[idx]) ? mcqSelections[idx] : -1;
      const isCorrect = selected === q.correctIndex;
      return { selected, isCorrect, correctIndex: q.correctIndex };
    });

    const gapResults = gapList.map((q, idx) => {
      const userRaw = String(gapInputs[idx] || "");
      const userNorm = normalizeGapAnswer(userRaw);
      const accepted = (Array.isArray(q.answers) ? q.answers : []).map(normalizeGapAnswer);
      const isCorrect = Boolean(userNorm) && accepted.includes(userNorm);
      return {
        userRaw,
        isCorrect,
        displayAnswer: Array.isArray(q.answers) && q.answers.length ? q.answers[0] : ""
      };
    });

    const correctCount =
      mcqResults.filter((r) => r.isCorrect).length +
      gapResults.filter((r) => r.isCorrect).length;
    const total = mcqList.length + gapList.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score10 = total > 0 ? ((correctCount / total) * 10).toFixed(1) : "0.0";
    const points = correctCount * 100;

    return {
      mcqResults,
      gapResults,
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
    audio: null,
    speed: 1.0,
    startedAtMs: 0,
    submitted: false,
    transcriptOpen: false,
    mcqSelections: [],
    gapInputs: [],
    lastResult: null,
    isSeeking: false
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function ensureAudio() {
    if (state.audio) return state.audio;
    const audio = new Audio();
    audio.preload = "metadata";

    audio.addEventListener("loadedmetadata", () => {
      audio.playbackRate = state.speed;
      updateAudioUI();
    });
    audio.addEventListener("timeupdate", () => {
      if (!state.isSeeking) updateAudioUI();
    });
    audio.addEventListener("play", () => {
      audio.playbackRate = state.speed;
      updatePlayBtnUI(true);
    });
    audio.addEventListener("pause", () => {
      updatePlayBtnUI(false);
    });
    audio.addEventListener("ended", () => {
      updatePlayBtnUI(false);
      updateAudioUI();
    });

    state.audio = audio;
    return audio;
  }

  function stopAudio() {
    if (!state.audio) return;
    try {
      state.audio.pause();
      state.audio.currentTime = 0;
    } catch (_) {
      // ignore
    }
    updatePlayBtnUI(false);
  }

  function updatePlayBtnUI(isPlaying) {
    const btn = getEl("ls-btn-play");
    if (!btn) return;
    btn.innerHTML = isPlaying
      ? '<span class="text-base leading-none" aria-hidden="true">⏸</span><span>Tạm dừng</span>'
      : '<span class="text-base leading-none" aria-hidden="true">▶</span><span>Nghe bài</span>';
  }

  function updateAudioUI() {
    const audio = state.audio;
    const seekEl = getEl("ls-seek");
    const timeEl = getEl("ls-time");
    if (!audio) return;

    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;

    if (seekEl && !state.isSeeking) {
      seekEl.value = dur > 0 ? String(Math.round((cur / dur) * 1000)) : "0";
    }
    if (timeEl) {
      timeEl.textContent = `${formatMMSS(cur)} / ${formatMMSS(dur)}`;
    }
  }

  function updateSpeedBtnUI() {
    const btn = getEl("ls-btn-speed");
    if (!btn) return;
    btn.textContent = state.speed === 0.85 ? "0.85x (Chậm)" : "1.0x";
    btn.classList.toggle("bg-amber-100", state.speed === 0.85);
    btn.classList.toggle("text-amber-800", state.speed === 0.85);
    btn.classList.toggle("border-amber-300", state.speed === 0.85);
    btn.classList.toggle("bg-slate-100", state.speed !== 0.85);
    btn.classList.toggle("text-slate-700", state.speed !== 0.85);
    btn.classList.toggle("border-slate-200", state.speed !== 0.85);
  }

  function renderQuestions() {
    const lesson = state.lesson;
    if (!lesson) return;

    const mcqWrap = getEl("ls-mcq-list");
    const gapWrap = getEl("ls-gap-list");
    const res = state.lastResult;

    if (mcqWrap) {
      mcqWrap.innerHTML = (lesson.mcq || [])
        .map((q, qIdx) => {
          const selected = state.mcqSelections[qIdx];
          const graded = res ? res.mcqResults[qIdx] : null;
          const letters = ["A", "B", "C", "D"];

          const optionsHtml = (q.options || [])
            .map((opt, oIdx) => {
              let cls =
                "border-slate-200 bg-white hover:bg-indigo-50/60 text-slate-800";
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
                <button type="button" data-ls-mcq="${qIdx}" data-ls-opt="${oIdx}"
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
              )}</div>`
            : "";

          return `
            <div class="p-3.5 sm:p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-2.5">
              <div class="font-black text-sm sm:text-base text-slate-900 leading-snug">
                <span class="text-sky-600 mr-1">Câu ${qIdx + 1}.</span>${escapeHtml(q.question)}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${optionsHtml}
              </div>
              ${expHtml}
            </div>`;
        })
        .join("");
    }

    if (gapWrap) {
      gapWrap.innerHTML = (lesson.gapfill || [])
        .map((q, qIdx) => {
          const val = state.gapInputs[qIdx] || "";
          const graded = res ? res.gapResults[qIdx] : null;
          const parts = String(q.prompt || "").split("_____");

          let inputCls =
            "border-indigo-300 bg-indigo-50/40 text-slate-900 focus:border-indigo-500 focus:bg-white";
          if (graded) {
            inputCls = graded.isCorrect
              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
              : "border-rose-400 bg-rose-50 text-rose-900";
          }

          const inputHtml = `<input type="text" data-ls-gap="${qIdx}" value="${escapeHtml(
            val
          )}" ${state.submitted ? "readonly" : ""} autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="..." class="inline-block w-32 sm:w-36 px-2.5 py-1 mx-1 rounded-xl border-2 font-black text-sm sm:text-base text-center outline-none transition ${inputCls}" />`;

          const promptHtml =
            parts.length >= 2
              ? `${escapeHtml(parts[0])}${inputHtml}${escapeHtml(parts.slice(1).join("_____"))}`
              : `${escapeHtml(q.prompt)} ${inputHtml}`;

          const expHtml = graded
            ? `<div class="mt-2 px-3 py-2 rounded-xl text-xs font-bold ${
                graded.isCorrect
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-rose-50 text-rose-800 border border-rose-200"
              }">${
                graded.isCorrect
                  ? "✅ Chính xác! "
                  : `❌ Đáp án đúng: <span class="underline">${escapeHtml(
                      graded.displayAnswer
                    )}</span>. `
              }${escapeHtml(q.explanation || "")}</div>`
            : "";

          return `
            <div class="p-3.5 sm:p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-1.5">
              <div class="font-bold text-sm sm:text-base text-slate-800 leading-relaxed">
                <span class="font-black text-sky-600 mr-1">Câu ${qIdx + 5}.</span>${promptHtml}
              </div>
              ${expHtml}
            </div>`;
        })
        .join("");
    }
  }

  function renderTranscript() {
    const box = getEl("ls-transcript-box");
    const list = getEl("ls-transcript-list");
    const btn = getEl("ls-btn-transcript");
    if (!box || !list || !btn || !state.lesson) return;

    btn.classList.toggle("hidden", !state.submitted);
    box.classList.toggle("hidden", !state.submitted || !state.transcriptOpen);
    btn.textContent = state.transcriptOpen
      ? "📜 Ẩn lời thoại & Dịch tiếng Việt"
      : "📜 Xem lời thoại & Dịch tiếng Việt";

    if (state.submitted && state.transcriptOpen) {
      list.innerHTML = (state.lesson.transcript || [])
        .map(
          (t) => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div class="text-xs font-black text-indigo-700 uppercase tracking-wide">${escapeHtml(
              t.speaker
            )}</div>
            <div class="text-sm font-bold text-slate-900 leading-snug">${escapeHtml(t.en)}</div>
            <div class="text-xs font-semibold text-slate-600 leading-snug">${escapeHtml(t.vi)}</div>
          </div>`
        )
        .join("");
    }
  }

  function renderResultBanner() {
    const banner = getEl("ls-result-banner");
    const submitWrap = getEl("ls-submit-wrap");
    const postActions = getEl("ls-post-actions");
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
      passed ? "bg-emerald-50 border-emerald-300 text-emerald-950" : "bg-amber-50 border-amber-300 text-amber-950"
    }`;
    banner.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="font-black text-base sm:text-lg">
          ${passed ? "🎉 Hoàn thành bài nghe!" : "💪 Cố gắng thêm nhé!"}
        </div>
        <div class="px-3 py-1 rounded-full bg-white border border-slate-200 font-black text-sm text-indigo-700">
          ${r.correctCount}/${r.total} câu đúng • ${r.score10} điểm
        </div>
      </div>
      <div class="text-xs sm:text-sm font-bold opacity-90">
        ${
          passed
            ? "Đã ghi nhận tiến độ Nhiệm vụ hôm nay, Streak và thắp sáng mốc Nghe-Viết!"
            : "Nghe lại hội thoại và mở lời thoại bên dưới để xem chỗ cần cải thiện nhé (cần đạt ≥ 50% để sáng mốc Nghe-Viết)."
        }
      </div>`;

    submitWrap.classList.add("hidden");
    postActions.classList.remove("hidden");
  }

  function handleSubmit() {
    if (!state.lesson || state.submitted) return;
    const res = gradeListeningLesson(
      state.lesson,
      state.mcqSelections,
      state.gapInputs
    );
    state.submitted = true;
    state.lastResult = res;

    renderResultBanner();
    renderQuestions();
    renderTranscript();

    const elapsedSec = Math.max(
      1,
      Math.round((Date.now() - state.startedAtMs) / 1000)
    );

    if (typeof state.onComplete === "function") {
      state.onComplete({
        unitId: state.lesson.unitId,
        unitTitle: state.lesson.title,
        grade: state.grade,
        mode: "listening",
        score: res.points,
        accuracy: res.accuracy,
        correctCount: res.correctCount,
        total: res.total,
        elapsedSec
      });
    }

    const banner = getEl("ls-result-banner");
    if (banner) {
      banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function bindEventsOnce() {
    if (bindEventsOnce._bound) return;
    bindEventsOnce._bound = true;

    const btnBack = getEl("ls-btn-back");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        stopAudio();
        if (typeof state.onExit === "function") state.onExit();
      });
    }

    const btnLobby = getEl("ls-btn-lobby");
    if (btnLobby) {
      btnLobby.addEventListener("click", () => {
        stopAudio();
        if (typeof state.onExit === "function") state.onExit();
      });
    }

    const btnRetry = getEl("ls-btn-retry");
    if (btnRetry) {
      btnRetry.addEventListener("click", () => {
        if (!state.lesson) return;
        startLesson(state.lesson, {
          grade: state.grade,
          onExit: state.onExit,
          onComplete: state.onComplete
        });
      });
    }

    const btnPlay = getEl("ls-btn-play");
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        const audio = ensureAudio();
        if (audio.paused) {
          audio.playbackRate = state.speed;
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });
    }

    const btnRewind = getEl("ls-btn-rewind");
    if (btnRewind) {
      btnRewind.addEventListener("click", () => {
        const audio = ensureAudio();
        audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5);
        updateAudioUI();
      });
    }

    const btnSpeed = getEl("ls-btn-speed");
    if (btnSpeed) {
      btnSpeed.addEventListener("click", () => {
        state.speed = state.speed === 1.0 ? 0.85 : 1.0;
        if (state.audio) state.audio.playbackRate = state.speed;
        updateSpeedBtnUI();
      });
    }

    const seekEl = getEl("ls-seek");
    if (seekEl) {
      seekEl.addEventListener("input", () => {
        state.isSeeking = true;
        const audio = ensureAudio();
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
        const target = (Number(seekEl.value) / 1000) * dur;
        const timeEl = getEl("ls-time");
        if (timeEl) timeEl.textContent = `${formatMMSS(target)} / ${formatMMSS(dur)}`;
      });
      seekEl.addEventListener("change", () => {
        const audio = ensureAudio();
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
        if (dur > 0) {
          audio.currentTime = (Number(seekEl.value) / 1000) * dur;
        }
        state.isSeeking = false;
        updateAudioUI();
      });
    }

    const mcqWrap = getEl("ls-mcq-list");
    if (mcqWrap) {
      mcqWrap.addEventListener("click", (e) => {
        if (state.submitted) return;
        const btn = e.target.closest("[data-ls-mcq]");
        if (!btn) return;
        const qIdx = Number(btn.getAttribute("data-ls-mcq"));
        const oIdx = Number(btn.getAttribute("data-ls-opt"));
        state.mcqSelections[qIdx] = oIdx;
        renderQuestions();
      });
    }

    const gapWrap = getEl("ls-gap-list");
    if (gapWrap) {
      gapWrap.addEventListener("input", (e) => {
        const inp = e.target.closest("[data-ls-gap]");
        if (!inp || state.submitted) return;
        const qIdx = Number(inp.getAttribute("data-ls-gap"));
        state.gapInputs[qIdx] = inp.value;
      });
    }

    const btnSubmit = getEl("ls-btn-submit");
    if (btnSubmit) {
      btnSubmit.addEventListener("click", handleSubmit);
    }

    const btnTranscript = getEl("ls-btn-transcript");
    if (btnTranscript) {
      btnTranscript.addEventListener("click", () => {
        if (!state.submitted) return;
        state.transcriptOpen = !state.transcriptOpen;
        renderTranscript();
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
    state.speed = 1.0;
    state.startedAtMs = Date.now();
    state.submitted = false;
    state.transcriptOpen = false;
    state.lastResult = null;
    state.mcqSelections = new Array((lesson.mcq || []).length).fill(-1);
    state.gapInputs = new Array((lesson.gapfill || []).length).fill("");

    const titleEl = getEl("ls-unit-title");
    const subEl = getEl("ls-unit-subtitle");
    if (titleEl) titleEl.textContent = lesson.title || "Luyện nghe hiểu";
    if (subEl) subEl.textContent = lesson.subtitle || "Nghe hội thoại và trả lời 8 câu hỏi";

    const audio = ensureAudio();
    stopAudio();
    audio.src = lesson.audioUrl;
    audio.load();

    updatePlayBtnUI(false);
    updateSpeedBtnUI();
    updateAudioUI();
    renderResultBanner();
    renderQuestions();
    renderTranscript();
  }

  global.VGAListening = {
    startLesson,
    stopAudio,
    gradeListeningLesson,
    normalizeGapAnswer
  };
})(typeof window !== "undefined" ? window : globalThis);
