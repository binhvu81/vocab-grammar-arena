/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v3.0 — XUẤT PHIẾU ÔN TẬP LỖI SAI & BÁO CÁO LỚP HỌC
 * Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình
 * ============================================================================
 */
(() => {
  "use strict";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isInAppWebView() {
    return /Zalo|FBAN|FBAV|Instagram|Line/i.test(navigator.userAgent || "");
  }

  function formatTimestamp(ts = Date.now()) {
    try {
      return new Date(ts).toLocaleString("vi-VN", {
        hour12: false,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return "";
    }
  }

  function buildMistakeSheetHtml(payload) {
    const {
      playerLabel = "Học sinh",
      grade = "",
      unitTitle = "",
      modeName = "",
      score = 0,
      accuracy = 0,
      rankTitle = "",
      wrongItems = []
    } = payload || {};

    const rowsHtml = wrongItems
      .map(
        (item, idx) => `
        <tr>
          <td class="col-num">${idx + 1}</td>
          <td class="col-q"><strong>${escapeHtml(item.prompt)}</strong></td>
          <td class="col-wrong"><span class="badge-wrong">${escapeHtml(item.yourAnswer || "(Bỏ trống)")}</span></td>
          <td class="col-right"><span class="badge-right">${escapeHtml(item.correctAnswer)}</span></td>
          <td class="col-exp">${escapeHtml(item.explanation || "")}</td>
        </tr>`
      )
      .join("");

    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Phiếu Ôn Tập Lỗi Sai — ${escapeHtml(unitTitle)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f172a;
      background: #f8fafc;
      line-height: 1.5;
    }
    .sheet {
      max-width: 960px;
      margin: 0 auto;
      background: #ffffff;
      border: 2px solid #e2e8f0;
      border-radius: 18px;
      padding: 28px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
    }
    .brand-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-bottom: 16px;
      border-bottom: 2px solid #e2e8f0;
    }
    .brand-badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 999px;
      background: #eef2ff;
      color: #4338ca;
      font-weight: 800;
      font-size: 12px;
    }
    h1 {
      margin: 12px 0 4px;
      font-size: 22px;
      color: #1e1b4b;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
      margin: 16px 0 20px;
      padding: 14px;
      border-radius: 12px;
      background: #f1f5f9;
      font-size: 13px;
    }
    .meta-item strong { color: #334155; display: block; font-size: 11px; text-transform: uppercase; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 10px 12px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #312e81;
      color: #ffffff;
      font-weight: 700;
      font-size: 13px;
    }
    tr:nth-child(even) td { background: #f8fafc; }
    .col-num { width: 46px; text-align: center; font-weight: 800; color: #475569; }
    .badge-wrong {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 6px;
      background: #ffe4e6;
      color: #be123c;
      font-weight: 700;
      text-decoration: line-through;
    }
    .badge-right {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 6px;
      background: #d1fae5;
      color: #065f46;
      font-weight: 800;
    }
    .actions {
      margin-bottom: 16px;
      display: flex;
      gap: 10px;
    }
    .btn-print {
      padding: 10px 18px;
      border: none;
      border-radius: 10px;
      background: #4f46e5;
      color: #fff;
      font-weight: 800;
      cursor: pointer;
      font-size: 14px;
    }
    .footer-sign {
      margin-top: 22px;
      text-align: center;
      font-size: 12px;
      font-weight: 700;
      color: #64748b;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { box-shadow: none; border: none; padding: 8px; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="actions">
      <button class="btn-print" onclick="window.print()">In phiếu / Lưu PDF</button>
    </div>

    <div class="brand-bar">
      <div>
        <div class="brand-badge">Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình</div>
        <h1>PHIẾU ÔN TẬP LỖI SAI</h1>
      </div>
      <div style="text-align:right; font-size:12px; color:#64748b; font-weight:700;">
        Ngày tạo: ${escapeHtml(formatTimestamp())}
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-item"><strong>Thí sinh / Đội thi</strong>${escapeHtml(playerLabel)}</div>
      <div class="meta-item"><strong>Bài học</strong>Khối ${escapeHtml(grade)} • ${escapeHtml(unitTitle)}</div>
      <div class="meta-item"><strong>Chế độ</strong>${escapeHtml(modeName)}</div>
      <div class="meta-item"><strong>Kết quả</strong>${escapeHtml(String(score))} điểm • ${escapeHtml(String(accuracy))}% (${escapeHtml(rankTitle)})</div>
    </div>

    <table>
      <thead>
        <tr>
          <th class="col-num">#</th>
          <th>Câu hỏi / Từ vựng</th>
          <th>Đáp án sai đã chọn</th>
          <th>Đáp án đúng</th>
          <th>Giải thích ngữ pháp &amp; ghi nhớ</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="footer-sign">
      Vocab &amp; Grammar Arena • Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình
    </div>
  </div>
</body>
</html>`;
  }

  function buildMistakePlainText(payload) {
    const {
      playerLabel = "Học sinh",
      grade = "",
      unitTitle = "",
      modeName = "",
      score = 0,
      accuracy = 0,
      rankTitle = "",
      wrongItems = []
    } = payload || {};

    const lines = [
      "PHIẾU ÔN TẬP LỖI SAI — VOCAB & GRAMMAR ARENA",
      "Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình",
      `Thí sinh: ${playerLabel} | Khối ${grade} • ${unitTitle} | ${modeName}`,
      `Điểm: ${score} | Chính xác: ${accuracy}% | Danh hiệu: ${rankTitle}`,
      "--------------------------------------------------"
    ];

    wrongItems.forEach((item, idx) => {
      lines.push(`${idx + 1}. Câu hỏi: ${item.prompt}`);
      lines.push(`   - Đáp án sai: ${item.yourAnswer || "(Bỏ trống)"}`);
      lines.push(`   - Đáp án đúng: ${item.correctAnswer}`);
      if (item.explanation) {
        lines.push(`   - Giải thích: ${item.explanation}`);
      }
    });

    return lines.join("\n");
  }

  function triggerBlobDownload(filename, content, mimeType = "text/html;charset=utf-8") {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadMistakeSheet(payload, { showToast, copyText } = {}) {
    if (!payload || !Array.isArray(payload.wrongItems) || payload.wrongItems.length === 0) {
      if (showToast) showToast("Không có câu làm sai nào để tải phiếu ôn tập!");
      return;
    }

    const html = buildMistakeSheetHtml(payload);
    const safeUnit = String(payload.unitId || "unit").replace(/[^a-z0-9-_]/gi, "-");
    const filename = `phieu-on-tap-${safeUnit}.html`;

    if (isInAppWebView() && typeof copyText === "function") {
      copyText(buildMistakePlainText(payload)).catch(() => {});
      triggerBlobDownload(filename, html);
      if (showToast) {
        showToast("Đã tải phiếu ôn tập (kèm sao chép văn bản phòng trình duyệt Zalo chặn tải tệp).");
      }
      return;
    }

    triggerBlobDownload(filename, html);
    if (showToast) {
      showToast(`Đã tải xuống ${filename} — mở bằng trình duyệt để xem hoặc In/Lưu PDF!`);
    }
  }

  function downloadWeaknessReportHtml(report, { showToast } = {}) {
    const { filterLabel = "", summary = {}, items = [] } = report || {};
    const rows = items
      .map(
        (it, i) => `
      <tr>
        <td style="text-align:center;font-weight:800;">${i + 1}</td>
        <td>Khối ${escapeHtml(it.grade)} • ${escapeHtml(it.unitTitle)}</td>
        <td>${escapeHtml(it.mode)}</td>
        <td><strong>${escapeHtml(it.prompt)}</strong></td>
        <td style="color:#065f46;font-weight:700;">${escapeHtml(it.correctAnswer)}</td>
        <td style="color:#be123c;font-weight:800;text-align:center;">${it.wrongRate}% (${it.wrongCount}/${it.attempts})</td>
        <td>${escapeHtml(it.explanation || "")}</td>
      </tr>`
      )
      .join("");

    const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Báo cáo Điểm yếu Lớp học — Tiếng Anh cùng thầy Bình</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; padding: 24px; color: #0f172a; background: #f8fafc; }
    .box { max-width: 1050px; margin: 0 auto; background: #fff; padding: 26px; border-radius: 16px; border: 1px solid #cbd5e1; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 9px 10px; text-align: left; vertical-align: top; }
    th { background: #1e1b4b; color: #fff; }
    .kpi { display: flex; gap: 12px; margin: 14px 0; flex-wrap: wrap; }
    .kpi div { padding: 10px 14px; border-radius: 10px; background: #f1f5f9; font-weight: 700; font-size: 13px; }
  </style>
</head>
<body>
  <div class="box">
    <div style="font-size:12px;font-weight:800;color:#4338ca;">Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình</div>
    <h1 style="margin:6px 0;">BÁO CÁO THỐNG KÊ ĐIỂM YẾU LỚP HỌC</h1>
    <div style="font-size:13px;color:#475569;font-weight:700;">Bộ lọc: ${escapeHtml(filterLabel)} • Xuất lúc: ${escapeHtml(formatTimestamp())}</div>
    <div class="kpi">
      <div>Tổng lượt trả lời: ${summary.totalAttempts || 0}</div>
      <div>Tổng lượt sai: ${summary.totalWrong || 0}</div>
      <div>Câu báo động (sai ≥ 40%): ${summary.urgentCount || 0}</div>
    </div>
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Khối / Unit</th>
          <th>Chế độ</th>
          <th>Câu hỏi / Từ vựng</th>
          <th>Đáp án đúng</th>
          <th>Tỷ lệ sai</th>
          <th>Giải thích</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</body>
</html>`;

    triggerBlobDownload("thong-ke-diem-yeu-lop-hoc.html", html);
    if (showToast) showToast("Đã xuất báo cáo Thống kê Điểm yếu Lớp học!");
  }

  window.VGAExportSheet = {
    buildMistakeSheetHtml,
    buildMistakePlainText,
    downloadMistakeSheet,
    downloadWeaknessReportHtml
  };
})();
