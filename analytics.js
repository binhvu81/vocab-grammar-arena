/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v3.3 — THỐNG KÊ ĐIỂM YẾU LỚP HỌC (TEACHER ANALYTICS)
 * Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình
 * Đồng bộ dữ liệu câu trả lời đúng/sai lên Supabase + dự phòng localStorage.
 * ============================================================================
 */
(() => {
  "use strict";

  const STATS_STORAGE_KEY = "vga_weakness_stats_v1";

  const MODE_LABELS = {
    "speed-match": {
      name: "Speed Match",
      badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200"
    },
    "grammar-ninja": {
      name: "Grammar Ninja",
      badgeClass: "bg-indigo-100 text-indigo-700 border-indigo-200"
    },
    "sentence-builder": {
      name: "Sentence Builder",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200"
    }
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeGetStorage() {
    try {
      return localStorage.getItem(STATS_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function safeSetStorage(val) {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, val);
      return true;
    } catch {
      return false;
    }
  }

  function readAllStats() {
    try {
      const raw = safeGetStorage();
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeAllStats(data) {
    return safeSetStorage(JSON.stringify(data));
  }

  function recordAttempt({
    grade,
    unitId,
    unitTitle,
    mode,
    key,
    prompt,
    correctAnswer,
    explanation,
    isCorrect
  }) {
    if (!grade || !unitId || !key || !mode) return;
    const all = readAllStats();
    const unitKey = `${grade}::${unitId}`;

    if (!all[unitKey] || typeof all[unitKey] !== "object") {
      all[unitKey] = {
        grade: String(grade),
        unitId: String(unitId),
        unitTitle: String(unitTitle || unitId),
        items: {}
      };
    } else if (unitTitle) {
      all[unitKey].unitTitle = String(unitTitle);
    }

    const bucket = all[unitKey].items;
    const existing = bucket[key] || {
      key: String(key),
      mode: String(mode),
      prompt: String(prompt || ""),
      correctAnswer: String(correctAnswer || ""),
      explanation: String(explanation || ""),
      attempts: 0,
      wrongCount: 0,
      lastWrongAt: 0
    };

    existing.mode = String(mode);
    if (prompt) existing.prompt = String(prompt);
    if (correctAnswer) existing.correctAnswer = String(correctAnswer);
    if (explanation) existing.explanation = String(explanation);
    existing.attempts = (Number(existing.attempts) || 0) + 1;
    if (!isCorrect) {
      existing.wrongCount = (Number(existing.wrongCount) || 0) + 1;
      existing.lastWrongAt = Date.now();
    }

    bucket[key] = existing;
    writeAllStats(all);

    // Âm thầm đẩy bản ghi lên Supabase (không làm gián đoạn quá trình làm bài)
    if (window.VGASupabase && typeof window.VGASupabase.recordMistakeAttempt === "function") {
      window.VGASupabase.recordMistakeAttempt({
        grade: String(grade),
        unit: String(unitId),
        mode: String(mode),
        question_id: String(key),
        question_text: String(prompt || ""),
        is_correct: Boolean(isCorrect)
      });
    }
  }

  function lookupQuestionMeta(grade, unitId, mode, questionId) {
    const gData = window.APP_DATA?.grades?.[String(grade)];
    const units = Array.isArray(gData?.units) ? gData.units : [];
    const unitObj = units.find((u) => String(u.id) === String(unitId));
    const unitTitle = unitObj ? String(unitObj.title || unitId) : String(unitId);

    let correctAnswer = "";
    let explanation = "";
    const qId = String(questionId || "");

    if (unitObj) {
      if (mode === "speed-match" && qId.startsWith("vocab-")) {
        const rawId = qId.slice(6);
        const v = (unitObj.vocab || []).find((it) => String(it.id) === rawId);
        if (v) {
          correctAnswer = String(v.vi || "");
          explanation = v.example ? `Ví dụ: "${v.example}" (${v.exampleVi || v.vi})` : "";
        }
      } else if (mode === "grammar-ninja" && qId.startsWith("grammar-")) {
        const rawId = qId.slice(8);
        const gq = (unitObj.grammar || []).find((it) => String(it.id) === rawId);
        if (gq && Array.isArray(gq.options)) {
          correctAnswer = String(gq.options[gq.answerIndex] || "");
          explanation = String(gq.explanation || "");
        }
      } else if (mode === "sentence-builder" && qId.startsWith("sentence-")) {
        const rawId = qId.slice(9);
        const sq = (unitObj.sentences || []).find((it) => String(it.id) === rawId);
        if (sq) {
          correctAnswer = String(sq.en || "");
          explanation = sq.vi ? `Nghĩa tiếng Việt: "${sq.vi}"` : "";
        }
      }
    }

    // Fallback từ localStorage nếu là câu từ custom unit đã từng chơi trên máy này
    if (!correctAnswer && !explanation) {
      const allLocal = readAllStats();
      const localItem = allLocal?.[`${grade}::${unitId}`]?.items?.[qId];
      if (localItem) {
        correctAnswer = String(localItem.correctAnswer || "");
        explanation = String(localItem.explanation || "");
      }
    }

    return { unitTitle, correctAnswer, explanation };
  }

  function aggregateCloudRows(rows) {
    const grouped = new Map();
    let totalAttemptsAll = 0;
    let totalWrongAll = 0;

    (Array.isArray(rows) ? rows : []).forEach((row) => {
      if (!row || !row.question_id) return;
      const grade = String(row.grade || "");
      const unitId = String(row.unit || "");
      const mode = String(row.mode || "");
      const qId = String(row.question_id || "");
      const mapKey = `${grade}::${unitId}::${mode}::${qId}`;

      totalAttemptsAll += 1;
      const isWrong = row.is_correct === false;
      if (isWrong) totalWrongAll += 1;

      let entry = grouped.get(mapKey);
      if (!entry) {
        const meta = lookupQuestionMeta(grade, unitId, mode, qId);
        entry = {
          key: qId,
          grade,
          unitId,
          unitTitle: meta.unitTitle,
          mode,
          prompt: String(row.question_text || qId),
          correctAnswer: meta.correctAnswer,
          explanation: meta.explanation,
          attempts: 0,
          wrongCount: 0,
          wrongRate: 0
        };
        grouped.set(mapKey, entry);
      }

      entry.attempts += 1;
      if (isWrong) entry.wrongCount += 1;
      if (row.question_text && (!entry.prompt || entry.prompt === entry.key)) {
        entry.prompt = String(row.question_text);
      }
    });

    const list = [];
    grouped.forEach((item) => {
      if (item.attempts > 0 && item.wrongCount > 0) {
        item.wrongRate = Math.round((item.wrongCount / item.attempts) * 100);
        list.push(item);
      }
    });

    list.sort((a, b) => {
      if (b.wrongRate !== a.wrongRate) return b.wrongRate - a.wrongRate;
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return b.attempts - a.attempts;
    });

    const urgentCount = list.filter((it) => it.wrongRate >= 40).length;

    return {
      items: list,
      summary: {
        totalAttempts: totalAttemptsAll,
        totalWrong: totalWrongAll,
        urgentCount
      }
    };
  }

  function getFilteredItems({ grade = "all", unitId = "all", mode = "all" } = {}) {
    const all = readAllStats();
    const list = [];
    let totalAttemptsAll = 0;
    let totalWrongAll = 0;

    Object.values(all).forEach((unitBucket) => {
      if (!unitBucket || typeof unitBucket !== "object" || !unitBucket.items) return;
      if (grade !== "all" && String(unitBucket.grade) !== String(grade)) return;
      if (unitId !== "all" && String(unitBucket.unitId) !== String(unitId)) return;

      Object.values(unitBucket.items).forEach((item) => {
        if (!item || typeof item !== "object") return;
        if (mode !== "all" && String(item.mode) !== String(mode)) return;

        const attempts = Number(item.attempts) || 0;
        const wrongCount = Number(item.wrongCount) || 0;
        if (attempts <= 0) return;

        totalAttemptsAll += attempts;
        totalWrongAll += wrongCount;

        if (wrongCount > 0) {
          const wrongRate = Math.round((wrongCount / attempts) * 100);
          list.push({
            ...item,
            grade: String(unitBucket.grade),
            unitId: String(unitBucket.unitId),
            unitTitle: String(unitBucket.unitTitle || unitBucket.unitId),
            attempts,
            wrongCount,
            wrongRate
          });
        }
      });
    });

    list.sort((a, b) => {
      if (b.wrongRate !== a.wrongRate) return b.wrongRate - a.wrongRate;
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return b.attempts - a.attempts;
    });

    const urgentCount = list.filter((it) => it.wrongRate >= 40).length;

    return {
      items: list,
      summary: {
        totalAttempts: totalAttemptsAll,
        totalWrong: totalWrongAll,
        urgentCount
      }
    };
  }

  function getUnitsForFilter(grade = "all") {
    const seen = new Map();

    // 1. Toàn bộ Unit có sẵn trong APP_DATA
    const gradesObj = window.APP_DATA?.grades || {};
    Object.keys(gradesObj).forEach((g) => {
      if (grade !== "all" && String(g) !== String(grade)) return;
      const units = Array.isArray(gradesObj[g]?.units) ? gradesObj[g].units : [];
      units.forEach((u) => {
        if (!u || !u.id) return;
        seen.set(String(u.id), {
          grade: String(g),
          unitId: String(u.id),
          unitTitle: String(u.title || u.id)
        });
      });
    });

    // 2. Hợp nhất thêm Unit từng lưu trong localStorage
    const all = readAllStats();
    Object.values(all).forEach((bucket) => {
      if (!bucket || !bucket.unitId) return;
      if (grade !== "all" && String(bucket.grade) !== String(grade)) return;
      if (!seen.has(String(bucket.unitId))) {
        seen.set(String(bucket.unitId), {
          grade: String(bucket.grade),
          unitId: String(bucket.unitId),
          unitTitle: String(bucket.unitTitle || bucket.unitId)
        });
      }
    });

    return Array.from(seen.values());
  }

  function clearStats({ grade = "all", unitId = "all" } = {}) {
    if (grade === "all" && unitId === "all") {
      writeAllStats({});
      return;
    }
    const all = readAllStats();
    Object.keys(all).forEach((k) => {
      const b = all[k];
      if (!b) return;
      const gradeMatch = grade === "all" || String(b.grade) === String(grade);
      const unitMatch = unitId === "all" || String(b.unitId) === String(unitId);
      if (gradeMatch && unitMatch) {
        delete all[k];
      }
    });
    writeAllStats(all);
  }

  let uiCtx = null;
  let renderSeq = 0;
  let lastRenderedData = { items: [], summary: { totalAttempts: 0, totalWrong: 0, urgentCount: 0 } };

  function setCloudBadge(mode, text) {
    const badgeEl = document.getElementById("tc-stat-cloud-status");
    if (!badgeEl) return;
    if (mode === "loading") {
      badgeEl.className =
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200";
    } else if (mode === "cloud") {
      badgeEl.className =
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200";
    } else {
      badgeEl.className =
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200";
    }
    badgeEl.textContent = text;
  }

  function populateUnitDropdown() {
    const gradeEl = document.getElementById("tc-stat-grade");
    const unitEl = document.getElementById("tc-stat-unit");
    if (!gradeEl || !unitEl) return;

    const currentUnit = unitEl.value || "all";
    const units = getUnitsForFilter(gradeEl.value);

    const options = [`<option value="all">Tất cả các Unit (${units.length})</option>`];
    units.forEach((u) => {
      options.push(
        `<option value="${escapeHtml(u.unitId)}">Khối ${escapeHtml(u.grade)} • ${escapeHtml(u.unitTitle)}</option>`
      );
    });
    unitEl.innerHTML = options.join("");
    if (units.some((u) => u.unitId === currentUnit)) {
      unitEl.value = currentUnit;
    } else {
      unitEl.value = "all";
    }
  }

  function renderStatsDom(data, sourceLabel) {
    const attemptsEl = document.getElementById("tc-stat-attempts");
    const wrongEl = document.getElementById("tc-stat-wrong");
    const urgentEl = document.getElementById("tc-stat-urgent");
    const listEl = document.getElementById("tc-stat-list");
    if (!listEl) return;

    const { items, summary } = data;
    lastRenderedData = data;

    if (attemptsEl) attemptsEl.textContent = summary.totalAttempts.toLocaleString("vi-VN");
    if (wrongEl) wrongEl.textContent = summary.totalWrong.toLocaleString("vi-VN");
    if (urgentEl) urgentEl.textContent = summary.urgentCount.toLocaleString("vi-VN");

    if (summary.totalAttempts === 0) {
      listEl.innerHTML = `
        <div class="p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-center space-y-1.5">
          <div class="font-black text-slate-600 text-sm sm:text-base">Chưa có dữ liệu thống kê cho bộ lọc này</div>
          <p class="text-xs font-semibold text-slate-400">
            Hệ thống sẽ tự động ghi nhận số lượt đúng/sai của từng câu hỏi và từ vựng khi học sinh thi đấu (${escapeHtml(sourceLabel)}).
          </p>
        </div>
      `;
      return;
    }

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center space-y-1.5">
          <div class="font-black text-emerald-800 text-sm sm:text-base">Tuyệt vời! Chưa ghi nhận câu nào bị sai</div>
          <p class="text-xs font-semibold text-emerald-700">
            Tổng cộng ${summary.totalAttempts.toLocaleString("vi-VN")} lượt trả lời đều chính xác 100%.
          </p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = items
      .map((item, idx) => {
        const modeMeta = MODE_LABELS[item.mode] || {
          name: item.mode,
          badgeClass: "bg-slate-100 text-slate-700 border-slate-200"
        };
        const isCritical = item.wrongRate >= 50;
        const barColor = isCritical ? "bg-rose-500" : item.wrongRate >= 30 ? "bg-amber-500" : "bg-sky-500";
        const rateBadge = isCritical
          ? "bg-rose-100 text-rose-700 border-rose-200"
          : "bg-amber-100 text-amber-800 border-amber-200";

        return `
          <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-50/90 border-2 border-slate-200/80 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                <span class="px-2 py-0.5 rounded-lg bg-slate-800 text-white text-[11px] font-black">#${idx + 1}</span>
                <span class="px-2 py-0.5 rounded-lg border text-[11px] font-extrabold ${modeMeta.badgeClass}">
                  ${escapeHtml(modeMeta.name)}
                </span>
                <span class="text-xs font-extrabold text-slate-500 truncate">
                  Khối ${escapeHtml(item.grade)} • ${escapeHtml(item.unitTitle)}
                </span>
              </div>
              <span class="px-2.5 py-0.5 rounded-full border text-xs font-black ${rateBadge}">
                Sai ${item.wrongRate}% (${item.wrongCount}/${item.attempts} lượt)
              </span>
            </div>

            <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div class="h-full ${barColor} rounded-full" style="width: ${Math.min(100, item.wrongRate)}%"></div>
            </div>

            <div class="font-black text-slate-900 text-sm sm:text-base leading-snug">
              ${escapeHtml(item.prompt)}
            </div>

            ${
              item.correctAnswer
                ? `<div class="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">
                      Đáp án đúng: ${escapeHtml(item.correctAnswer)}
                    </span>
                  </div>`
                : ""
            }

            ${
              item.explanation
                ? `<p class="text-xs font-semibold text-slate-600 leading-relaxed">${escapeHtml(item.explanation)}</p>`
                : ""
            }
          </div>
        `;
      })
      .join("");
  }

  async function renderTab() {
    const gradeEl = document.getElementById("tc-stat-grade");
    const unitEl = document.getElementById("tc-stat-unit");
    const modeEl = document.getElementById("tc-stat-mode");
    const listEl = document.getElementById("tc-stat-list");
    if (!gradeEl || !unitEl || !modeEl || !listEl) return;

    populateUnitDropdown();

    const filter = {
      grade: gradeEl.value || "all",
      unitId: unitEl.value || "all",
      mode: modeEl.value || "all"
    };

    const currentSeq = ++renderSeq;

    // Hiển thị tức thì dữ liệu cục bộ trong lúc đợi đồng bộ từ Supabase
    const localData = getFilteredItems(filter);
    renderStatsDom(localData, "Dữ liệu cục bộ");

    if (!window.VGASupabase || typeof window.VGASupabase.fetchMistakeAnalytics !== "function") {
      setCloudBadge("fallback", "Dự phòng cục bộ (localStorage)");
      return;
    }

    setCloudBadge("loading", "Đang tải từ Supabase...");

    const cloudRes = await window.VGASupabase.fetchMistakeAnalytics({
      grade: filter.grade,
      unit: filter.unitId,
      mode: filter.mode
    });

    if (currentSeq !== renderSeq) return;

    if (cloudRes && cloudRes.ok) {
      const cloudData = aggregateCloudRows(cloudRes.rows);
      setCloudBadge("cloud", "Đồng bộ đám mây (Supabase)");
      renderStatsDom(cloudData, "Đồng bộ từ Supabase");
    } else {
      const label = window.VGASupabase.statusLabel(cloudRes);
      setCloudBadge("fallback", label);
      renderStatsDom(localData, label);
    }
  }

  function runWithPinCheck(authOpts, actionFn) {
    if (uiCtx && typeof uiCtx.requestTeacherAuth === "function") {
      uiCtx.requestTeacherAuth({
        ...authOpts,
        onSuccess: actionFn
      });
    } else {
      actionFn();
    }
  }

  function initUI(ctx) {
    uiCtx = ctx || {};
    const gradeEl = document.getElementById("tc-stat-grade");
    const unitEl = document.getElementById("tc-stat-unit");
    const modeEl = document.getElementById("tc-stat-mode");
    const refreshBtn = document.getElementById("btn-tc-refresh-stats");
    const exportBtn = document.getElementById("btn-tc-export-stats");
    const resetBtn = document.getElementById("btn-tc-reset-stats");
    const clearAllCloudBtn = document.getElementById("btn-tc-clear-all-cloud");

    if (gradeEl) {
      gradeEl.addEventListener("change", () => {
        if (unitEl) unitEl.value = "all";
        renderTab();
      });
    }
    if (unitEl) unitEl.addEventListener("change", () => renderTab());
    if (modeEl) modeEl.addEventListener("change", () => renderTab());
    if (refreshBtn) refreshBtn.addEventListener("click", () => renderTab());

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const filter = {
          grade: gradeEl?.value || "all",
          unitId: unitEl?.value || "all",
          mode: modeEl?.value || "all"
        };
        const { items, summary } =
          lastRenderedData && Array.isArray(lastRenderedData.items) && lastRenderedData.summary
            ? lastRenderedData
            : getFilteredItems(filter);

        if (items.length === 0) {
          if (uiCtx.showTeacherToast) uiCtx.showTeacherToast("Chưa có dữ liệu điểm yếu để xuất báo cáo.", true);
          return;
        }
        const gradeLabel = filter.grade === "all" ? "Tất cả khối" : `Khối ${filter.grade}`;
        const unitLabel = unitEl?.selectedOptions?.[0]?.textContent || "Tất cả Unit";
        const modeLabel = modeEl?.selectedOptions?.[0]?.textContent || "Tất cả chế độ";

        if (window.VGAExportSheet && typeof window.VGAExportSheet.downloadWeaknessReportHtml === "function") {
          window.VGAExportSheet.downloadWeaknessReportHtml(
            {
              filterLabel: `${gradeLabel} • ${unitLabel} • ${modeLabel}`,
              summary,
              items
            },
            {
              showToast: uiCtx.showTeacherToast,
              copyText: uiCtx.copyText
            }
          );
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const gradeVal = gradeEl?.value || "all";
        const unitVal = unitEl?.value || "all";
        const modeVal = modeEl?.value || "all";
        const scopeLabel =
          gradeVal === "all" && unitVal === "all" && modeVal === "all"
            ? "toàn bộ thống kê điểm yếu của tất cả các lớp"
            : "thống kê điểm yếu theo bộ lọc hiện tại";

        runWithPinCheck(
          {
            title: "Xác thực xóa Thống kê Điểm yếu",
            desc: `Nhập mã PIN Giáo viên để xóa ${scopeLabel} trên Supabase & thiết bị.`
          },
          async () => {
            if (typeof uiCtx.showConfirm === "function") {
              const ok = await uiCtx.showConfirm({
                title: "Đặt lại Thống kê Điểm yếu",
                message: `Bạn có chắc muốn xóa ${scopeLabel} (trên đám mây Supabase và bộ nhớ cục bộ)? Thao tác này phù hợp khi bắt đầu dạy lớp mới.`,
                confirmText: "Đặt lại ngay",
                danger: true
              });
              if (!ok) return;
            }

            let cloudOk = false;
            if (window.VGASupabase && typeof window.VGASupabase.clearMistakeAnalytics === "function") {
              const cloudRes = await window.VGASupabase.clearMistakeAnalytics({
                grade: gradeVal,
                unit: unitVal,
                mode: modeVal
              });
              cloudOk = Boolean(cloudRes && cloudRes.ok);
            }

            clearStats({ grade: gradeVal, unitId: unitVal });
            await renderTab();

            if (uiCtx.showTeacherToast) {
              uiCtx.showTeacherToast(
                cloudOk
                  ? "Đã xóa Thống kê Điểm yếu trên Supabase và thiết bị."
                  : "Đã xóa Thống kê cục bộ (Supabase chưa cho phép xóa qua khóa anon).",
                false
              );
            }
          }
        );
      });
    }

    if (clearAllCloudBtn) {
      clearAllCloudBtn.addEventListener("click", () => {
        runWithPinCheck(
          {
            title: "Xóa dữ liệu BXH / Thống kê",
            desc: "Nhập mã PIN Giáo viên để xóa toàn bộ Bảng xếp hạng & Thống kê Điểm yếu trên Supabase khi bắt đầu lớp mới."
          },
          async () => {
            if (typeof uiCtx.showConfirm === "function") {
              const ok = await uiCtx.showConfirm({
                title: "Xóa toàn bộ BXH & Thống kê",
                message:
                  "Thao tác này sẽ xóa sạch dữ liệu bảng leaderboard và mistake_analytics trên Supabase (cùng bộ nhớ cục bộ) để bắt đầu lớp học mới. Tiếp tục?",
                confirmText: "Xóa sạch ngay",
                danger: true
              });
              if (!ok) return;
            }

            let lbCloudOk = false;
            let statsCloudOk = false;
            let lastReason = "";

            if (window.VGASupabase) {
              const [lbRes, statsRes] = await Promise.all([
                window.VGASupabase.clearLeaderboard({}),
                window.VGASupabase.clearMistakeAnalytics({})
              ]);
              lbCloudOk = Boolean(lbRes && lbRes.ok);
              statsCloudOk = Boolean(statsRes && statsRes.ok);
              lastReason = lbRes?.reason || statsRes?.reason || "";
            }

            clearStats({ grade: "all", unitId: "all" });
            if (typeof uiCtx.clearAllLocalLeaderboards === "function") {
              uiCtx.clearAllLocalLeaderboards();
            }
            if (typeof uiCtx.refreshLeaderboardUI === "function") {
              uiCtx.refreshLeaderboardUI();
            }
            await renderTab();

            if (uiCtx.showTeacherToast) {
              if (lbCloudOk && statsCloudOk) {
                uiCtx.showTeacherToast("Đã xóa sạch toàn bộ dữ liệu BXH & Thống kê trên Supabase và cục bộ!");
              } else if (lastReason === "permission") {
                uiCtx.showTeacherToast(
                  "Đã xóa dữ liệu cục bộ; Supabase đang chặn quyền xóa anon (cần mở Policy DELETE).",
                  true
                );
              } else {
                uiCtx.showTeacherToast(
                  "Đã xóa dữ liệu cục bộ; một phần dữ liệu đám mây chưa thể xóa do mất kết nối.",
                  true
                );
              }
            }
          }
        );
      });
    }
  }

  window.VGAAnalytics = {
    recordAttempt,
    getFilteredItems,
    clearStats,
    initUI,
    renderTab
  };
})();
