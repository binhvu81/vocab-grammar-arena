/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v3.0 — THỐNG KÊ ĐIỂM YẾU LỚP HỌC (TEACHER ANALYTICS)
 * Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình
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
    const all = readAllStats();
    const seen = new Map();
    Object.values(all).forEach((bucket) => {
      if (!bucket || !bucket.unitId) return;
      if (grade !== "all" && String(bucket.grade) !== String(grade)) return;
      seen.set(bucket.unitId, {
        grade: String(bucket.grade),
        unitId: String(bucket.unitId),
        unitTitle: String(bucket.unitTitle || bucket.unitId)
      });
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

  function renderTab() {
    const gradeEl = document.getElementById("tc-stat-grade");
    const unitEl = document.getElementById("tc-stat-unit");
    const modeEl = document.getElementById("tc-stat-mode");
    const attemptsEl = document.getElementById("tc-stat-attempts");
    const wrongEl = document.getElementById("tc-stat-wrong");
    const urgentEl = document.getElementById("tc-stat-urgent");
    const listEl = document.getElementById("tc-stat-list");
    if (!gradeEl || !unitEl || !modeEl || !listEl) return;

    populateUnitDropdown();

    const filter = {
      grade: gradeEl.value || "all",
      unitId: unitEl.value || "all",
      mode: modeEl.value || "all"
    };
    const { items, summary } = getFilteredItems(filter);

    if (attemptsEl) attemptsEl.textContent = summary.totalAttempts.toLocaleString("vi-VN");
    if (wrongEl) wrongEl.textContent = summary.totalWrong.toLocaleString("vi-VN");
    if (urgentEl) urgentEl.textContent = summary.urgentCount.toLocaleString("vi-VN");

    if (summary.totalAttempts === 0) {
      listEl.innerHTML = `
        <div class="p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-center space-y-1.5">
          <div class="font-black text-slate-600 text-sm sm:text-base">Chưa có dữ liệu thống kê cho bộ lọc này</div>
          <p class="text-xs font-semibold text-slate-400">
            Hệ thống sẽ tự động ghi nhận số lượt đúng/sai của từng câu hỏi và từ vựng khi học sinh thi đấu.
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
            Tổng cộng ${summary.totalAttempts} lượt trả lời đều chính xác 100%.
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

            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">
                Đáp án đúng: ${escapeHtml(item.correctAnswer)}
              </span>
            </div>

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

  function initUI(ctx) {
    uiCtx = ctx || {};
    const gradeEl = document.getElementById("tc-stat-grade");
    const unitEl = document.getElementById("tc-stat-unit");
    const modeEl = document.getElementById("tc-stat-mode");
    const exportBtn = document.getElementById("btn-tc-export-stats");
    const resetBtn = document.getElementById("btn-tc-reset-stats");

    if (gradeEl) {
      gradeEl.addEventListener("change", () => {
        if (unitEl) unitEl.value = "all";
        renderTab();
      });
    }
    if (unitEl) unitEl.addEventListener("change", renderTab);
    if (modeEl) modeEl.addEventListener("change", renderTab);

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const filter = {
          grade: gradeEl?.value || "all",
          unitId: unitEl?.value || "all",
          mode: modeEl?.value || "all"
        };
        const { items, summary } = getFilteredItems(filter);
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
      resetBtn.addEventListener("click", async () => {
        const gradeVal = gradeEl?.value || "all";
        const unitVal = unitEl?.value || "all";
        const scopeLabel =
          gradeVal === "all" && unitVal === "all"
            ? "toàn bộ thống kê điểm yếu của tất cả các lớp"
            : `thống kê điểm yếu theo bộ lọc hiện tại`;

        if (typeof uiCtx.showConfirm === "function") {
          const ok = await uiCtx.showConfirm({
            title: "Đặt lại Thống kê Điểm yếu",
            message: `Bạn có chắc muốn xóa ${scopeLabel}? Thao tác này phù hợp khi bắt đầu dạy lớp mới.`,
            confirmText: "Đặt lại ngay",
            danger: true
          });
          if (!ok) return;
        }

        clearStats({ grade: gradeVal, unitId: unitVal });
        renderTab();
        if (uiCtx.showTeacherToast) {
          uiCtx.showTeacherToast("Đã đặt lại dữ liệu Thống kê Điểm yếu Lớp học.");
        }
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
