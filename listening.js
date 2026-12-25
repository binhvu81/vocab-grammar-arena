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

  function gradeSinglePart(partData, mcqSelections, gapInputs) {
    const mcqList = Array.isArray(partData?.mcq) ? partData.mcq : [];
    const gapList = Array.isArray(partData?.gapfill) ? partData.gapfill : [];
    const sel = Array.isArray(mcqSelections) ? mcqSelections : [];
    const gaps = Array.isArray(gapInputs) ? gapInputs : [];

    const mcqResults = mcqList.map((q, idx) => {
      const selected = Number.isInteger(sel[idx]) ? sel[idx] : -1;
      const isCorrect = selected === q.correctIndex;
      return { selected, isCorrect, correctIndex: q.correctIndex };
    });

    const gapResults = gapList.map((q, idx) => {
      const userRaw = String(gaps[idx] || "");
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

    return { mcqResults, gapResults, correctCount, total };
  }

  function gradeListeningLesson(lesson, p1Mcq, p1Gap, p2Mcq, p2Gap) {
    const r1 = gradeSinglePart(lesson, p1Mcq, p1Gap);
    const hasPart2 = Boolean(lesson && lesson.part2);
    const r2 = hasPart2 ? gradeSinglePart(lesson.part2, p2Mcq, p2Gap) : null;

    const correctCount = r1.correctCount + (r2 ? r2.correctCount : 0);
    const total = r1.total + (r2 ? r2.total : 0);
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score10 = total > 0 ? ((correctCount / total) * 10).toFixed(1) : "0.0";
    const points = correctCount * 100;

    return {
      mcqResults: r1.mcqResults,
      gapResults: r1.gapResults,
      part1: r1,
      part2: r2,
      correctCount,
      total,
      accuracy,
      score10,
      points
    };
  }

  const MAX_EXAM_PLAYS = 2;

  const state = {
    lesson: null,
    grade: 6,
    onExit: null,
    onComplete: null,
    onNext: null,
    audio: null,
    speed: 1.0,
    mode: "practice", // "practice" | "exam"
    activePart: 1, // 1 | 2
    playCounts: { 1: 0, 2: 0 },
    inProgress: { 1: false, 2: false },
    savedTime: { 1: 0, 2: 0 },
    startedAtMs: 0,
    submitted: false,
    transcriptOpen: false,
    mcqSelections: { 1: [], 2: [] },
    gapInputs: { 1: [], 2: [] },
    lastResult: null,
    isSeeking: false
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function hasPart2() {
    return Boolean(state.lesson && state.lesson.part2);
  }

  function getActivePartData() {
    if (!state.lesson) return null;
    if (state.activePart === 2 && state.lesson.part2) return state.lesson.part2;
    return state.lesson;
  }

  function isExamLocked() {
    return state.mode === "exam" && !state.submitted;
  }

  function hasStartedPlayback() {
    return (
      (state.playCounts[1] || 0) > 0 ||
      (state.playCounts[2] || 0) > 0 ||
      Boolean(state.inProgress[1]) ||
      Boolean(state.inProgress[2]) ||
      (state.savedTime[1] || 0) > 0.5 ||
      (state.savedTime[2] || 0) > 0.5
    );
  }

  function countAnsweredListening() {
    if (!state.lesson) return { answered: 0, total: 0, p1Ans: 0, p2Ans: 0, p2Total: 0 };
    const p1Mcq = state.mcqSelections[1].filter((v) => Number.isInteger(v) && v >= 0).length;
    const p1Gap = state.gapInputs[1].filter((v) => String(v || "").trim().length > 0).length;
    const p1Total = (state.lesson.mcq?.length || 0) + (state.lesson.gapfill?.length || 0);
    const p2Total = hasPart2()
      ? (state.lesson.part2?.mcq?.length || 0) + (state.lesson.part2?.gapfill?.length || 0)
      : 0;
    const p2Mcq = hasPart2()
      ? state.mcqSelections[2].filter((v) => Number.isInteger(v) && v >= 0).length
      : 0;
    const p2Gap = hasPart2()
      ? state.gapInputs[2].filter((v) => String(v || "").trim().length > 0).length
      : 0;
    return {
      answered: p1Mcq + p1Gap + p2Mcq + p2Gap,
      total: p1Total + p2Total,
      p1Ans: p1Mcq + p1Gap,
      p2Ans: p2Mcq + p2Gap,
      p2Total
    };
  }

  function updateSubmitProgressUI() {
    const btn = getEl("ls-btn-submit");
    if (!btn || state.submitted) return;
    const { answered, total } = countAnsweredListening();
    btn.textContent = `✅ Nộp bài & Chấm điểm (Đã làm ${answered}/${total} câu)`;
  }

  function ensureAudio() {
    if (state.audio) return state.audio;
    const audio = new Audio();
    audio.preload = "metadata";

    audio.addEventListener("loadedmetadata", () => {
      audio.playbackRate = state.speed;
      const resumeAt = state.savedTime[state.activePart] || 0;
      if (resumeAt > 0 && Number.isFinite(audio.duration) && resumeAt < audio.duration) {
        try {
          audio.currentTime = resumeAt;
        } catch (_) {
          // ignore
        }
      }
      updateAudioUI();
    });
    audio.addEventListener("timeupdate", () => {
      if (!state.isSeeking) {
        state.savedTime[state.activePart] = audio.currentTime || 0;
        updateAudioUI();
      }
    });
    audio.addEventListener("play", () => {
      audio.playbackRate = state.speed;
      updatePlayBtnUI(true);
    });
    audio.addEventListener("pause", () => {
      state.savedTime[state.activePart] = audio.currentTime || 0;
      updatePlayBtnUI(false);
    });
    audio.addEventListener("ended", () => {
      const p = state.activePart;
      state.savedTime[p] = 0;
      if (state.inProgress[p]) {
        state.inProgress[p] = false;
        if (isExamLocked()) {
          state.playCounts[p] = Math.min(MAX_EXAM_PLAYS, (state.playCounts[p] || 0) + 1);
        }
      }
      updatePlayBtnUI(false);
      updateModeControlsUI();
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

  function loadAudioForActivePart() {
    const partData = getActivePartData();
    if (!partData) return;
    const audio = ensureAudio();
    try {
      audio.pause();
    } catch (_) {
      // ignore
    }
    audio.src = partData.audioUrl || "";
    audio.load();
    updatePlayBtnUI(false);
    updateAudioUI();
    updateModeControlsUI();
  }

  function updatePlayBtnUI(isPlaying) {
    const btn = getEl("ls-btn-play");
    if (!btn) return;
    const p = state.activePart;
    const exhausted = isExamLocked() && !state.inProgress[p] && (state.playCounts[p] || 0) >= MAX_EXAM_PLAYS;
    btn.disabled = exhausted;
    btn.classList.toggle("opacity-50", exhausted);
    btn.classList.toggle("cursor-not-allowed", exhausted);
    if (exhausted) {
      btn.innerHTML = '<span class="text-base leading-none" aria-hidden="true">🔒</span><span>Hết 2/2 lượt</span>';
      return;
    }
    btn.innerHTML = isPlaying
      ? '<span class="text-base leading-none" aria-hidden="true">⏸</span><span>Tạm dừng</span>'
      : state.inProgress[p]
      ? '<span class="text-base leading-none" aria-hidden="true">▶</span><span>Nghe tiếp</span>'
      : '<span class="text-base leading-none" aria-hidden="true">▶</span><span>Nghe bài</span>';
  }

  function updateModeControlsUI() {
    const btnPractice = getEl("ls-mode-practice");
    const btnExam = getEl("ls-mode-exam");
    const badge = getEl("ls-exam-badge");
    const btnRewind = getEl("ls-btn-rewind");
    const seekEl = getEl("ls-seek");

    const locked = isExamLocked();
    const isExam = state.mode === "exam";
    const modeSwitchLocked = state.submitted || hasStartedPlayback();

    if (btnPractice) {
      btnPractice.className = `px-2.5 py-1 rounded-lg text-xs transition ${
        !isExam
          ? "font-black bg-sky-600 text-white shadow-xs"
          : "font-extrabold text-slate-600 hover:bg-slate-100"
      }${modeSwitchLocked ? " opacity-60 cursor-not-allowed" : ""}`;
      btnPractice.disabled = modeSwitchLocked;
    }
    if (btnExam) {
      btnExam.className = `px-2.5 py-1 rounded-lg text-xs transition ${
        isExam
          ? "font-black bg-rose-600 text-white shadow-xs"
          : "font-extrabold text-slate-600 hover:bg-slate-100"
      }${modeSwitchLocked ? " opacity-60 cursor-not-allowed" : ""}`;
      btnExam.disabled = modeSwitchLocked;
    }
    if (badge) {
      badge.classList.toggle("hidden", !locked);
      const used = state.playCounts[state.activePart] || 0;
      badge.textContent = `Lượt nghe: ${used}/${MAX_EXAM_PLAYS}`;
    }
    if (btnRewind) {
      btnRewind.classList.toggle("hidden", locked);
    }
    if (seekEl) {
      seekEl.disabled = locked;
      seekEl.classList.toggle("opacity-50", locked);
      seekEl.classList.toggle("cursor-not-allowed", locked);
    }
    updatePlayBtnUI(Boolean(state.audio && !state.audio.paused));
  }

  function renderPartTabs() {
    const tabsWrap = getEl("ls-part-tabs");
    const btnP1 = getEl("ls-tab-part1");
    const btnP2 = getEl("ls-tab-part2");
    if (!tabsWrap) return;

    const showTabs = hasPart2();
    tabsWrap.classList.toggle("hidden", !showTabs);
    if (!showTabs) return;

    const p1Active = state.activePart === 1;
    const p1Count = (state.lesson.mcq?.length || 0) + (state.lesson.gapfill?.length || 0);
    const p2Count = (state.lesson.part2?.mcq?.length || 0) + (state.lesson.part2?.gapfill?.length || 0);

    if (btnP1) {
      btnP1.textContent = `🎧 Bài nghe 1 (Hội thoại • ${p1Count} câu)`;
      btnP1.className = `btn-game flex-1 py-2.5 px-3 min-h-[44px] rounded-xl border-2 font-black text-xs sm:text-sm transition ${
        p1Active
          ? "bg-sky-600 text-white border-sky-700 shadow-sm"
          : "bg-white hover:bg-sky-50 text-slate-700 border-slate-200"
      }`;
    }
    if (btnP2) {
      btnP2.textContent = `📢 Bài nghe 2 (Độc thoại • ${p2Count} câu)`;
      btnP2.className = `btn-game flex-1 py-2.5 px-3 min-h-[44px] rounded-xl border-2 font-black text-xs sm:text-sm transition ${
        !p1Active
          ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
          : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
      }`;
    }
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
    const partData = getActivePartData();
    if (!partData) return;

    const p = state.activePart;
    const mcqList = Array.isArray(partData.mcq) ? partData.mcq : [];
    const gapList = Array.isArray(partData.gapfill) ? partData.gapfill : [];
    const partRes = state.lastResult ? (p === 2 ? state.lastResult.part2 : state.lastResult.part1) : null;

    const mcqHeading = getEl("ls-mcq-heading");
    const gapHeading = getEl("ls-gap-heading");
    if (mcqHeading) mcqHeading.textContent = `Nghe và chọn đáp án đúng (${mcqList.length} câu)`;
    if (gapHeading) gapHeading.textContent = `Điền 1 từ hoặc con số vào chỗ trống (${gapList.length} câu)`;

    const mcqWrap = getEl("ls-mcq-list");
    const gapWrap = getEl("ls-gap-list");

    if (mcqWrap) {
      mcqWrap.innerHTML = mcqList
        .map((q, qIdx) => {
          const selected = state.mcqSelections[p][qIdx];
          const graded = partRes ? partRes.mcqResults[qIdx] : null;
          const letters = ["A", "B", "C", "D"];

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
      gapWrap.innerHTML = gapList
        .map((q, qIdx) => {
          const val = state.gapInputs[p][qIdx] || "";
          const graded = partRes ? partRes.gapResults[qIdx] : null;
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
          )}" ${state.submitted ? "readonly" : ""} autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="..." class="inline-block min-w-[132px] max-w-[180px] w-36 sm:w-44 px-2.5 py-1.5 mx-1 rounded-xl border-2 font-black text-sm sm:text-base text-center outline-none transition ${inputCls}" />`;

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
                <span class="font-black text-sky-600 mr-1">Câu ${mcqList.length + qIdx + 1}.</span>${promptHtml}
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
    const partData = getActivePartData();
    if (!box || !list || !btn || !partData) return;

    btn.classList.toggle("hidden", !state.submitted);
    box.classList.toggle("hidden", !state.submitted || !state.transcriptOpen);
    btn.textContent = state.transcriptOpen
      ? "📜 Ẩn lời thoại & Dịch tiếng Việt"
      : "📜 Xem lời thoại & Dịch tiếng Việt";

    if (state.submitted && state.transcriptOpen) {
      list.innerHTML = (partData.transcript || [])
        .map(
          (t) => `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div class="text-xs font-black text-indigo-700 uppercase tracking-wide">${escapeHtml(
              t.speaker || "Người nói"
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
    const partBreakdown =
      r.part2
        ? `<div class="text-xs font-extrabold opacity-85">Bài 1: ${r.part1.correctCount}/${r.part1.total} câu • Bài 2: ${r.part2.correctCount}/${r.part2.total} câu</div>`
        : "";
    banner.classList.remove("hidden");
    banner.className = `card-base rounded-2xl p-4 border-2 shadow-sm space-y-1.5 ${
      passed
        ? "bg-emerald-50 border-emerald-300 text-emerald-950"
        : "bg-amber-50 border-amber-300 text-amber-950"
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
      ${partBreakdown}
      <div class="text-xs sm:text-sm font-bold opacity-90">
        ${
          passed
            ? "Đã mở khóa điều khiển âm thanh & lời thoại song ngữ. Tiến độ và điểm đã được ghi nhận!"
            : "Đã mở khóa điều khiển âm thanh & lời thoại bên dưới để con nghe lại và sửa lỗi nhé!"
        }
      </div>`;

    submitWrap.classList.add("hidden");
    postActions.classList.remove("hidden");
    const btnNext = getEl("ls-btn-next");
    if (btnNext) {
      btnNext.classList.toggle("hidden", typeof state.onNext !== "function");
    }
  }

  function handleSubmit() {
    if (!state.lesson || state.submitted) return;
    const prog = countAnsweredListening();
    if (prog.answered === 0) {
      if (typeof window !== "undefined" && typeof window.alert === "function") {
        window.alert("Con chưa làm câu nào! Hãy nghe bài và chọn/điền ít nhất 1 câu trước khi nộp nhé.");
      }
      return;
    }
    if (prog.answered < prog.total && typeof window !== "undefined" && typeof window.confirm === "function") {
      const missing = prog.total - prog.answered;
      const p2Note =
        prog.p2Total > 0 && prog.p2Ans === 0
          ? "\n⚠️ Lưu ý: Con chưa làm câu nào ở Bài nghe 2 (Độc thoại)!"
          : "";
      const ok = window.confirm(
        `Con mới làm ${prog.answered}/${prog.total} câu (còn ${missing} câu bỏ trống).${p2Note}\nCon vẫn muốn nộp bài ngay chứ?`
      );
      if (!ok) return;
    }
    stopAudio();
    const res = gradeListeningLesson(
      state.lesson,
      state.mcqSelections[1],
      state.gapInputs[1],
      state.mcqSelections[2],
      state.gapInputs[2]
    );
    state.submitted = true;
    state.lastResult = res;

    updateModeControlsUI();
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

  function switchPart(partNum) {
    if (partNum !== 1 && partNum !== 2) return;
    if (partNum === 2 && !hasPart2()) return;
    if (state.activePart === partNum) return;

    if (state.audio && !state.audio.paused) {
      state.savedTime[state.activePart] = state.audio.currentTime || 0;
      try {
        state.audio.pause();
      } catch (_) {
        // ignore
      }
    }

    state.activePart = partNum;
    renderPartTabs();
    loadAudioForActivePart();
    renderQuestions();
    renderTranscript();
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

    const btnModePractice = getEl("ls-mode-practice");
    if (btnModePractice) {
      btnModePractice.addEventListener("click", () => {
        if (state.submitted || hasStartedPlayback() || state.mode === "practice") return;
        state.mode = "practice";
        updateModeControlsUI();
      });
    }

    const btnModeExam = getEl("ls-mode-exam");
    if (btnModeExam) {
      btnModeExam.addEventListener("click", () => {
        if (state.submitted || hasStartedPlayback() || state.mode === "exam") return;
        state.mode = "exam";
        updateModeControlsUI();
      });
    }

    const btnP1 = getEl("ls-tab-part1");
    if (btnP1) btnP1.addEventListener("click", () => switchPart(1));
    const btnP2 = getEl("ls-tab-part2");
    if (btnP2) btnP2.addEventListener("click", () => switchPart(2));

    const btnPlay = getEl("ls-btn-play");
    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        const audio = ensureAudio();
        const p = state.activePart;
        if (audio.paused) {
          if (isExamLocked() && !state.inProgress[p] && (state.playCounts[p] || 0) >= MAX_EXAM_PLAYS) {
            updatePlayBtnUI(false);
            return;
          }
          if (!state.inProgress[p]) {
            state.inProgress[p] = true;
          }
          updateModeControlsUI();
          audio.playbackRate = state.speed;
          audio.play().catch(() => {});
        } else {
          // Pause does NOT increment play count; resuming continues the same playthrough
          audio.pause();
        }
      });
    }

    const btnRewind = getEl("ls-btn-rewind");
    if (btnRewind) {
      btnRewind.addEventListener("click", () => {
        if (isExamLocked()) return;
        const audio = ensureAudio();
        audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5);
        state.savedTime[state.activePart] = audio.currentTime;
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
        if (isExamLocked()) return;
        state.isSeeking = true;
        const audio = ensureAudio();
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
        const target = (Number(seekEl.value) / 1000) * dur;
        const timeEl = getEl("ls-time");
        if (timeEl) timeEl.textContent = `${formatMMSS(target)} / ${formatMMSS(dur)}`;
      });
      seekEl.addEventListener("change", () => {
        if (isExamLocked()) {
          state.isSeeking = false;
          updateAudioUI();
          return;
        }
        const audio = ensureAudio();
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
        if (dur > 0) {
          audio.currentTime = (Number(seekEl.value) / 1000) * dur;
          state.savedTime[state.activePart] = audio.currentTime;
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
        state.mcqSelections[state.activePart][qIdx] = oIdx;
        renderQuestions();
        updateSubmitProgressUI();
      });
    }

    const gapWrap = getEl("ls-gap-list");
    if (gapWrap) {
      gapWrap.addEventListener("input", (e) => {
        const inp = e.target.closest("[data-ls-gap]");
        if (!inp || state.submitted) return;
        const qIdx = Number(inp.getAttribute("data-ls-gap"));
        state.gapInputs[state.activePart][qIdx] = inp.value;
        updateSubmitProgressUI();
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

    const btnNext = getEl("ls-btn-next");
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        stopAudio();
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
    state.speed = 1.0;
    state.mode = "practice";
    state.activePart = 1;
    state.playCounts = { 1: 0, 2: 0 };
    state.inProgress = { 1: false, 2: false };
    state.savedTime = { 1: 0, 2: 0 };
    state.startedAtMs = Date.now();
    state.submitted = false;
    state.transcriptOpen = false;
    state.lastResult = null;
    state.mcqSelections = {
      1: new Array((lesson.mcq || []).length).fill(-1),
      2: new Array((lesson.part2?.mcq || []).length).fill(-1)
    };
    state.gapInputs = {
      1: new Array((lesson.gapfill || []).length).fill(""),
      2: new Array((lesson.part2?.gapfill || []).length).fill("")
    };

    const totalQ =
      (lesson.mcq?.length || 0) +
      (lesson.gapfill?.length || 0) +
      (lesson.part2?.mcq?.length || 0) +
      (lesson.part2?.gapfill?.length || 0);

    const titleEl = getEl("ls-unit-title");
    const subEl = getEl("ls-unit-subtitle");
    if (titleEl) titleEl.textContent = lesson.title || "Luyện nghe hiểu";
    if (subEl) {
      subEl.textContent = `${lesson.subtitle || "Nghe hiểu"} • ${totalQ} câu`;
    }

    stopAudio();
    renderPartTabs();
    loadAudioForActivePart();
    updateSpeedBtnUI();
    updateModeControlsUI();
    renderResultBanner();
    renderQuestions();
    renderTranscript();
    updateSubmitProgressUI();
  }

  global.VGAListening = {
    startLesson,
    stopAudio,
    gradeListeningLesson,
    normalizeGapAnswer
  };
})(typeof window !== "undefined" ? window : globalThis);
