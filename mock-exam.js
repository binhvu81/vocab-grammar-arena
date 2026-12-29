(function (global) {
  "use strict";

  const EXAM_DURATION_SEC = 45 * 60; // 45 phút
  const MAX_EXAM_PLAYS = 2;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleCopy(arr) {
    const a = Array.isArray(arr) ? arr.slice() : [];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function normalizeGap(raw) {
    return String(raw || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function normalizeGrammar(raw, prefix) {
    if (global.VGAGrammarPro && typeof global.VGAGrammarPro.normalizeGrammarAnswer === "function") {
      return global.VGAGrammarPro.normalizeGrammarAnswer(raw, prefix);
    }
    return normalizeGap(raw).replace(/[.?!]+$/g, "").trim();
  }

  function buildExamPaper(grade) {
    const g = String(grade || "9");
    const unitIds = [];
    for (let u = 1; u <= 12; u++) unitIds.push(`g${g}-u${u}`);

    const lsPool = unitIds
      .map((id) => ({ id, data: global.LISTENING_DATA?.[id] }))
      .filter((x) => x.data && x.data.part2 && x.data.part2.mcq?.length >= 3 && x.data.part2.gapfill?.length >= 3);
    const rdPool = unitIds
      .map((id) => ({ id, data: global.READING_DATA?.[id] }))
      .filter((x) => x.data && x.data.cloze?.questions?.length >= 5 && x.data.comprehension?.questions?.length >= 5);
    const gpPool = unitIds
      .map((id) => global.GRAMMAR_PRO_DATA?.[id])
      .filter((x) => x && Array.isArray(x.items) && x.items.length > 0);

    if (!lsPool.length || !rdPool.length || !gpPool.length) return null;

    const chosenLs = lsPool[Math.floor(Math.random() * lsPool.length)];
    const chosenRd = rdPool[Math.floor(Math.random() * rdPool.length)];

    const allByType = { verb_form: [], word_form: [], error_fix: [], rewrite: [] };
    gpPool.forEach((unit) => {
      unit.items.forEach((it) => {
        if (allByType[it.type]) allByType[it.type].push(it);
      });
    });

    const grammarItems = [
      ...shuffleCopy(allByType.verb_form).slice(0, 4),
      ...shuffleCopy(allByType.word_form).slice(0, 4),
      ...shuffleCopy(allByType.error_fix).slice(0, 2),
      ...shuffleCopy(allByType.rewrite).slice(0, 4)
    ];

    return {
      grade: Number(g),
      title: Number(g) === 9 ? "Đề Thi Thử Tuyển Sinh Vào 10 (Khối 9)" : `Đề Thi Thử Tổng Hợp Khối ${g}`,
      listeningUnitId: chosenLs.id,
      listeningUnitTitle: chosenLs.data.title,
      listening: chosenLs.data.part2, // 3 MCQ + 3 Gap-fill = 6 câu
      readingUnitId: chosenRd.id,
      reading: chosenRd.data, // 5 Cloze + 5 Comprehension = 10 câu
      grammarItems // 4 + 4 + 2 + 4 = 14 câu -> Tổng 30 câu
    };
  }

  const state = {
    paper: null,
    studentName: "",
    studentClass: "",
    onExit: null,
    onComplete: null,
    activeSection: "listening", // "listening" | "reading" | "grammar"
    remainingSec: EXAM_DURATION_SEC,
    timerId: null,
    startedAtMs: 0,
    submitted: false,
    lastResult: null,
    audio: null,
    playCount: 0,
    inProgress: false,
    lsMcq: [],
    lsGap: [],
    rdCloze: [],
    rdComp: [],
    gpInputs: []
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function stopAudio() {
    if (!state.audio) return;
    try {
      state.audio.pause();
      state.audio.currentTime = 0;
    } catch (_) {
      // ignore
    }
    updateAudioUI();
  }

  function ensureAudio() {
    if (state.audio) return state.audio;
    const audio = new Audio();
    audio.preload = "metadata";
    audio.addEventListener("timeupdate", updateAudioUI);
    audio.addEventListener("loadedmetadata", updateAudioUI);
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("ended", () => {
      if (state.inProgress) {
        state.inProgress = false;
        if (!state.submitted) {
          state.playCount = Math.min(MAX_EXAM_PLAYS, state.playCount + 1);
        }
      }
      updateAudioUI();
    });
    state.audio = audio;
    return audio;
  }

  function updateAudioUI() {
    const btn = getEl("me-audio-play");
    const badge = getEl("me-audio-badge");
    const timeEl = getEl("me-audio-time");
    const audio = state.audio;

    if (badge) {
      badge.textContent = state.submitted
        ? "Đã mở khóa tự do"
        : `Phòng thi: ${state.playCount}/${MAX_EXAM_PLAYS} lượt`;
    }
    if (timeEl && audio) {
      const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      timeEl.textContent = `${formatMMSS(cur)} / ${formatMMSS(dur)}`;
    }
    if (btn) {
      const exhausted = !state.submitted && !state.inProgress && state.playCount >= MAX_EXAM_PLAYS;
      btn.disabled = exhausted;
      btn.classList.toggle("opacity-50", exhausted);
      btn.classList.toggle("cursor-not-allowed", exhausted);
      if (exhausted) {
        btn.textContent = "🔒 Hết 2/2 lượt";
      } else if (audio && !audio.paused) {
        btn.textContent = "⏸ Tạm dừng";
      } else if (state.inProgress) {
        btn.textContent = "▶ Nghe tiếp";
      } else {
        btn.textContent = "▶ Phát bài nghe";
      }
    }
  }

  function countProgress() {
    const p = state.paper;
    if (!p) return { answered: 0, total: 30, lsAns: 0, rdAns: 0, gpAns: 0 };
    const lsAns =
      state.lsMcq.filter((v) => Number.isInteger(v) && v >= 0).length +
      state.lsGap.filter((v) => String(v || "").trim().length > 0).length;
    const rdAns =
      state.rdCloze.filter((v) => Number.isInteger(v) && v >= 0).length +
      state.rdComp.filter((v) => Number.isInteger(v) && v >= 0).length;
    const gpAns = state.gpInputs.filter((v) => String(v || "").trim().length > 0).length;
    const lsTot = (p.listening.mcq?.length || 0) + (p.listening.gapfill?.length || 0);
    const rdTot = (p.reading.cloze?.questions?.length || 0) + (p.reading.comprehension?.questions?.length || 0);
    const gpTot = p.grammarItems.length;
    return {
      answered: lsAns + rdAns + gpAns,
      total: lsTot + rdTot + gpTot,
      lsAns,
      lsTot,
      rdAns,
      rdTot,
      gpAns,
      gpTot
    };
  }

  function updateHeaderProgress() {
    const prog = countProgress();
    const btnSub = getEl("me-btn-submit");
    if (btnSub && !state.submitted) {
      btnSub.textContent = `✅ Nộp bài Thi thử (${prog.answered}/${prog.total} câu)`;
    }
    const tLs = getEl("me-tab-listening");
    const tRd = getEl("me-tab-reading");
    const tGp = getEl("me-tab-grammar");
    if (tLs) tLs.textContent = `🎧 1. Nghe (${prog.lsAns}/${prog.lsTot})`;
    if (tRd) tRd.textContent = `📖 2. Đọc (${prog.rdAns}/${prog.rdTot})`;
    if (tGp) tGp.textContent = `✍️ 3. Tự luận (${prog.gpAns}/${prog.gpTot})`;
  }

  function updateTabsUI() {
    const map = [
      ["listening", "me-tab-listening", "me-sec-listening"],
      ["reading", "me-tab-reading", "me-sec-reading"],
      ["grammar", "me-tab-grammar", "me-sec-grammar"]
    ];
    map.forEach(([key, btnId, secId]) => {
      const active = state.activeSection === key;
      const btn = getEl(btnId);
      const sec = getEl(secId);
      if (btn) {
        btn.className = `btn-game flex-1 py-2.5 px-2 min-h-[44px] rounded-xl border-2 font-black text-xs sm:text-sm transition ${
          active
            ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
            : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
        }`;
      }
      if (sec) sec.classList.toggle("hidden", !active);
    });
    updateHeaderProgress();
  }

  function renderListeningSection() {
    const wrap = getEl("me-sec-listening");
    if (!wrap || !state.paper) return;
    const ls = state.paper.listening;
    const res = state.lastResult;
    const letters = ["A", "B", "C", "D"];

    const mcqHtml = (ls.mcq || [])
      .map((q, idx) => {
        const sel = state.lsMcq[idx];
        const graded = res ? res.lsMcqRes[idx] : null;
        const opts = (q.options || [])
          .map((o, oi) => {
            let cls = "border-slate-200 bg-white text-slate-800 hover:bg-indigo-50/50";
            if (!graded && sel === oi) cls = "border-indigo-500 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-200";
            else if (graded) {
              if (oi === q.correctIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-black";
              else if (sel === oi && !graded.isCorrect) cls = "border-rose-400 bg-rose-50 text-rose-900";
              else cls = "border-slate-200 bg-slate-50 text-slate-400";
            }
            return `<button type="button" data-me-lsmcq="${idx}" data-me-opt="${oi}" ${
              state.submitted ? "disabled" : ""
            } class="w-full text-left px-3 py-2 min-h-[44px] rounded-xl border-2 font-bold text-sm flex items-start gap-2 ${cls}"><span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-black flex items-center justify-center shrink-0">${
              letters[oi]
            }</span><span>${escapeHtml(o)}</span></button>`;
          })
          .join("");
        const exp = graded
          ? `<div class="mt-2 px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
            }">${graded.isCorrect ? "✅ Chính xác! " : "❌ Chưa đúng. "}${escapeHtml(q.explanation || "")}</div>`
          : "";
        return `<div class="p-3.5 rounded-2xl bg-white border-2 border-slate-200 space-y-2"><div class="font-black text-sm text-slate-900">Câu ${
          idx + 1
        }. ${escapeHtml(q.question)}</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${opts}</div>${exp}</div>`;
      })
      .join("");

    const gapHtml = (ls.gapfill || [])
      .map((q, idx) => {
        const val = state.lsGap[idx] || "";
        const graded = res ? res.lsGapRes[idx] : null;
        const inpCls = graded
          ? graded.isCorrect
            ? "border-emerald-500 bg-emerald-50 text-emerald-900"
            : "border-rose-400 bg-rose-50 text-rose-900"
          : "border-indigo-300 bg-indigo-50/40 text-slate-900 focus:border-indigo-500 focus:bg-white";
        const parts = String(q.prompt || "").split("_____");
        const inputEl = `<input type="text" data-me-lsgap="${idx}" value="${escapeHtml(val)}" ${
          state.submitted ? "readonly" : ""
        } autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="..." class="inline-block min-w-[130px] w-36 px-2.5 py-1 mx-1 rounded-xl border-2 font-black text-sm text-center outline-none ${inpCls}" />`;
        const line = parts.length >= 2 ? `${escapeHtml(parts[0])}${inputEl}${escapeHtml(parts.slice(1).join("_____"))}` : `${escapeHtml(q.prompt)} ${inputEl}`;
        const exp = graded
          ? `<div class="mt-2 px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
            }">${graded.isCorrect ? "✅ Chính xác! " : `❌ Đáp án: ${escapeHtml(q.answers[0])}. `}${escapeHtml(
              q.explanation || ""
            )}</div>`
          : "";
        return `<div class="p-3.5 rounded-2xl bg-white border-2 border-slate-200"><div class="font-bold text-sm text-slate-800 leading-relaxed"><span class="font-black text-sky-600 mr-1">Câu ${
          idx + 4
        }.</span>${line}</div>${exp}</div>`;
      })
      .join("");

    wrap.innerHTML = `
      <div class="card-base bg-white rounded-2xl p-3.5 border-2 border-sky-200 shadow-sm space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-black text-sm text-sky-900">${escapeHtml(ls.title || "Phần 1: Nghe hiểu (Phòng thi 2 lượt)")}</div>
          <span id="me-audio-badge" class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black">Phòng thi: 0/2 lượt</span>
        </div>
        <div class="flex items-center gap-3">
          <button id="me-audio-play" type="button" class="btn-game px-4 py-2 min-h-[44px] rounded-xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 font-black text-xs sm:text-sm">▶ Phát bài nghe</button>
          <span id="me-audio-time" class="text-xs font-black text-slate-600 tabular-nums">00:00 / 00:00</span>
        </div>
      </div>
      <div class="space-y-2.5">${mcqHtml}${gapHtml}</div>`;

    const playBtn = getEl("me-audio-play");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        const audio = ensureAudio();
        if (audio.paused) {
          if (!state.submitted && !state.inProgress && state.playCount >= MAX_EXAM_PLAYS) return;
          if (!state.inProgress) state.inProgress = true;
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
        updateAudioUI();
      });
    }
    updateAudioUI();
  }

  function renderReadingSection() {
    const wrap = getEl("me-sec-reading");
    if (!wrap || !state.paper) return;
    const rd = state.paper.reading;
    const res = state.lastResult;
    const letters = ["A", "B", "C", "D"];

    let clozePassage = escapeHtml(rd.cloze.passage || "");
    clozePassage = clozePassage.replace(/\((\d+)\)\s*_*/g, (_m, n) => {
      const i = Number(n) - 1;
      const q = rd.cloze.questions[i];
      const sel = state.rdCloze[i];
      const word = q && Number.isInteger(sel) && sel >= 0 ? q.options[sel] : "_____";
      return `<span class="inline-block px-1.5 py-0.5 mx-0.5 rounded-lg bg-teal-50 border border-teal-200 font-black text-teal-900 text-xs">(${n}) ${escapeHtml(
        word
      )}</span>`;
    });

    const clozeHtml = rd.cloze.questions
      .map((q, idx) => {
        const sel = state.rdCloze[idx];
        const graded = res ? res.rdClozeRes[idx] : null;
        const opts = q.options
          .map((o, oi) => {
            let cls = "border-slate-200 bg-white text-slate-800";
            if (!graded && sel === oi) cls = "border-teal-500 bg-teal-50 text-teal-900 ring-2 ring-teal-200";
            else if (graded) {
              if (oi === q.correctIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-black";
              else if (sel === oi && !graded.isCorrect) cls = "border-rose-400 bg-rose-50 text-rose-900";
              else cls = "border-slate-200 bg-slate-50 text-slate-400";
            }
            return `<button type="button" data-me-rdc="${idx}" data-me-opt="${oi}" ${
              state.submitted ? "disabled" : ""
            } class="w-full text-left px-3 py-2 min-h-[44px] rounded-xl border-2 font-bold text-sm flex items-center gap-2 ${cls}"><span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-black flex items-center justify-center shrink-0">${
              letters[oi]
            }</span><span>${escapeHtml(o)}</span></button>`;
          })
          .join("");
        const exp = graded
          ? `<div class="mt-2 px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
            }">${graded.isCorrect ? "✅ Chính xác! " : "❌ Chưa đúng. "}${escapeHtml(q.explanation || "")}</div>`
          : "";
        return `<div class="p-3.5 rounded-2xl bg-white border-2 border-slate-200 space-y-2"><div class="font-black text-sm text-teal-900">Câu ${
          idx + 7
        }. Chỗ trống (${idx + 1}):</div><div class="grid grid-cols-2 gap-2">${opts}</div>${exp}</div>`;
      })
      .join("");

    const evidences = state.submitted ? rd.comprehension.questions.map((q) => q.evidence).filter(Boolean) : [];
    const compParas = rd.comprehension.paragraphs
      .map((p) => {
        const txt =
          state.submitted && global.VGAReading?.highlightEvidences
            ? global.VGAReading.highlightEvidences(p, evidences)
            : escapeHtml(p);
        return `<p class="text-sm text-slate-800 leading-relaxed font-semibold">${txt}</p>`;
      })
      .join("");

    const compHtml = rd.comprehension.questions
      .map((q, idx) => {
        const sel = state.rdComp[idx];
        const graded = res ? res.rdCompRes[idx] : null;
        const opts = q.options
          .map((o, oi) => {
            let cls = "border-slate-200 bg-white text-slate-800";
            if (!graded && sel === oi) cls = "border-indigo-500 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-200";
            else if (graded) {
              if (oi === q.correctIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-black";
              else if (sel === oi && !graded.isCorrect) cls = "border-rose-400 bg-rose-50 text-rose-900";
              else cls = "border-slate-200 bg-slate-50 text-slate-400";
            }
            return `<button type="button" data-me-rdq="${idx}" data-me-opt="${oi}" ${
              state.submitted ? "disabled" : ""
            } class="w-full text-left px-3 py-2 min-h-[44px] rounded-xl border-2 font-bold text-sm flex items-start gap-2 ${cls}"><span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-black flex items-center justify-center shrink-0">${
              letters[oi]
            }</span><span>${escapeHtml(o)}</span></button>`;
          })
          .join("");
        const exp = graded
          ? `<div class="mt-2 px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
            }">${graded.isCorrect ? "✅ Chính xác! " : "❌ Chưa đúng. "}${escapeHtml(q.explanation || "")}</div>`
          : "";
        return `<div class="p-3.5 rounded-2xl bg-white border-2 border-slate-200 space-y-2"><div class="font-black text-sm text-slate-900">Câu ${
          idx + 12
        }. ${escapeHtml(q.question)}</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${opts}</div>${exp}</div>`;
      })
      .join("");

    wrap.innerHTML = `
      <div class="card-base bg-white rounded-2xl p-4 border-2 border-teal-200 space-y-2">
        <div class="font-black text-sm text-teal-900">${escapeHtml(rd.cloze.title)}</div>
        <p class="text-sm text-slate-800 leading-relaxed font-semibold">${clozePassage}</p>
      </div>
      <div class="space-y-2.5">${clozeHtml}</div>
      <div class="card-base bg-white rounded-2xl p-4 border-2 border-indigo-200 space-y-2">
        <div class="font-black text-sm text-indigo-900">${escapeHtml(rd.comprehension.title)}</div>
        ${compParas}
      </div>
      <div class="space-y-2.5">${compHtml}</div>`;
  }

  function renderGrammarSection() {
    const wrap = getEl("me-sec-grammar");
    if (!wrap || !state.paper) return;
    const res = state.lastResult;
    const typeLabels = {
      verb_form: "Chia động từ",
      word_form: "Word Form",
      error_fix: "Sửa lỗi",
      rewrite: "Viết lại câu"
    };

    wrap.innerHTML = state.paper.grammarItems
      .map((q, idx) => {
        const val = state.gpInputs[idx] || "";
        const graded = res ? res.gpRes[idx] : null;
        const inpCls = graded
          ? graded.isCorrect
            ? "border-emerald-500 bg-emerald-50 text-emerald-900"
            : "border-rose-400 bg-rose-50 text-rose-900"
          : "border-violet-200 bg-slate-50/70 text-slate-900 focus:border-violet-500 focus:bg-white";
        const prefixHtml =
          q.type === "rewrite" && q.prefix
            ? `<div class="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl">→ ${escapeHtml(q.prefix)} ...</div>`
            : "";
        const exp = graded
          ? `<div class="px-3 py-2 rounded-xl text-xs font-bold ${
              graded.isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
            }">${graded.isCorrect ? "✅ Chính xác! " : `❌ Đáp án chuẩn: ${escapeHtml(q.answers[0])}. `}${escapeHtml(
              q.explanation || ""
            )}</div>`
          : "";
        return `
          <div class="p-3.5 rounded-2xl bg-white border-2 border-slate-200 space-y-2">
            <div class="flex items-center gap-2">
              <span class="font-black text-xs text-violet-700">Câu ${idx + 17}</span>
              <span class="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-black">${typeLabels[q.type] || "Tự luận"}</span>
            </div>
            <div class="font-bold text-sm text-slate-900 leading-relaxed">${escapeHtml(q.prompt)}</div>
            ${prefixHtml}
            <input type="text" data-me-gp="${idx}" value="${escapeHtml(val)}" ${
              state.submitted ? "readonly" : ""
            } autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Gõ đáp án..." class="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 font-bold text-sm outline-none ${inpCls}" />
            ${exp}
          </div>`;
      })
      .join("");
  }

  function buildParentZaloReport(res) {
    const p = state.paper;
    const now = new Date();
    const ddmm = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
    const nameLine = `${state.studentName || "Học sinh"}${state.studentClass ? ` (${state.studentClass})` : ""}`;
    const comment =
      Number(res.score10) >= 8.5
        ? "🌟 Xuất sắc! Con nắm chắc cả 3 kỹ năng Nghe – Đọc – Tự luận."
        : Number(res.score10) >= 6.5
        ? "👍 Khá tốt! Con cần ôn kỹ thêm phần có điểm thấp nhất bên trên."
        : "💪 Cần cố gắng thêm! Thầy/Phụ huynh nhắc con xem lại lời giải chi tiết trên app nhé.";

    return [
      `🏆 PHIẾU ĐIỂM THI THỬ — ${p.title.toUpperCase()}`,
      `👤 Học sinh: ${nameLine} • Ngày: ${ddmm}`,
      `🎯 TỔNG ĐIỂM: ${res.score10}/10 (${res.correctCount}/${res.total} câu đúng • ${res.accuracy}%)`,
      `• 🎧 Nghe hiểu (2 lượt): ${res.lsCorrect}/${res.lsTotal} câu`,
      `• 📖 Đọc hiểu (Cloze + Reading): ${res.rdCorrect}/${res.rdTotal} câu`,
      `• ✍️ Tự luận Ngữ pháp: ${res.gpCorrect}/${res.gpTotal} câu`,
      `⏱ Thời gian làm bài: ${formatMMSS(res.elapsedSec)}`,
      comment
    ].join("\n");
  }

  function gradeExam(forceAuto = false) {
    if (!state.paper || state.submitted) return;
    const prog = countProgress();
    if (!forceAuto) {
      if (prog.answered === 0) {
        if (typeof window !== "undefined" && typeof window.alert === "function") {
          window.alert("Con chưa làm câu nào trong Đề Thi Thử! Hãy làm bài trước khi nộp nhé.");
        }
        return;
      }
      if (prog.answered < prog.total && typeof window !== "undefined" && typeof window.confirm === "function") {
        const ok = window.confirm(
          `Con mới hoàn thành ${prog.answered}/${prog.total} câu (còn ${prog.total - prog.answered} câu trống).\nCon vẫn muốn nộp bài thi thử ngay chứ?`
        );
        if (!ok) return;
      }
    }

    clearTimer();
    stopAudio();
    state.submitted = true;

    const p = state.paper;
    const lsMcqRes = p.listening.mcq.map((q, i) => ({ isCorrect: state.lsMcq[i] === q.correctIndex }));
    const lsGapRes = p.listening.gapfill.map((q, i) => {
      const u = normalizeGap(state.lsGap[i]);
      const acc = q.answers.map(normalizeGap);
      return { isCorrect: Boolean(u) && acc.includes(u) };
    });
    const rdClozeRes = p.reading.cloze.questions.map((q, i) => ({ isCorrect: state.rdCloze[i] === q.correctIndex }));
    const rdCompRes = p.reading.comprehension.questions.map((q, i) => ({ isCorrect: state.rdComp[i] === q.correctIndex }));
    const gpRes = p.grammarItems.map((q, i) => {
      const u = normalizeGrammar(state.gpInputs[i], q.prefix);
      const acc = q.answers.map((a) => normalizeGrammar(a, q.prefix));
      return { isCorrect: Boolean(u) && acc.includes(u) };
    });

    const lsCorrect = lsMcqRes.filter((x) => x.isCorrect).length + lsGapRes.filter((x) => x.isCorrect).length;
    const lsTotal = lsMcqRes.length + lsGapRes.length;
    const rdCorrect = rdClozeRes.filter((x) => x.isCorrect).length + rdCompRes.filter((x) => x.isCorrect).length;
    const rdTotal = rdClozeRes.length + rdCompRes.length;
    const gpCorrect = gpRes.filter((x) => x.isCorrect).length;
    const gpTotal = gpRes.length;

    const correctCount = lsCorrect + rdCorrect + gpCorrect;
    const total = lsTotal + rdTotal + gpTotal;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const score10 = total > 0 ? ((correctCount / total) * 10).toFixed(1) : "0.0";
    const points = correctCount * 100;
    const elapsedSec = Math.max(1, Math.round((Date.now() - state.startedAtMs) / 1000));

    state.lastResult = {
      lsMcqRes,
      lsGapRes,
      rdClozeRes,
      rdCompRes,
      gpRes,
      lsCorrect,
      lsTotal,
      rdCorrect,
      rdTotal,
      gpCorrect,
      gpTotal,
      correctCount,
      total,
      accuracy,
      score10,
      points,
      elapsedSec
    };

    const banner = getEl("me-result-banner");
    const submitWrap = getEl("me-submit-wrap");
    const postActions = getEl("me-post-actions");
    if (banner) {
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <div class="card-base rounded-2xl p-4 border-2 ${
          accuracy >= 50 ? "bg-emerald-50 border-emerald-300 text-emerald-950" : "bg-amber-50 border-amber-300 text-amber-950"
        } space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-black text-base sm:text-lg">🏆 Kết quả Thi Thử (${formatMMSS(elapsedSec)})</div>
            <div class="px-3 py-1 rounded-full bg-white border border-slate-200 font-black text-base text-indigo-700">
              ${score10} / 10 điểm • ${correctCount}/${total} câu (${accuracy}%)
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-center text-xs font-black">
            <div class="p-2 rounded-xl bg-white/80 border border-slate-200">🎧 Nghe<div class="text-sky-700 text-sm">${lsCorrect}/${lsTotal}</div></div>
            <div class="p-2 rounded-xl bg-white/80 border border-slate-200">📖 Đọc<div class="text-teal-700 text-sm">${rdCorrect}/${rdTotal}</div></div>
            <div class="p-2 rounded-xl bg-white/80 border border-slate-200">✍️ Tự luận<div class="text-violet-700 text-sm">${gpCorrect}/${gpTotal}</div></div>
          </div>
        </div>`;
    }
    if (submitWrap) submitWrap.classList.add("hidden");
    if (postActions) postActions.classList.remove("hidden");

    renderListeningSection();
    renderReadingSection();
    renderGrammarSection();

    if (typeof state.onComplete === "function") {
      const wrongItems = p.grammarItems.filter((_, i) => !gpRes[i]?.isCorrect);
      const correctItems = p.grammarItems.filter((_, i) => gpRes[i]?.isCorrect);
      state.onComplete({
        unitId: `g${p.grade}-mock`,
        unitTitle: p.title,
        grade: p.grade,
        mode: "mock-exam",
        score: points,
        accuracy,
        correctCount,
        total,
        elapsedSec,
        wrongItems,
        correctItems
      });
    }
    if (banner) banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function bindEventsOnce() {
    if (bindEventsOnce._bound) return;
    bindEventsOnce._bound = true;

    const btnBack = getEl("me-btn-back");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        if (!state.submitted && countProgress().answered > 0) {
          if (!window.confirm("Bài thi thử đang chạy. Thoát ra sẽ mất bài đang làm — con chắc chắn thoát chứ?")) return;
        }
        clearTimer();
        stopAudio();
        if (typeof state.onExit === "function") state.onExit();
      });
    }

    const btnLobby = getEl("me-btn-lobby");
    if (btnLobby) {
      btnLobby.addEventListener("click", () => {
        clearTimer();
        stopAudio();
        if (typeof state.onExit === "function") state.onExit();
      });
    }

    const btnNew = getEl("me-btn-new");
    if (btnNew) {
      btnNew.addEventListener("click", () => {
        if (state.paper) {
          startMockExam({
            grade: state.paper.grade,
            studentName: state.studentName,
            studentClass: state.studentClass,
            onExit: state.onExit,
            onComplete: state.onComplete
          });
        }
      });
    }

    const btnCopy = getEl("me-btn-copy-zalo");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        if (!state.lastResult) return;
        const msg = buildParentZaloReport(state.lastResult);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(() => {
            btnCopy.textContent = "✅ Đã copy Phiếu điểm Zalo!";
            setTimeout(() => (btnCopy.textContent = "📋 Copy Phiếu điểm gửi Phụ huynh (Zalo)"), 2200);
          }).catch(() => window.prompt("Sao chép phiếu điểm:", msg));
        } else {
          window.prompt("Sao chép phiếu điểm:", msg);
        }
      });
    }

    const btnSubmit = getEl("me-btn-submit");
    if (btnSubmit) btnSubmit.addEventListener("click", () => gradeExam(false));

    ["listening", "reading", "grammar"].forEach((k) => {
      const btn = getEl(`me-tab-${k}`);
      if (btn) {
        btn.addEventListener("click", () => {
          state.activeSection = k;
          updateTabsUI();
        });
      }
    });

    const screen = getEl("screen-mock-exam");
    if (screen) {
      screen.addEventListener("click", (e) => {
        if (state.submitted) return;
        const lsBtn = e.target.closest("[data-me-lsmcq]");
        if (lsBtn) {
          state.lsMcq[Number(lsBtn.getAttribute("data-me-lsmcq"))] = Number(lsBtn.getAttribute("data-me-opt"));
          renderListeningSection();
          updateHeaderProgress();
          return;
        }
        const rdcBtn = e.target.closest("[data-me-rdc]");
        if (rdcBtn) {
          state.rdCloze[Number(rdcBtn.getAttribute("data-me-rdc"))] = Number(rdcBtn.getAttribute("data-me-opt"));
          renderReadingSection();
          updateHeaderProgress();
          return;
        }
        const rdqBtn = e.target.closest("[data-me-rdq]");
        if (rdqBtn) {
          state.rdComp[Number(rdqBtn.getAttribute("data-me-rdq"))] = Number(rdqBtn.getAttribute("data-me-opt"));
          renderReadingSection();
          updateHeaderProgress();
        }
      });

      screen.addEventListener("input", (e) => {
        if (state.submitted) return;
        const lsInp = e.target.closest("[data-me-lsgap]");
        if (lsInp) {
          state.lsGap[Number(lsInp.getAttribute("data-me-lsgap"))] = lsInp.value;
          updateHeaderProgress();
          return;
        }
        const gpInp = e.target.closest("[data-me-gp]");
        if (gpInp) {
          state.gpInputs[Number(gpInp.getAttribute("data-me-gp"))] = gpInp.value;
          updateHeaderProgress();
        }
      });
    }
  }

  function startMockExam(opts = {}) {
    bindEventsOnce();
    clearTimer();
    stopAudio();

    const paper = buildExamPaper(opts.grade || 9);
    if (!paper) return false;

    state.paper = paper;
    state.studentName = opts.studentName || "";
    state.studentClass = opts.studentClass || "";
    state.onExit = opts.onExit || null;
    state.onComplete = opts.onComplete || null;
    state.activeSection = "listening";
    state.remainingSec = EXAM_DURATION_SEC;
    state.startedAtMs = Date.now();
    state.submitted = false;
    state.lastResult = null;
    state.playCount = 0;
    state.inProgress = false;
    state.lsMcq = new Array(paper.listening.mcq.length).fill(-1);
    state.lsGap = new Array(paper.listening.gapfill.length).fill("");
    state.rdCloze = new Array(paper.reading.cloze.questions.length).fill(-1);
    state.rdComp = new Array(paper.reading.comprehension.questions.length).fill(-1);
    state.gpInputs = new Array(paper.grammarItems.length).fill("");

    const titleEl = getEl("me-title");
    const timerEl = getEl("me-timer");
    const banner = getEl("me-result-banner");
    const submitWrap = getEl("me-submit-wrap");
    const postActions = getEl("me-post-actions");
    if (titleEl) titleEl.textContent = paper.title;
    if (timerEl) timerEl.textContent = `⏱ ${formatMMSS(state.remainingSec)}`;
    if (banner) {
      banner.classList.add("hidden");
      banner.innerHTML = "";
    }
    if (submitWrap) submitWrap.classList.remove("hidden");
    if (postActions) postActions.classList.add("hidden");

    const audio = ensureAudio();
    audio.src = paper.listening.audioUrl || "";
    audio.load();

    renderListeningSection();
    renderReadingSection();
    renderGrammarSection();
    updateTabsUI();

    state.timerId = setInterval(() => {
      if (state.submitted) {
        clearTimer();
        return;
      }
      // Tính theo đồng hồ thực để không bị trôi giờ khi chuyển tab trên iOS/Android
      const elapsed = Math.floor((Date.now() - state.startedAtMs) / 1000);
      state.remainingSec = Math.max(0, EXAM_DURATION_SEC - elapsed);
      if (timerEl) {
        timerEl.textContent = `⏱ ${formatMMSS(state.remainingSec)}`;
        timerEl.classList.toggle("text-rose-700", state.remainingSec <= 300);
        timerEl.classList.toggle("bg-rose-100", state.remainingSec <= 300);
      }
      if (state.remainingSec <= 0) {
        gradeExam(true);
      }
    }, 1000);

    return true;
  }

  global.VGAMockExam = {
    startMockExam,
    stopAudio,
    buildExamPaper
  };
})(typeof window !== "undefined" ? window : globalThis);
