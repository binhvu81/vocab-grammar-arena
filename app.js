/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v3.0 — by Tiếng Anh cùng thầy Bình
 * ============================================================================
 * Phân hệ:
 *   1. Config, Utils, Hash, Tokenizer & Sanitizer
 *   2. IconHelper (cập nhật cục bộ DOM + SVG dự phòng khi mất CDN)
 *   3. SoundEngine (Web Audio API) & SpeechEngine (Web Speech API - Safari/iOS safe)
 *   4. Storage (TeacherAuthStore, LeaderboardStore, CustomUnitsStore)
 *   5. DialogManager, ToastManager & Dark/Light + Projector Controls
 *   6. GameEngine (Timed 60s / Practice ∞, Team Steal Baamboozle, Duolingo Drawer,
 *      Combo x5 50/50, Speed Match, Grammar Ninja, Sentence Builder, Mistake Loop 100%)
 *   7. TeacherStudio (Bulk Import 2.0, QR Instant Pack, Analytics tab, Đổi PIN)
 * ============================================================================
 */

(() => {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. CONFIG, UTILS, HASH, TOKENIZER & SANITIZER
   * -------------------------------------------------------------------------- */
  const STORAGE_KEYS = {
    LEADERBOARD: "vga_leaderboard_v1",
    PLAYER_NAME: "vga_player_name_v1",
    SETTINGS: "vga_settings_v1",
    CUSTOM_UNITS: "vga_custom_units_v1",
    TEACHER_AUTH: "vga_teacher_auth_v2"
  };

  const MODE_META = {
    "speed-match": {
      name: "Speed Match",
      shortName: "Nối từ siêu tốc",
      badgeClass: "bg-emerald-100 text-emerald-700"
    },
    "grammar-ninja": {
      name: "Grammar Ninja",
      shortName: "Trắc nghiệm phản xạ",
      badgeClass: "bg-indigo-100 text-indigo-700"
    },
    "sentence-builder": {
      name: "Sentence Builder",
      shortName: "Sắp xếp câu",
      badgeClass: "bg-amber-100 text-amber-700"
    }
  };

  const MAX_PIN_ATTEMPTS = 5;
  const PIN_LOCKOUT_MS = 30000;
  const MAX_QR_PACK_URL_LEN = 1800;
  const HINT_WORD_COST = 20;
  const PRACTICE_BASE_POINTS = 30;
  const TIMED_BASE_POINTS = 100;

  function formatStopwatch(totalSeconds) {
    const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function hashString(input) {
    const str = `vga_salt_2026::${String(input ?? "")}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      h1 ^= code;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= code + ((i + 1) * 31);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
  }

  // Mã PIN dự phòng khi mất mạng (lưu dưới dạng hash trong localStorage)
  const FALLBACK_OFFLINE_PIN = [49, 55, 48, 53, 57, 55].map((c) => String.fromCharCode(c)).join("");
  const DEFAULT_PIN_HASH = hashString("pin:" + FALLBACK_OFFLINE_PIN);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegExp(str) {
    return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Gom từ thành các cụm có nghĩa gồm 2-3 từ, giữ nguyên chữ viết hoa đầu câu & dấu câu cuối câu
  function splitIntoMeaningfulChunks(sentence) {
    const clean = String(sentence || "").trim().replace(/\s+/g, " ");
    if (!clean) return [];

    const allWords = clean.split(" ").filter(Boolean);
    if (allWords.length <= 1) return allWords;
    if (allWords.length <= 3) {
      return [allWords.slice(0, allWords.length - 1).join(" "), allWords[allWords.length - 1]];
    }

    // Tách theo ranh giới dấu phẩy / chấm phẩy nếu mỗi vế có ít nhất 2 từ
    const rawClauses = clean.split(/([,;]\s+)/);
    const mergedClauses = [];
    for (let i = 0; i < rawClauses.length; i += 2) {
      const text = rawClauses[i] || "";
      const punct = rawClauses[i + 1] ? rawClauses[i + 1].trim() : "";
      const piece = `${text}${punct}`.trim();
      if (!piece) continue;

      if (mergedClauses.length > 0 && piece.split(" ").filter(Boolean).length < 2) {
        mergedClauses[mergedClauses.length - 1] += ` ${piece}`;
      } else {
        mergedClauses.push(piece);
      }
    }

    // Nếu phần đầu sau tách chỉ có 1 từ thì gộp vào vế sau
    if (mergedClauses.length > 1 && mergedClauses[0].split(" ").filter(Boolean).length < 2) {
      mergedClauses[1] = `${mergedClauses[0]} ${mergedClauses[1]}`;
      mergedClauses.shift();
    }

    const chunks = [];
    const clausesToSplit = mergedClauses.length > 0 ? mergedClauses : [clean];

    clausesToSplit.forEach((clause) => {
      const words = clause.split(" ").filter(Boolean);
      const n = words.length;
      if (n <= 3) {
        chunks.push(words.join(" "));
        return;
      }
      const numChunks = Math.max(1, Math.ceil(n / 3));
      const baseSize = Math.floor(n / numChunks);
      const extra = n % numChunks;
      let cursor = 0;
      for (let i = 0; i < numChunks; i++) {
        const len = baseSize + (i < extra ? 1 : 0);
        chunks.push(words.slice(cursor, cursor + len).join(" "));
        cursor += len;
      }
    });

    if (chunks.length < 2 && allWords.length >= 2) {
      const mid = Math.ceil(allWords.length / 2);
      return [allWords.slice(0, mid).join(" "), allWords.slice(mid).join(" ")];
    }
    return chunks;
  }

  function shuffleBankTokens(tokens) {
    if (tokens.length <= 1) return [...tokens];
    const targetNorm = tokens.join(" ");
    let candidate = shuffleArray(tokens);
    const hasVariety = new Set(tokens).size > 1;
    if (hasVariety) {
      for (let attempt = 0; attempt < 6; attempt++) {
        if (candidate.join(" ") !== targetNorm) break;
        candidate = shuffleArray(tokens);
      }
    }
    return candidate;
  }

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return { ok: true };
    } catch (err) {
      const isQuota =
        err && (err.name === "QuotaExceededError" || err.name === "NS_ERROR_DOM_QUOTA_REACHED" || err.code === 22);
      return {
        ok: false,
        error: isQuota
          ? "Bộ nhớ trình duyệt đã đầy! Hãy xóa bớt Unit cũ hoặc xuất JSON ra file data.js."
          : "Trình duyệt đang chặn lưu trữ cục bộ (có thể do Chế độ ẩn danh hoặc WebView)."
      };
    }
  }

  function formatWordWithPhonetic(word, phonetic) {
    const cleanPhon = String(phonetic || "").trim();
    return cleanPhon ? `${word} (${cleanPhon})` : String(word || "");
  }

  function createBalancedBatches(items, maxPerBatch = 5) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const total = items.length;
    if (total <= maxPerBatch) return [items];

    const numBatches = Math.ceil(total / maxPerBatch);
    const baseSize = Math.floor(total / numBatches);
    const extra = total % numBatches;

    const batches = [];
    let cursor = 0;
    for (let i = 0; i < numBatches; i++) {
      const size = baseSize + (i < extra ? 1 : 0);
      batches.push(items.slice(cursor, cursor + size));
      cursor += size;
    }
    return batches;
  }

  function sanitizeUnit(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = String(raw.id || "").trim();
    const title = String(raw.title || "").trim();
    if (!id || !title) return null;

    const vocab = Array.isArray(raw.vocab)
      ? raw.vocab
          .filter((v) => v && typeof v === "object" && String(v.word || "").trim() && String(v.meaning || "").trim())
          .map((v, idx) => ({
            id: String(v.id || `v${idx + 1}`),
            word: String(v.word).trim(),
            phonetic: String(v.phonetic || "").trim(),
            meaning: String(v.meaning).trim(),
            example: String(v.example || "").trim()
          }))
      : [];

    const grammar = Array.isArray(raw.grammar)
      ? raw.grammar
          .filter(
            (q) =>
              q &&
              typeof q === "object" &&
              String(q.question || "").trim() &&
              Array.isArray(q.options) &&
              q.options.length >= 2
          )
          .map((q, idx) => {
            const opts = q.options.map((o) => String(o ?? "").trim()).filter(Boolean);
            const ansIdx = Number.isInteger(q.answer) && q.answer >= 0 && q.answer < opts.length ? q.answer : 0;
            return {
              id: String(q.id || `g${idx + 1}`),
              question: String(q.question).trim(),
              options: opts,
              answer: ansIdx,
              explanation: String(q.explanation || "Xem lại cấu trúc ngữ pháp của bài học.").trim()
            };
          })
      : [];

    const sentences = Array.isArray(raw.sentences)
      ? raw.sentences
          .filter(
            (s) =>
              s &&
              typeof s === "object" &&
              String(s.sentence || "").trim() &&
              (Array.isArray(s.chunks) ? s.chunks.length >= 2 : String(s.sentence).trim().split(/\s+/).length >= 2)
          )
          .map((s, idx) => ({
            id: String(s.id || `s${idx + 1}`),
            sentence: String(s.sentence).trim(),
            chunks: Array.isArray(s.chunks) ? s.chunks.map((c) => String(c ?? "").trim()).filter(Boolean) : [],
            meaning: String(s.meaning || s.sentence).trim(),
            note: String(s.note || "").trim()
          }))
      : [];

    return {
      id,
      title,
      topic: String(raw.topic || "").trim() || "Bài học tự chọn",
      vocab,
      grammar,
      sentences,
      isCustom: Boolean(raw.isCustom)
    };
  }

  function isZaloOrInAppWebView() {
    return /Zalo|FBAN|FBAV|Instagram|Line/i.test(navigator.userAgent || "");
  }

  /* --------------------------------------------------------------------------
   * 2. ICON HELPER (CẬP NHẬT CỤC BỘ + SVG DỰ PHÒNG OFFLINE)
   * -------------------------------------------------------------------------- */
  const SVG_ATTR = `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  const FALLBACK_PATHS = {
    "volume-2": `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>`,
    "volume-x": `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>`,
    "arrow-left": `<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>`,
    "arrow-right": `<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>`,
    x: `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
    trophy: `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`,
    globe: `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
    monitor: `<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>`,
    moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
    sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`,
    "shield-check": `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>`,
    lock: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
    play: `<polygon points="5 3 19 12 5 21 5 3"/>`,
    "rotate-ccw": `<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>`,
    home: `<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
    sparkles: `<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/>`,
    zap: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
    brain: `<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0"/>`,
    puzzle: `<path d="M19.4 14.9C20.2 14.9 21 14.1 21 13.3V7a2 2 0 0 0-2-2h-4.5a2 2 0 1 1-4 0H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.1z"/>`,
    "check-circle-2": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
    "alert-circle": `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`,
    "qr-code": `<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>`,
    award: `<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>`,
    flame: `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`,
    star: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
    timer: `<line x1="10" y1="2" x2="14" y2="2"/><circle cx="12" cy="14" r="8"/><line x1="12" y1="14" x2="15" y2="11"/>`,
    clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
    target: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
    "undo-2": `<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/>`,
    lightbulb: `<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>`,
    copy: `<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,
    download: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>`,
    "file-down": `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>`,
    save: `<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>`,
    "code-2": `<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>`,
    "trash-2": `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,
    "maximize-2": `<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>`,
    "refresh-cw": `<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>`,
    link: `<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`,
    database: `<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>`,
    "file-plus-2": `<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M3 15h6"/><path d="M6 12v6"/>`,
    "graduation-cap": `<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>`,
    "user-round": `<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/>`,
    user: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
    users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
    swords: `<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><polyline points="9.5 17.5 21 6 21 3 18 3 6.5 14.5"/><line x1="5" y1="13" x2="11" y2="19"/><line x1="4" y1="20" x2="8" y2="16"/>`,
    layers: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
    "bar-chart-3": `<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>`,
    "book-open": `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
    "book-open-check": `<path d="M8 3H2v15h7c1.7 0 3 1.3 3 3V7c0-2.2-1.8-4-4-4Z"/><path d="M16 3h6v15h-7c-1.7 0-3 1.3-3 3V7c0-2.2 1.8-4 4-4Z"/><path d="m16 12 2 2 4-4"/>`,
    "gamepad-2": `<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><rect x="2" y="6" width="20" height="12" rx="2"/>`,
    info: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>`,
    smartphone: `<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>`,
    crown: `<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>`,
    medal: `<circle cx="12" cy="14" r="6"/><path d="M9 3h6l-1 6h-4L9 3z"/>`,
    "check-check": `<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>`,
    check: `<polyline points="20 6 9 17 4 12"/>`,
    repeat: `<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>`,
    "flip-horizontal": `<path d="M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M12 20v2"/><path d="M12 14v2"/><path d="M12 8v2"/><path d="M12 2v2"/>`,
    "chevron-left": `<path d="m15 18-6-6 6-6"/>`,
    "chevron-right": `<path d="m9 18 6-6-6-6"/>`,
    infinity: `<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>`,
    split: `<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>`
  };

  function toPascalCase(name) {
    return String(name || "")
      .split("-")
      .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : ""))
      .join("");
  }

  function renderIcons(root = document) {
    const scope = root && typeof root.querySelectorAll === "function" ? root : document;
    const placeholders = scope.querySelectorAll("[data-lucide]");
    if (!placeholders.length) return;

    const lucideObj = window.lucide;
    const hasCreateElement = lucideObj && typeof lucideObj.createElement === "function" && lucideObj.icons;

    placeholders.forEach((el) => {
      const iconName = el.getAttribute("data-lucide");
      const cls = el.getAttribute("class") || "w-5 h-5";
      const id = el.getAttribute("id");

      if (hasCreateElement) {
        const iconDef = lucideObj.icons[toPascalCase(iconName)] || lucideObj.icons[iconName];
        if (iconDef) {
          const svg = lucideObj.createElement(iconDef);
          svg.setAttribute("class", cls);
          svg.setAttribute("aria-hidden", "true");
          if (id) svg.setAttribute("id", id);
          el.replaceWith(svg);
          return;
        }
      }

      const paths = FALLBACK_PATHS[iconName] || `<circle cx="12" cy="12" r="8"/>`;
      const temp = document.createElement("span");
      temp.innerHTML = `<svg ${SVG_ATTR} class="${escapeHtml(cls)}">${paths}</svg>`;
      const svg = temp.firstElementChild;
      if (id) svg.setAttribute("id", id);
      el.replaceWith(svg);
    });
  }

  /* --------------------------------------------------------------------------
   * 3. SOUND ENGINE (Web Audio API) & SPEECH ENGINE (Web Speech API)
   * -------------------------------------------------------------------------- */
  class SoundEngine {
    constructor(enabled = true) {
      this.enabled = enabled;
      this.ctx = null;
      this._bindUnlock();
    }

    _bindUnlock() {
      const unlock = () => {
        if (!this.enabled) return;
        const ctx = this._ensureContext();
        if (ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
          ctx.resume().catch(() => {});
        }
      };
      document.addEventListener("pointerdown", unlock, { passive: true });
      document.addEventListener("touchstart", unlock, { passive: true });
    }

    _ensureContext() {
      if (!this.enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended" || this.ctx.state === "interrupted") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    _playTone(freq, startOffset, duration, type = "sine", volume = 0.14) {
      const ctx = this._ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      this._playTone(540, 0, 0.055, "triangle", 0.08);
    }

    playCorrect(streak = 1) {
      const boost = Math.min(streak - 1, 6) * 35;
      this._playTone(587 + boost, 0, 0.11, "sine", 0.15);
      this._playTone(880 + boost * 1.2, 0.08, 0.18, "triangle", 0.16);
    }

    playWrong() {
      this._playTone(230, 0, 0.14, "sawtooth", 0.10);
      this._playTone(170, 0.11, 0.22, "sawtooth", 0.11);
    }

    playTick() {
      this._playTone(920, 0, 0.045, "square", 0.05);
    }

    playFinish(isSuccess = true) {
      if (isSuccess) {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, idx) => this._playTone(n, idx * 0.09, 0.24, "triangle", 0.15));
      } else {
        this._playTone(392, 0, 0.16, "triangle", 0.12);
        this._playTone(330, 0.15, 0.24, "triangle", 0.12);
      }
    }
  }

  class SpeechEngine {
    constructor(accent = "en-US", enabled = true) {
      this.accent = accent;
      this.enabled = enabled;
      this.voices = [];
      this._speakTimer = null;
      this._loadVoices();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
      }
    }

    _loadVoices() {
      if (!("speechSynthesis" in window)) return;
      try {
        this.voices = window.speechSynthesis.getVoices() || [];
      } catch {
        this.voices = [];
      }
    }

    setAccent(accent) {
      this.accent = accent;
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
      if (!this.enabled) {
        this.stop();
      }
    }

    speak(text, { userInitiated = false } = {}) {
      if (!this.enabled) {
        if (userInitiated) {
          showGlobalToast("Âm thanh đang tắt — bấm biểu tượng loa trên thanh đầu trang để bật lại.");
        }
        return;
      }
      if (!text || !("speechSynthesis" in window)) return;

      const synth = window.speechSynthesis;
      const cleaned = String(text).replace(/_{2,}/g, "blank").trim();
      if (!cleaned) return;

      if (this._speakTimer) {
        clearTimeout(this._speakTimer);
        this._speakTimer = null;
      }

      try {
        synth.cancel();
      } catch {
        // Ignore
      }

      this._speakTimer = setTimeout(() => {
        this._speakTimer = null;
        if (!this.enabled) return;

        const utterance = new SpeechSynthesisUtterance(cleaned);
        utterance.lang = this.accent;
        utterance.rate = 0.92;
        utterance.pitch = 1.0;

        if (!this.voices.length) {
          this._loadVoices();
        }
        const exactVoice =
          this.voices.find((v) => v.lang === this.accent && /Google|Samantha|Daniel|Alex|Karen/i.test(v.name)) ||
          this.voices.find((v) => v.lang === this.accent) ||
          this.voices.find((v) => v.lang.toLowerCase().startsWith(this.accent.toLowerCase().slice(0, 2)));

        if (exactVoice) {
          utterance.voice = exactVoice;
        }

        try {
          if (synth.paused) synth.resume();
          synth.speak(utterance);
        } catch {
          // Ignore WebView restrictions
        }
      }, 50);
    }

    stop() {
      if (this._speakTimer) {
        clearTimeout(this._speakTimer);
        this._speakTimer = null;
      }
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 4. STORAGE (TEACHER AUTH, LEADERBOARD ANTI-CHEAT, CUSTOM UNITS)
   * -------------------------------------------------------------------------- */
  class TeacherAuthStore {
    _read() {
      try {
        const raw = safeStorageGet(STORAGE_KEYS.TEACHER_AUTH);
        const parsed = raw ? JSON.parse(raw) : {};
        const hasV2 = parsed && parsed.v === 2;
        return {
          v: 2,
          pinHash:
            hasV2 && typeof parsed.pinHash === "string" && parsed.pinHash ? parsed.pinHash : DEFAULT_PIN_HASH,
          failCount: Number.isFinite(parsed.failCount) ? parsed.failCount : 0,
          lockUntil: Number.isFinite(parsed.lockUntil) ? parsed.lockUntil : 0
        };
      } catch {
        return { v: 2, pinHash: DEFAULT_PIN_HASH, failCount: 0, lockUntil: 0 };
      }
    }

    _write(data) {
      return safeStorageSet(STORAGE_KEYS.TEACHER_AUTH, JSON.stringify({ ...data, v: 2 }));
    }

    getLockRemainingSec() {
      const auth = this._read();
      const diff = auth.lockUntil - Date.now();
      return diff > 0 ? Math.ceil(diff / 1000) : 0;
    }

    async verifyAsync(pin) {
      const auth = this._read();
      const now = Date.now();
      if (auth.lockUntil > now) {
        return {
          ok: false,
          locked: true,
          remainingSec: Math.ceil((auth.lockUntil - now) / 1000)
        };
      }

      const cleanPin = String(pin || "").trim();
      let activeHash = auth.pinHash;
      let isMatch = false;
      let source = "local";

      if (window.VGASupabase && typeof window.VGASupabase.fetchTeacherPin === "function") {
        const cloudRes = await window.VGASupabase.fetchTeacherPin();
        if (cloudRes && cloudRes.ok && cloudRes.pin) {
          source = "cloud";
          activeHash = hashString("pin:" + cloudRes.pin);
          isMatch = cleanPin === cloudRes.pin;
        }
      }

      if (source !== "cloud") {
        const candidateHash = hashString("pin:" + cleanPin);
        isMatch = candidateHash === activeHash;
      }

      if (isMatch) {
        this._write({ pinHash: activeHash, failCount: 0, lockUntil: 0 });
        return { ok: true, source };
      }

      const nextFail = auth.failCount + 1;
      let lockUntil = 0;
      if (nextFail >= MAX_PIN_ATTEMPTS) {
        lockUntil = now + PIN_LOCKOUT_MS;
      }
      this._write({ pinHash: activeHash, failCount: nextFail, lockUntil });

      if (lockUntil > 0) {
        return { ok: false, locked: true, remainingSec: Math.ceil(PIN_LOCKOUT_MS / 1000), source };
      }
      return { ok: false, locked: false, attemptsLeft: MAX_PIN_ATTEMPTS - nextFail, source };
    }

    async changePinAsync(currentPin, newPin) {
      const check = await this.verifyAsync(currentPin);
      if (!check.ok) {
        return {
          ok: false,
          message: check.locked
            ? `Đang tạm khóa do nhập sai nhiều lần. Thử lại sau ${check.remainingSec} giây.`
            : "Mã PIN hiện tại không đúng!"
        };
      }

      const cleanNew = String(newPin || "").trim();
      if (!/^\d{4,8}$/.test(cleanNew)) {
        return { ok: false, message: "Mã PIN mới phải gồm 4 đến 8 chữ số!" };
      }

      let cloudSynced = false;
      let cloudReason = "";
      if (window.VGASupabase && typeof window.VGASupabase.upsertTeacherPin === "function") {
        const cloudRes = await window.VGASupabase.upsertTeacherPin(cleanNew);
        cloudSynced = Boolean(cloudRes && cloudRes.ok);
        cloudReason = cloudRes?.reason || "";
      }

      const res = this._write({
        pinHash: hashString("pin:" + cleanNew),
        failCount: 0,
        lockUntil: 0
      });
      if (!res.ok && !cloudSynced) {
        return { ok: false, message: res.error || "Không thể lưu mã PIN mới." };
      }

      if (cloudSynced) {
        return {
          ok: true,
          cloudSynced: true,
          message: "Đã cập nhật mã PIN mới lên Supabase & thiết bị! Tất cả máy học sinh sẽ áp dụng ngay."
        };
      }
      return {
        ok: true,
        cloudSynced: false,
        message:
          cloudReason === "permission"
            ? "Đã lưu mã PIN trên thiết bị này, nhưng Supabase chưa cấp quyền ghi bảng app_settings."
            : "Đã lưu mã PIN trên thiết bị này (chưa đồng bộ được lên Supabase do mất kết nối)."
      };
    }

    async resetToDefaultAsync() {
      let cloudSynced = false;
      if (window.VGASupabase && typeof window.VGASupabase.upsertTeacherPin === "function") {
        const cloudRes = await window.VGASupabase.upsertTeacherPin(FALLBACK_OFFLINE_PIN);
        cloudSynced = Boolean(cloudRes && cloudRes.ok);
      }

      const res = this._write({
        pinHash: DEFAULT_PIN_HASH,
        failCount: 0,
        lockUntil: 0
      });
      if (!res.ok && !cloudSynced) return { ok: false, message: res.error };

      return {
        ok: true,
        cloudSynced,
        message: cloudSynced
          ? "Đã khôi phục mã PIN mặc định trên Supabase & thiết bị."
          : "Đã khôi phục mã PIN mặc định trên thiết bị (chưa đồng bộ được lên Supabase)."
      };
    }
  }

  class LeaderboardStore {
    _computeSignature(entry) {
      if (typeof entry.durationSec === "number") {
        return hashString(
          `lb::${entry.id}|${entry.name}|${entry.grade}|${entry.mode}|${entry.score}|${entry.accuracy}|${entry.durationSec}|${entry.createdAt}`
        );
      }
      return hashString(
        `lb::${entry.id}|${entry.name}|${entry.grade}|${entry.mode}|${entry.score}|${entry.accuracy}|${entry.createdAt}`
      );
    }

    _isValidEntry(entry) {
      if (!entry || typeof entry !== "object") return false;
      if (!entry.id || !entry.name || !entry.grade || !entry.mode) return false;
      if (!Number.isFinite(entry.score) || entry.score <= 0 || entry.score > 50000) return false;
      if (!Number.isFinite(entry.accuracy) || entry.accuracy < 0 || entry.accuracy > 100) return false;
      if (typeof entry.sig === "string" && entry.sig.length > 0) {
        return entry.sig === this._computeSignature(entry);
      }
      return true;
    }

    _compareEntries(a, b) {
      if (b.score !== a.score) return b.score - a.score;
      const corrDiff = (Number(b.correctCount) || 0) - (Number(a.correctCount) || 0);
      if (corrDiff !== 0) return corrDiff;
      if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
      const durA = Number.isFinite(a.durationSec) ? a.durationSec : 999999;
      const durB = Number.isFinite(b.durationSec) ? b.durationSec : 999999;
      if (durA !== durB) return durA - durB; // Thời gian ít hơn xếp trên
      return b.createdAt - a.createdAt;
    }

    _normalizeName(name) {
      return String(name || "")
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
    }

    _readAll() {
      try {
        const raw = safeStorageGet(STORAGE_KEYS.LEADERBOARD);
        const parsed = raw ? JSON.parse(raw) : {};
        return typeof parsed === "object" && parsed !== null ? parsed : {};
      } catch {
        return {};
      }
    }

    _writeAll(data) {
      return safeStorageSet(STORAGE_KEYS.LEADERBOARD, JSON.stringify(data));
    }

    getByGrade(grade) {
      const all = this._readAll();
      const rawList = Array.isArray(all[grade]) ? all[grade] : [];
      return rawList.filter((e) => this._isValidEntry(e)).sort((a, b) => this._compareEntries(a, b));
    }

    getFiltered({ grade, unitId = "all", mode = "all", limit = 10 } = {}) {
      const list = this.getByGrade(grade).filter((e) => {
        if (unitId && unitId !== "all" && String(e.unitId || "") !== String(unitId)) return false;
        if (mode && mode !== "all" && String(e.mode || "") !== String(mode)) return false;
        return true;
      });
      return list.slice(0, Math.max(1, Number(limit) || 10));
    }

    addEntry(rawEntry) {
      if (!rawEntry || rawEntry.score <= 0) {
        return {
          ok: true,
          skippedZero: true,
          isNewRecord: false,
          list: this.getFiltered({
            grade: rawEntry?.grade || "8",
            unitId: rawEntry?.unitId || "all",
            mode: rawEntry?.mode || "all",
            limit: 10
          })
        };
      }

      const entry = {
        ...rawEntry,
        sig: this._computeSignature(rawEntry)
      };

      const all = this._readAll();
      const currentList = this.getByGrade(entry.grade);
      const playerKey = `${this._normalizeName(entry.name)}::${entry.unitId || ""}::${entry.mode}`;

      let isNewRecord = true;
      const existingIdx = currentList.findIndex(
        (item) => `${this._normalizeName(item.name)}::${item.unitId || ""}::${item.mode}` === playerKey
      );

      if (existingIdx >= 0) {
        const prev = currentList[existingIdx];
        if (this._compareEntries(entry, prev) < 0) {
          currentList[existingIdx] = entry;
        } else {
          isNewRecord = false;
        }
      } else {
        currentList.push(entry);
      }

      currentList.sort((a, b) => this._compareEntries(a, b));

      all[entry.grade] = currentList.slice(0, 50);
      const saveRes = this._writeAll(all);
      return {
        ok: saveRes.ok,
        error: saveRes.error,
        skippedZero: false,
        isNewRecord,
        list: this.getFiltered({
          grade: entry.grade,
          unitId: entry.unitId || "all",
          mode: entry.mode || "all",
          limit: 10
        })
      };
    }

    clearGrade(grade) {
      const all = this._readAll();
      all[grade] = [];
      return this._writeAll(all);
    }

    clearFiltered({ grade = "all", unitId = "all", mode = "all" } = {}) {
      const all = this._readAll();
      if (grade === "all") {
        Object.keys(all).forEach((g) => {
          const list = Array.isArray(all[g]) ? all[g] : [];
          all[g] = list.filter((e) => {
            const matchUnit = unitId === "all" || String(e.unitId || "") === String(unitId);
            const matchMode = mode === "all" || String(e.mode || "") === String(mode);
            return !(matchUnit && matchMode);
          });
        });
      } else {
        const list = Array.isArray(all[grade]) ? all[grade] : [];
        all[grade] = list.filter((e) => {
          const matchUnit = unitId === "all" || String(e.unitId || "") === String(unitId);
          const matchMode = mode === "all" || String(e.mode || "") === String(mode);
          return !(matchUnit && matchMode);
        });
      }
      return this._writeAll(all);
    }

    clearAll() {
      return this._writeAll({});
    }
  }

  const BUILTIN_UNITS_SNAPSHOT = {};
  Object.keys(window.APP_DATA.grades).forEach((g) => {
    const rawUnits = Array.isArray(window.APP_DATA.grades[g].units) ? window.APP_DATA.grades[g].units : [];
    BUILTIN_UNITS_SNAPSHOT[g] = rawUnits.map((u) => sanitizeUnit(u)).filter(Boolean);
  });

  class CustomUnitsStore {
    constructor() {
      this.transientPacks = {};
    }

    _readAll() {
      try {
        const raw = safeStorageGet(STORAGE_KEYS.CUSTOM_UNITS);
        const parsed = raw ? JSON.parse(raw) : {};
        return typeof parsed === "object" && parsed !== null ? parsed : {};
      } catch {
        return {};
      }
    }

    _writeAll(data) {
      return safeStorageSet(STORAGE_KEYS.CUSTOM_UNITS, JSON.stringify(data));
    }

    getAllList() {
      const all = this._readAll();
      const result = [];
      Object.keys(all).forEach((grade) => {
        if (Array.isArray(all[grade])) {
          all[grade].forEach((raw) => {
            const clean = sanitizeUnit({ ...raw, isCustom: true });
            if (clean) result.push({ grade, unit: clean });
          });
        }
      });
      return result;
    }

    saveUnit(grade, unitObj) {
      const clean = sanitizeUnit({ ...unitObj, isCustom: true });
      if (!clean) return { ok: false, error: "Dữ liệu Unit không hợp lệ." };

      const all = this._readAll();
      const list = Array.isArray(all[grade]) ? all[grade].map((u) => sanitizeUnit(u)).filter(Boolean) : [];
      const existingIdx = list.findIndex((u) => u.id === clean.id);
      if (existingIdx >= 0) {
        list[existingIdx] = clean;
      } else {
        list.push(clean);
      }
      all[grade] = list;
      const writeRes = this._writeAll(all);
      if (!writeRes.ok) {
        return writeRes;
      }
      this.mergeIntoAppData();
      return { ok: true };
    }

    deleteUnit(grade, unitId) {
      const all = this._readAll();
      if (!Array.isArray(all[grade])) return { ok: true };
      all[grade] = all[grade].filter((u) => u && u.id !== unitId);
      const res = this._writeAll(all);
      this.mergeIntoAppData();
      return res;
    }

    injectTransientPack(grade, unitObj) {
      const clean = sanitizeUnit({ ...unitObj, isCustom: true });
      if (!clean || !window.APP_DATA.grades[grade]) return null;
      if (!Array.isArray(this.transientPacks[grade])) {
        this.transientPacks[grade] = [];
      }
      this.transientPacks[grade] = this.transientPacks[grade].filter((u) => u.id !== clean.id);
      this.transientPacks[grade].push(clean);
      this.mergeIntoAppData();
      return clean;
    }

    mergeIntoAppData() {
      const all = this._readAll();
      Object.keys(window.APP_DATA.grades).forEach((g) => {
        const byId = new Map();
        const baseUnits = BUILTIN_UNITS_SNAPSHOT[g] || [];
        baseUnits.forEach((u) => byId.set(u.id, u));

        const customRaw = Array.isArray(all[g]) ? all[g] : [];
        customRaw.forEach((raw) => {
          const clean = sanitizeUnit({ ...raw, isCustom: true });
          if (clean) byId.set(clean.id, clean);
        });

        const transientRaw = Array.isArray(this.transientPacks[g]) ? this.transientPacks[g] : [];
        transientRaw.forEach((u) => {
          const clean = sanitizeUnit({ ...u, isCustom: true });
          if (clean) byId.set(clean.id, clean);
        });

        window.APP_DATA.grades[g].units = Array.from(byId.values());
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 5. TRẠNG THÁI ỨNG DỤNG, DOM, DIALOG MANAGER & TOAST
   * -------------------------------------------------------------------------- */
  const settings = (() => {
    try {
      const saved = JSON.parse(safeStorageGet(STORAGE_KEYS.SETTINGS) || "{}");
      return {
        soundEnabled: saved.soundEnabled !== false,
        accent: saved.accent === "en-GB" ? "en-GB" : "en-US",
        projectorMode: Boolean(saved.projectorMode),
        darkMode: Boolean(saved.darkMode)
      };
    } catch {
      return { soundEnabled: true, accent: "en-US", projectorMode: false, darkMode: false };
    }
  })();

  const sound = new SoundEngine(settings.soundEnabled);
  const speech = new SpeechEngine(settings.accent, settings.soundEnabled);
  const teacherAuth = new TeacherAuthStore();
  const leaderboard = new LeaderboardStore();
  const customUnitsStore = new CustomUnitsStore();

  const state = {
    screen: "lobby", // lobby | arena | result
    playerName: safeStorageGet(STORAGE_KEYS.PLAYER_NAME) || "",
    matchType: "solo", // solo | team
    teamAName: "Đội A",
    teamBName: "Đội B",
    pace: "timed", // timed | practice
    selectedGrade: "8",
    selectedUnitId: "g8-u7",
    selectedMode: "speed-match",
    modalLbGrade: "8",
    modalLbUnit: "all",
    modalLbMode: "all",
    lbFetchSeq: 0,
    resLbFetchSeq: 0,
    teacherTab: "import",
    jsonExportMode: "unit",
    lastExportedUnit: null,
    lastExportedGrade: "7",
    lastResultPayload: null,
    pinAction: null,
    pinLockTimer: null,
    pinVerifying: false,
    confirmResolve: null,
    game: null
  };

  const dom = {
    btnHeaderHome: document.getElementById("btn-header-home"),
    btnToggleTheme: document.getElementById("btn-toggle-theme"),
    btnToggleProjector: document.getElementById("btn-toggle-projector"),
    btnToggleAccent: document.getElementById("btn-toggle-accent"),
    accentLabel: document.getElementById("accent-label"),
    btnToggleSound: document.getElementById("btn-toggle-sound"),
    soundIcon: document.getElementById("sound-icon"),
    btnHeaderLeaderboard: document.getElementById("btn-header-leaderboard"),
    toastGlobal: document.getElementById("toast-global"),

    screenLobby: document.getElementById("screen-lobby"),
    screenArena: document.getElementById("screen-arena"),
    screenResult: document.getElementById("screen-result"),

    lobbyNotice: document.getElementById("lobby-notice"),
    lobbyNoticeIcon: document.getElementById("lobby-notice-icon"),
    lobbyNoticeText: document.getElementById("lobby-notice-text"),
    btnCloseLobbyNotice: document.getElementById("btn-close-lobby-notice"),

    btnMatchSolo: document.getElementById("btn-match-solo"),
    btnMatchTeam: document.getElementById("btn-match-team"),
    soloNameWrap: document.getElementById("solo-name-wrap"),
    lobbyTeamBanner: document.getElementById("lobby-team-banner"),
    lobbyTeamBannerText: document.getElementById("lobby-team-banner-text"),
    btnExitTeamMode: document.getElementById("btn-exit-team-mode"),
    teamNamesWrap: document.getElementById("team-names-wrap"),
    inputPlayerName: document.getElementById("input-player-name"),
    inputTeamA: document.getElementById("input-team-a"),
    inputTeamB: document.getElementById("input-team-b"),
    btnTcStartTeam: document.getElementById("btn-tc-start-team"),
    nameError: document.getElementById("name-error"),
    gradeSelector: document.getElementById("grade-selector"),
    selectUnit: document.getElementById("select-unit"),
    unitInfoBox: document.getElementById("unit-info-box"),
    btnOpenFlashcards: document.getElementById("btn-open-flashcards"),
    btnOpenGrammarGuide: document.getElementById("btn-open-grammar-guide"),
    modeCards: document.querySelectorAll(".mode-card"),
    btnPaceTimed: document.getElementById("btn-pace-timed"),
    btnPacePractice: document.getElementById("btn-pace-practice"),
    btnStartGame: document.getElementById("btn-start-game"),
    btnLobbyLeaderboard: document.getElementById("btn-lobby-leaderboard"),

    arenaTeamBar: document.getElementById("arena-team-bar"),
    teamACard: document.getElementById("team-a-card"),
    teamBCard: document.getElementById("team-b-card"),
    btnTeamSwap: document.getElementById("btn-team-swap"),

    btnQuitArena: document.getElementById("btn-quit-arena"),
    hudModeTitle: document.getElementById("hud-mode-title"),
    hudUnitSubtitle: document.getElementById("hud-unit-subtitle"),
    hudPowerupBadge: document.getElementById("hud-powerup-badge"),
    hudPowerupText: document.getElementById("hud-powerup-text"),
    hudStreakBox: document.getElementById("hud-streak-box"),
    hudStreakText: document.getElementById("hud-streak-text"),
    hudScore: document.getElementById("hud-score"),
    scorePopupAnchor: document.getElementById("score-popup-anchor"),
    hudTimerBox: document.getElementById("hud-timer-box"),
    hudTimerText: document.getElementById("hud-timer-text"),
    hudTimerPausedTag: document.getElementById("hud-timer-paused-tag"),
    hudTimeBar: document.getElementById("hud-time-bar"),
    hudProgressText: document.getElementById("hud-progress-text"),
    hudProgressBar: document.getElementById("hud-progress-bar"),
    arenaStage: document.getElementById("arena-stage"),

    feedbackDrawer: document.getElementById("feedback-drawer"),
    feedbackDrawerContent: document.getElementById("feedback-drawer-content"),

    resultMedalBox: document.getElementById("result-medal-box"),
    resultRankBadge: document.getElementById("result-rank-badge"),
    resultPlayerTitle: document.getElementById("result-player-title"),
    resultMetaSubtitle: document.getElementById("result-meta-subtitle"),
    resultTeamBanner: document.getElementById("result-team-banner"),
    resTotalScore: document.getElementById("res-total-score"),
    resAccuracy: document.getElementById("res-accuracy"),
    resCorrectCount: document.getElementById("res-correct-count"),
    resMaxStreak: document.getElementById("res-max-streak"),
    resWrongBadge: document.getElementById("res-wrong-badge"),
    resultWrongList: document.getElementById("result-wrong-list"),
    resLbTitle: document.getElementById("res-lb-title"),
    resLbScope: document.getElementById("res-lb-scope"),
    resLbCloudStatus: document.getElementById("res-lb-cloud-status"),
    resLbNote: document.getElementById("res-lb-note"),
    resultLeaderboardList: document.getElementById("result-leaderboard-list"),
    btnRetryMistakes: document.getElementById("btn-retry-mistakes"),
    btnRetryMistakesLabel: document.getElementById("btn-retry-mistakes-label"),
    btnDownloadMistakeSheet: document.getElementById("btn-download-mistake-sheet"),
    btnCopyMistakeSheet: document.getElementById("btn-copy-mistake-sheet"),
    btnPlayAgain: document.getElementById("btn-play-again"),
    btnBackLobby: document.getElementById("btn-back-lobby"),
    btnResultAllLb: document.getElementById("btn-result-all-lb"),

    modalLeaderboard: document.getElementById("modal-leaderboard"),
    btnCloseLeaderboard: document.getElementById("btn-close-leaderboard"),
    lbGradeTabs: document.getElementById("lb-grade-tabs"),
    lbFilterUnit: document.getElementById("lb-filter-unit"),
    lbFilterMode: document.getElementById("lb-filter-mode"),
    lbCloudStatus: document.getElementById("lb-cloud-status"),
    btnLbRefresh: document.getElementById("btn-lb-refresh"),
    btnClearGradeLb: document.getElementById("btn-clear-grade-lb"),
    modalLeaderboardBody: document.getElementById("modal-leaderboard-body"),

    btnOpenTeacher: document.getElementById("btn-open-teacher"),
    modalTeacherPin: document.getElementById("modal-teacher-pin"),
    pinModalTitle: document.getElementById("pin-modal-title"),
    pinModalDesc: document.getElementById("pin-modal-desc"),
    btnClosePin: document.getElementById("btn-close-pin"),
    inputTeacherPin: document.getElementById("input-teacher-pin"),
    teacherPinError: document.getElementById("teacher-pin-error"),
    btnCancelPin: document.getElementById("btn-cancel-pin"),
    btnSubmitPin: document.getElementById("btn-submit-pin"),

    modalTeacherPanel: document.getElementById("modal-teacher-panel"),
    btnCloseTeacherPanel: document.getElementById("btn-close-teacher-panel"),
    teacherTabBtns: document.querySelectorAll(".teacher-tab-btn"),
    teacherTabImport: document.getElementById("teacher-tab-import"),
    teacherTabQr: document.getElementById("teacher-tab-qr"),
    teacherTabAnalytics: document.getElementById("teacher-tab-analytics"),
    teacherTabTeam: document.getElementById("teacher-tab-team"),
    teacherTabSecurity: document.getElementById("teacher-tab-security"),

    tcGrade: document.getElementById("tc-grade"),
    tcUnitTitle: document.getElementById("tc-unit-title"),
    tcUnitTopic: document.getElementById("tc-unit-topic"),
    btnTcSample: document.getElementById("btn-tc-sample"),
    tcBulkInput: document.getElementById("tc-bulk-input"),
    tcAutoGrammar: document.getElementById("tc-auto-grammar"),
    tcGrammarInput: document.getElementById("tc-grammar-input"),
    tcParseStatus: document.getElementById("tc-parse-status"),
    btnTcSaveLocal: document.getElementById("btn-tc-save-local"),
    btnTcExportJson: document.getElementById("btn-tc-export-json"),
    tcToast: document.getElementById("tc-toast"),

    tcJsonWrapper: document.getElementById("tc-json-wrapper"),
    btnJsonModeUnit: document.getElementById("btn-json-mode-unit"),
    btnJsonModeFull: document.getElementById("btn-json-mode-full"),
    btnTcCopyJson: document.getElementById("btn-tc-copy-json"),
    btnTcDownloadJson: document.getElementById("btn-tc-download-json"),
    tcJsonHint: document.getElementById("tc-json-hint"),
    tcZaloHint: document.getElementById("tc-zalo-hint"),
    tcJsonOutput: document.getElementById("tc-json-output"),
    tcCustomUnitsList: document.getElementById("tc-custom-units-list"),

    tcQrUrl: document.getElementById("tc-qr-url"),
    tcQrIncludeParams: document.getElementById("tc-qr-include-params"),
    tcQrCurrentSelection: document.getElementById("tc-qr-current-selection"),
    tcQrEmbedWrap: document.getElementById("tc-qr-embed-wrap"),
    tcQrEmbedPack: document.getElementById("tc-qr-embed-pack"),
    tcQrLocalWarning: document.getElementById("tc-qr-local-warning"),
    tcQrWarningText: document.getElementById("tc-qr-warning-text"),
    btnTcGenerateQr: document.getElementById("btn-tc-generate-qr"),
    btnTcCopyUrl: document.getElementById("btn-tc-copy-url"),
    btnTcFullscreenQr: document.getElementById("btn-tc-fullscreen-qr"),
    tcQrCanvas: document.getElementById("tc-qr-canvas"),
    tcQrCaption: document.getElementById("tc-qr-caption"),

    tcPinCurrent: document.getElementById("tc-pin-current"),
    tcPinNew: document.getElementById("tc-pin-new"),
    tcPinConfirm: document.getElementById("tc-pin-confirm"),
    tcPinStatus: document.getElementById("tc-pin-status"),
    btnTcChangePin: document.getElementById("btn-tc-change-pin"),
    btnTcResetPin: document.getElementById("btn-tc-reset-pin"),

    modalQrProjector: document.getElementById("modal-qr-projector"),
    btnCloseQrProjector: document.getElementById("btn-close-qr-projector"),
    projectorQrMeta: document.getElementById("projector-qr-meta"),
    projectorQrCanvas: document.getElementById("projector-qr-canvas"),
    projectorQrUrl: document.getElementById("projector-qr-url"),

    modalConfirm: document.getElementById("modal-confirm"),
    confirmTitle: document.getElementById("confirm-title"),
    confirmMessage: document.getElementById("confirm-message"),
    btnCloseConfirm: document.getElementById("btn-close-confirm"),
    btnConfirmCancel: document.getElementById("btn-confirm-cancel"),
    btnConfirmOk: document.getElementById("btn-confirm-ok")
  };

  function showGlobalToast(message) {
    dom.toastGlobal.textContent = message;
    dom.toastGlobal.classList.remove("hidden");
    clearTimeout(showGlobalToast._tid);
    showGlobalToast._tid = setTimeout(() => {
      dom.toastGlobal.classList.add("hidden");
    }, 2800);
  }

  function showLobbyNotice(message, type = "info") {
    const themeMap = {
      info: "rounded-2xl p-4 border-2 border-indigo-200 bg-indigo-50 text-indigo-900 text-sm font-bold flex items-start justify-between gap-3 animate-pop",
      success: "rounded-2xl p-4 border-2 border-emerald-200 bg-emerald-50 text-emerald-900 text-sm font-bold flex items-start justify-between gap-3 animate-pop",
      warning: "rounded-2xl p-4 border-2 border-amber-200 bg-amber-50 text-amber-950 text-sm font-bold flex items-start justify-between gap-3 animate-pop"
    };
    dom.lobbyNotice.className = themeMap[type] || themeMap.info;
    dom.lobbyNoticeText.textContent = message;
    dom.lobbyNotice.classList.remove("hidden");
    renderIcons(dom.lobbyNotice);
  }

  function hideLobbyNotice() {
    dom.lobbyNotice.classList.add("hidden");
  }

  function showConfirm({ title = "Xác nhận", message = "", confirmText = "Đồng ý", danger = true }) {
    if (state.confirmResolve) {
      state.confirmResolve(false);
    }
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    dom.btnConfirmOk.textContent = confirmText;
    dom.btnConfirmOk.className = `btn-game flex-1 py-3 rounded-2xl border-2 border-b-4 font-black text-sm text-white ${
      danger
        ? "bg-rose-600 hover:bg-rose-500 border-rose-700"
        : "bg-indigo-600 hover:bg-indigo-500 border-indigo-700"
    }`;
    dom.modalConfirm.classList.remove("hidden");
    renderIcons(dom.modalConfirm);

    return new Promise((resolve) => {
      state.confirmResolve = resolve;
    });
  }

  function closeConfirmModal(accepted = false) {
    dom.modalConfirm.classList.add("hidden");
    if (typeof state.confirmResolve === "function") {
      const resolve = state.confirmResolve;
      state.confirmResolve = null;
      resolve(accepted);
    }
  }

  function isAnyModalOpen() {
    return (
      !dom.modalLeaderboard.classList.contains("hidden") ||
      !dom.modalTeacherPin.classList.contains("hidden") ||
      !dom.modalTeacherPanel.classList.contains("hidden") ||
      !dom.modalQrProjector.classList.contains("hidden") ||
      !dom.modalConfirm.classList.contains("hidden") ||
      Boolean(window.VGAFlashcards && window.VGAFlashcards.isOpen()) ||
      Boolean(window.VGAGrammarGuide && window.VGAGrammarGuide.isOpen())
    );
  }

  function saveSettings() {
    safeStorageSet(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  function updateHeaderControls() {
    dom.accentLabel.textContent = settings.accent === "en-GB" ? "UK" : "US";

    // Dark Mode / Light Mode
    document.body.classList.toggle("dark-mode", settings.darkMode);
    const themeEl = document.getElementById("theme-icon") || dom.btnToggleTheme.querySelector("svg, [data-lucide]");
    if (themeEl) {
      const ph = document.createElement("i");
      ph.id = "theme-icon";
      ph.setAttribute("data-lucide", settings.darkMode ? "sun" : "moon");
      ph.setAttribute("class", "w-4 h-4 sm:w-5 sm:h-5");
      themeEl.replaceWith(ph);
      renderIcons(dom.btnToggleTheme);
    }
    dom.btnToggleTheme.className = `btn-game inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl border-2 border-b-4 ${
      settings.darkMode
        ? "bg-amber-400 text-amber-950 border-amber-500"
        : "bg-slate-100 hover:bg-indigo-50 text-slate-700 border-slate-200"
    }`;

    const soundEl = document.getElementById("sound-icon") || dom.btnToggleSound.querySelector("svg, [data-lucide]");
    if (soundEl) {
      const placeholder = document.createElement("i");
      placeholder.id = "sound-icon";
      placeholder.setAttribute("data-lucide", settings.soundEnabled ? "volume-2" : "volume-x");
      placeholder.setAttribute("class", "w-5 h-5");
      soundEl.replaceWith(placeholder);
      renderIcons(dom.btnToggleSound);
    }

    dom.btnToggleSound.classList.toggle("bg-slate-100", !settings.soundEnabled);
    dom.btnToggleSound.classList.toggle("text-slate-400", !settings.soundEnabled);
    dom.btnToggleSound.classList.toggle("border-slate-200", !settings.soundEnabled);
    dom.btnToggleSound.classList.toggle("bg-amber-50", settings.soundEnabled);
    dom.btnToggleSound.classList.toggle("text-amber-700", settings.soundEnabled);
    dom.btnToggleSound.classList.toggle("border-amber-200", settings.soundEnabled);

    document.body.classList.toggle("projector-mode", settings.projectorMode);
    dom.btnToggleProjector.classList.toggle("bg-indigo-600", settings.projectorMode);
    dom.btnToggleProjector.classList.toggle("text-white", settings.projectorMode);
    dom.btnToggleProjector.classList.toggle("border-indigo-700", settings.projectorMode);
    dom.btnToggleProjector.classList.toggle("bg-slate-100", !settings.projectorMode);
    dom.btnToggleProjector.classList.toggle("text-slate-700", !settings.projectorMode);
    dom.btnToggleProjector.classList.toggle("border-slate-200", !settings.projectorMode);

    const inArena = state.screen === "arena";
    dom.btnHeaderLeaderboard.disabled = inArena;
    dom.btnHeaderLeaderboard.classList.toggle("opacity-45", inArena);
  }

  function switchScreen(target) {
    state.screen = target;
    dom.screenLobby.classList.toggle("hidden", target !== "lobby");
    dom.screenArena.classList.toggle("hidden", target !== "arena");
    dom.screenResult.classList.toggle("hidden", target !== "result");
    updateHeaderControls();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getSelectedUnit() {
    const gradeData = window.APP_DATA.grades[state.selectedGrade];
    if (!gradeData) return null;
    return gradeData.units.find((u) => u.id === state.selectedUnitId) || gradeData.units[0] || null;
  }

  function isUnitPlayableForMode(unit, mode) {
    if (!unit) return false;
    if (mode === "speed-match") return Array.isArray(unit.vocab) && unit.vocab.length >= 2;
    if (mode === "grammar-ninja") return Array.isArray(unit.grammar) && unit.grammar.length >= 1;
    if (mode === "sentence-builder") return Array.isArray(unit.sentences) && unit.sentences.length >= 1;
    return false;
  }

  /* --------------------------------------------------------------------------
   * 5B. RENDER MÀN HÌNH 1: SẢNH CHỜ (LOBBY)
   * -------------------------------------------------------------------------- */
  function renderMatchTypeUI() {
    const isTeam = state.matchType === "team";
    if (dom.btnMatchSolo) {
      dom.btnMatchSolo.className = `btn-game py-3 px-3 rounded-2xl border-2 border-b-4 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 ${
        !isTeam
          ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50"
      }`;
    }
    if (dom.btnMatchTeam) {
      dom.btnMatchTeam.className = `btn-game py-3 px-3 rounded-2xl border-2 border-b-4 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 ${
        isTeam
          ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50"
      }`;
    }
    if (dom.soloNameWrap) dom.soloNameWrap.classList.toggle("hidden", isTeam);
    if (dom.teamNamesWrap) dom.teamNamesWrap.classList.toggle("hidden", !isTeam);
    if (dom.lobbyTeamBanner) dom.lobbyTeamBanner.classList.toggle("hidden", !isTeam);
    if (isTeam && dom.lobbyTeamBannerText) {
      const teamA = (dom.inputTeamA?.value || "").trim() || "Đội A";
      const teamB = (dom.inputTeamB?.value || "").trim() || "Đội B";
      dom.lobbyTeamBannerText.textContent = `Đang bật Đấu Đội: ${teamA} vs ${teamB}`;
    }
  }

  function renderPaceUI() {
    const isTimed = state.pace === "timed";
    dom.btnPaceTimed.className = `btn-game p-2.5 sm:p-3 rounded-2xl border-2 border-b-4 text-left flex items-center gap-2.5 ${
      isTimed
        ? "bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200"
        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50"
    }`;
    dom.btnPacePractice.className = `btn-game p-2.5 sm:p-3 rounded-2xl border-2 border-b-4 text-left flex items-center gap-2.5 ${
      !isTimed
        ? "bg-sky-50 border-sky-500 text-sky-950 ring-2 ring-sky-200"
        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50"
    }`;
  }

  function renderGradeSelector() {
    const grades = Object.keys(window.APP_DATA.grades);
    dom.gradeSelector.innerHTML = grades
      .map((g) => {
        const active = g === state.selectedGrade;
        const hasContent = window.APP_DATA.grades[g].units.some(
          (u) => (Array.isArray(u.vocab) && u.vocab.length > 0) || (Array.isArray(u.grammar) && u.grammar.length > 0)
        );
        return `
          <button type="button" data-grade="${g}"
            class="grade-btn btn-game relative py-3 px-2 rounded-2xl border-2 border-b-4 font-black text-center transition ${
              active
                ? "bg-indigo-600 text-white border-indigo-700 shadow-md"
                : "bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200"
            }">
            <div class="text-xs font-bold ${active ? "text-indigo-200" : "text-slate-400"}">Khối</div>
            <div class="text-xl sm:text-2xl leading-tight">${g}</div>
            ${
              hasContent
                ? `<span class="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" title="Đã có dữ liệu bài học"></span>`
                : ""
            }
          </button>
        `;
      })
      .join("");

    dom.gradeSelector.querySelectorAll(".grade-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.playClick();
        state.selectedGrade = btn.dataset.grade;
        const units = window.APP_DATA.grades[state.selectedGrade].units;
        const firstReady = units.find(
          (u) => (Array.isArray(u.vocab) && u.vocab.length > 0) || (Array.isArray(u.grammar) && u.grammar.length > 0)
        );
        state.selectedUnitId = (firstReady || units[0])?.id || "";
        renderGradeSelector();
        renderUnitSelector();
        updateStartButtonState();
      });
    });
  }

  function renderUnitSelector() {
    const gradeData = window.APP_DATA.grades[state.selectedGrade];
    dom.selectUnit.innerHTML = gradeData.units
      .map((u) => {
        const vocabLen = Array.isArray(u.vocab) ? u.vocab.length : 0;
        const gramLen = Array.isArray(u.grammar) ? u.grammar.length : 0;
        const ready = vocabLen > 0 || gramLen > 0;
        const suffix = ready ? (u.isCustom ? " ★" : "") : " (Đang cập nhật)";
        return `<option value="${escapeHtml(u.id)}" ${u.id === state.selectedUnitId ? "selected" : ""}>${escapeHtml(u.title + suffix)}</option>`;
      })
      .join("");

    renderUnitInfo();
  }

  function renderUnitInfo() {
    const unit = getSelectedUnit();
    if (!unit) return;

    const vLen = Array.isArray(unit.vocab) ? unit.vocab.length : 0;
    const gLen = Array.isArray(unit.grammar) ? unit.grammar.length : 0;
    const sLen = Array.isArray(unit.sentences) ? unit.sentences.length : 0;
    const playable = isUnitPlayableForMode(unit, state.selectedMode);

    dom.btnOpenFlashcards.disabled = vLen === 0;
    if (dom.btnOpenGrammarGuide) {
      dom.btnOpenGrammarGuide.classList.remove("hidden");
      dom.btnOpenGrammarGuide.disabled = gLen === 0;
    }

    if (playable) {
      dom.unitInfoBox.className =
        "mt-2.5 p-3 rounded-2xl bg-indigo-50/90 border border-indigo-100 text-xs sm:text-sm text-indigo-900 space-y-1.5";
      dom.unitInfoBox.innerHTML = `
        <div class="font-extrabold text-indigo-700">${escapeHtml(unit.topic)}</div>
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="px-2.5 py-1 rounded-lg bg-white text-emerald-700 border border-emerald-200">${vLen} Từ vựng</span>
          <span class="px-2.5 py-1 rounded-lg bg-white text-indigo-700 border border-indigo-200">${gLen} Ngữ pháp</span>
          <span class="px-2.5 py-1 rounded-lg bg-white text-amber-700 border border-amber-200">${sLen} Câu ghép</span>
        </div>
      `;
    } else {
      dom.unitInfoBox.className =
        "mt-3 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900";
      dom.unitInfoBox.innerHTML = `
        <div class="font-extrabold">Unit này chưa có dữ liệu cho chế độ ${escapeHtml(MODE_META[state.selectedMode].name)}.</div>
        <div class="text-xs font-semibold text-amber-800 mt-1">
          Hãy chọn chế độ khác có dữ liệu hoặc chọn bài học đã hoàn thiện.
        </div>
      `;
    }
  }

  function renderModeCards() {
    const styleMap = {
      "speed-match": "bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-200",
      "grammar-ninja": "bg-indigo-50/90 border-indigo-500 ring-2 ring-indigo-200",
      "sentence-builder": "bg-amber-50/90 border-amber-500 ring-2 ring-amber-200"
    };

    dom.modeCards.forEach((card) => {
      const mode = card.dataset.mode;
      const active = mode === state.selectedMode;
      const extraFlex = mode === "grammar-ninja" ? "flex-1 " : "";
      card.className = `mode-card btn-game ${extraFlex}text-left p-4 rounded-2xl border-2 border-b-4 transition flex flex-col justify-between gap-2.5 ${
        active
          ? styleMap[mode]
          : "bg-slate-50/80 hover:bg-white border-slate-200"
      }`;
    });
  }

  function updateStartButtonState() {
    const unit = getSelectedUnit();
    const playable = isUnitPlayableForMode(unit, state.selectedMode);
    dom.btnStartGame.disabled = !playable;
  }

  /* --------------------------------------------------------------------------
   * 6. GAME ENGINE (TIMED/PRACTICE, TEAM STEAL, DRAWER, 50/50, MISTAKE LOOP)
   * -------------------------------------------------------------------------- */
  function stopActiveTimer() {
    if (state.game && state.game.timerId) {
      clearInterval(state.game.timerId);
      state.game.timerId = null;
    }
  }

  function scheduleGameTimeout(fn, delayMs) {
    const g = state.game;
    if (!g) return null;
    const tid = setTimeout(() => {
      if (!state.game || state.game !== g || g.finished) return;
      g.pendingTimeouts = g.pendingTimeouts.filter((id) => id !== tid);
      fn();
    }, delayMs);
    g.pendingTimeouts.push(tid);
    return tid;
  }

  function abortCurrentGame() {
    if (state.game) {
      state.game.finished = true;
      state.game.paused = true;
      stopActiveTimer();
      if (Array.isArray(state.game.pendingTimeouts)) {
        state.game.pendingTimeouts.forEach((id) => clearTimeout(id));
        state.game.pendingTimeouts = [];
      }
      state.game.pendingContinue = null;
      state.game.currentFeedbackSpeakText = "";
    }
    speech.stop();
    hideFeedback();
  }

  function setGamePaused(paused) {
    const g = state.game;
    if (!g || g.finished) return;
    if (paused && !g.paused) {
      g.paused = true;
      g.lastTickAt = null;
    } else if (!paused && g.paused) {
      g.paused = false;
      g.lastTickAt = Date.now();
    }
    updateHUD();
  }

  function getActiveTeam() {
    const g = state.game;
    if (!g || !g.isTeamMode) return null;
    return g.teams[g.activeTeam] || g.teams[0];
  }

  function getActivePowerupCount() {
    const g = state.game;
    if (!g) return 0;
    return g.isTeamMode ? getActiveTeam().powerup5050 : g.powerup5050;
  }

  function consumePowerup5050() {
    const g = state.game;
    if (!g) return false;
    if (g.isTeamMode) {
      const team = getActiveTeam();
      if (team.powerup5050 <= 0) return false;
      team.powerup5050 -= 1;
    } else {
      if (g.powerup5050 <= 0) return false;
      g.powerup5050 -= 1;
    }
    updateHUD();
    updateTeamScoreboard();
    return true;
  }

  function startGame(practiceConfig = null) {
    const isMistakeLoop = Boolean(practiceConfig);
    const isTeamMode = !isMistakeLoop && state.matchType === "team";

    let playerLabel = state.playerName;
    if (!isMistakeLoop && !isTeamMode) {
      const name = dom.inputPlayerName.value.trim();
      if (!name) {
        dom.nameError.classList.remove("hidden");
        dom.inputPlayerName.focus();
        dom.inputPlayerName.classList.add("animate-shake", "border-rose-400");
        setTimeout(() => dom.inputPlayerName.classList.remove("animate-shake"), 400);
        sound.playWrong();
        return;
      }
      dom.nameError.classList.add("hidden");
      dom.inputPlayerName.classList.remove("border-rose-400");
      state.playerName = name;
      safeStorageSet(STORAGE_KEYS.PLAYER_NAME, name);
      playerLabel = name;
    } else if (isTeamMode) {
      state.teamAName = (dom.inputTeamA.value || "").trim() || "Đội A";
      state.teamBName = (dom.inputTeamB.value || "").trim() || "Đội B";
      playerLabel = `${state.teamAName} vs ${state.teamBName}`;
    }

    const grade = isMistakeLoop ? practiceConfig.grade : state.selectedGrade;
    const mode = isMistakeLoop ? practiceConfig.mode : state.selectedMode;
    const unit = isMistakeLoop ? practiceConfig.unit : getSelectedUnit();
    const pace = isMistakeLoop ? "practice" : state.pace;

    if (!isUnitPlayableForMode(unit, mode)) return;

    abortCurrentGame();
    sound.playClick();

    const totalTarget =
      mode === "speed-match"
        ? unit.vocab.length
        : mode === "grammar-ninja"
        ? unit.grammar.length
        : unit.sentences.length;

    state.game = {
      isMistakeLoop,
      isPractice: isMistakeLoop,
      isTeamMode,
      pace, // "timed" | "practice"
      mode,
      grade,
      unit,
      elapsedMs: 0,
      elapsedSec: 0,
      lastTickAt: Date.now(),
      paused: false,
      timerId: null,
      pendingTimeouts: [],
      pendingContinue: null,
      currentFeedbackSpeakText: "",
      score: 0,
      streak: 0,
      maxStreak: 0,
      powerup5050: 0,
      teams: isTeamMode
        ? [
            { name: state.teamAName, score: 0, streak: 0, maxStreak: 0, correct: 0, wrong: 0, powerup5050: 0 },
            { name: state.teamBName, score: 0, streak: 0, maxStreak: 0, correct: 0, wrong: 0, powerup5050: 0 }
          ]
        : [],
      activeTeam: 0,
      baseTurnTeam: 0,
      correctCount: 0,
      wrongCount: 0,
      completedCount: 0,
      totalTarget,
      wrongItems: [],
      rawWrongEntities: {
        vocab: new Map(),
        grammar: new Map(),
        sentences: new Map()
      },
      modeData: null,
      locked: false,
      finished: false
    };

    const tagParts = [];
    if (isMistakeLoop) tagParts.push("Luyện lại lỗi sai 100%");
    else if (pace === "practice") tagParts.push("Luyện tập");
    if (isTeamMode) tagParts.push("Đấu Đội");

    dom.hudModeTitle.textContent = `${MODE_META[mode].name} — ${MODE_META[mode].shortName}${
      tagParts.length ? ` [${tagParts.join(" • ")}]` : ""
    }`;
    dom.hudUnitSubtitle.textContent = `${playerLabel} • Khối ${grade} • ${unit.title}`;

    dom.arenaTeamBar.classList.toggle("hidden", !isTeamMode);
    hideFeedback();
    switchScreen("arena");

    if (mode === "speed-match") {
      initSpeedMatch();
    } else if (mode === "grammar-ninja") {
      initGrammarNinja();
    } else if (mode === "sentence-builder") {
      initSentenceBuilder();
    }

    updateHUD();
    updateTeamScoreboard();
    startTimer();
  }

  function startTimer() {
    stopActiveTimer();
    const g = state.game;
    if (!g || g.pace === "practice" || g.isMistakeLoop) return;
    g.lastTickAt = Date.now();

    g.timerId = setInterval(() => {
      if (!state.game || state.game !== g || g.finished) return;
      if (g.paused) {
        g.lastTickAt = Date.now();
        return;
      }

      const now = Date.now();
      const delta = g.lastTickAt ? now - g.lastTickAt : 250;
      g.lastTickAt = now;
      g.elapsedMs += delta;

      const newSec = Math.floor(g.elapsedMs / 1000);
      if (newSec !== g.elapsedSec) {
        g.elapsedSec = newSec;
        updateHUD();
      }
    }, 250);
  }

  function getMultiplier(streak) {
    if (streak >= 5) return 3;
    if (streak >= 3) return 2;
    return 1;
  }

  function registerCorrect() {
    const g = state.game;
    const basePoints = !g.isMistakeLoop && g.pace === "practice" ? PRACTICE_BASE_POINTS : TIMED_BASE_POINTS;
    let currentStreak = 0;

    if (g.isTeamMode) {
      const team = getActiveTeam();
      team.streak += 1;
      if (team.streak > team.maxStreak) team.maxStreak = team.streak;
      if (team.streak > g.maxStreak) g.maxStreak = team.streak;
      currentStreak = team.streak;

      const mult = getMultiplier(currentStreak);
      const gained = basePoints * mult;
      team.score += gained;
      team.correct += 1;
      g.score += gained;
      g.correctCount += 1;
      g.completedCount += 1;

      if (currentStreak > 0 && currentStreak % 5 === 0) {
        team.powerup5050 += 1;
        showGlobalToast(`⚡ ${team.name} đạt Combo x${currentStreak}! Nhận Thẻ chiến thuật 50/50!`);
      }

      sound.playCorrect(currentStreak);
      showScorePopup(`+${gained}${mult > 1 ? ` (x${mult}!)` : ""}`);
    } else {
      g.streak += 1;
      if (g.streak > g.maxStreak) g.maxStreak = g.streak;
      currentStreak = g.streak;

      const mult = getMultiplier(currentStreak);
      const gained = basePoints * mult;
      g.score += gained;
      g.correctCount += 1;
      g.completedCount += 1;

      if (currentStreak > 0 && currentStreak % 5 === 0) {
        g.powerup5050 += 1;
        showGlobalToast(`⚡ Combo x${currentStreak}! Tự động nhận quyền trợ giúp 50/50 cho câu tiếp theo!`);
      }

      sound.playCorrect(currentStreak);
      showScorePopup(`+${gained}${mult > 1 ? ` (x${mult}!)` : ""}`);
    }

    updateHUD();
    updateTeamScoreboard();
  }

  function applyHintPenalty(points = HINT_WORD_COST) {
    const g = state.game;
    if (!g) return;
    if (g.isTeamMode) {
      const team = getActiveTeam();
      team.score = Math.max(0, team.score - points);
      g.score = g.teams[0].score + g.teams[1].score;
    } else {
      g.score = Math.max(0, g.score - points);
    }
    showScorePopup(`-${points}đ`, true);
    updateHUD();
    updateTeamScoreboard();
  }

  function recordAttemptToAnalytics(itemKey, prompt, correctAnswer, explanation, isCorrect) {
    const g = state.game;
    if (!g || g.isMistakeLoop) return;
    if (window.VGAAnalytics && typeof window.VGAAnalytics.recordAttempt === "function") {
      window.VGAAnalytics.recordAttempt({
        grade: g.grade,
        unitId: g.unit.id,
        unitTitle: g.unit.title,
        mode: g.mode,
        key: itemKey,
        prompt,
        correctAnswer,
        explanation,
        isCorrect
      });
    }
  }

  function registerWrong(wrongRecord, sourceBucket = null, sourceObj = null, { countAsCompleted = true } = {}) {
    const g = state.game;
    if (g.isTeamMode) {
      const team = getActiveTeam();
      team.streak = 0;
      team.wrong += 1;
    } else {
      g.streak = 0;
    }

    g.wrongCount += 1;
    if (countAsCompleted) {
      // completedCount được tăng ở caller khi cần
    }

    const exists = g.wrongItems.some((item) => item.key === wrongRecord.key);
    if (!exists) {
      g.wrongItems.push(wrongRecord);
    }

    if (sourceBucket && sourceObj && g.rawWrongEntities[sourceBucket]) {
      g.rawWrongEntities[sourceBucket].set(sourceObj.id, sourceObj);
    }

    sound.playWrong();
    updateHUD();
    updateTeamScoreboard();
  }

  function showScorePopup(text, isPenalty = false) {
    const el = document.createElement("div");
    el.className = `score-float absolute left-1/2 whitespace-nowrap font-black text-sm sm:text-base drop-shadow-sm ${
      isPenalty ? "text-rose-600" : "text-emerald-600"
    }`;
    el.textContent = text;
    dom.scorePopupAnchor.appendChild(el);
    setTimeout(() => el.remove(), 780);
  }

  function updateTeamScoreboard() {
    const g = state.game;
    if (!g || !g.isTeamMode) return;
    const isStealing = Boolean(g.modeData && g.modeData.stealActive);

    const renderCard = (idx, colorScheme) => {
      const team = g.teams[idx];
      const active = g.activeTeam === idx;
      const borderCls = active
        ? isStealing
          ? "border-amber-500 ring-4 ring-amber-200 bg-amber-50/70"
          : colorScheme === "sky"
          ? "border-sky-500 ring-4 ring-sky-200 bg-sky-50/70"
          : "border-rose-500 ring-4 ring-rose-200 bg-rose-50/70"
        : "border-slate-200 opacity-75";

      const badge = active
        ? isStealing
          ? `<span class="px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 font-black text-[10px] sm:text-xs animate-pulse">⚡ CƯỚP ĐIỂM!</span>`
          : `<span class="px-2 py-0.5 rounded-full ${
              colorScheme === "sky" ? "bg-sky-600 text-white" : "bg-rose-600 text-white"
            } font-black text-[10px] sm:text-xs">ĐANG LƯỢT</span>`
        : `<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 font-bold text-[10px] sm:text-xs">Đang chờ</span>`;

      return `
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-black text-xs sm:text-base text-slate-900 truncate">${escapeHtml(team.name)}</span>
              ${badge}
            </div>
            <div class="text-[11px] font-bold text-slate-500 mt-0.5 flex items-center gap-2">
              <span>Chuỗi: ${team.streak}</span>
              ${team.powerup5050 > 0 ? `<span class="text-amber-600 font-black">⚡ 50/50 x${team.powerup5050}</span>` : ""}
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-lg sm:text-2xl font-black ${colorScheme === "sky" ? "text-sky-700" : "text-rose-600"}">
              ${team.score.toLocaleString("vi-VN")}
            </div>
            <div class="text-[10px] font-extrabold text-slate-400 uppercase">điểm</div>
          </div>
        </div>
      `;
    };

    dom.teamACard.className = `col-span-5 card-base bg-white rounded-2xl p-2.5 sm:p-4 border-2 transition-all ${
      g.activeTeam === 0
        ? isStealing
          ? "border-amber-500 ring-4 ring-amber-200"
          : "border-sky-500 ring-4 ring-sky-200"
        : "border-slate-200 opacity-75"
    }`;
    dom.teamBCard.className = `col-span-5 card-base bg-white rounded-2xl p-2.5 sm:p-4 border-2 transition-all ${
      g.activeTeam === 1
        ? isStealing
          ? "border-amber-500 ring-4 ring-amber-200"
          : "border-rose-500 ring-4 ring-rose-200"
        : "border-slate-200 opacity-75"
    }`;

    dom.teamACard.innerHTML = renderCard(0, "sky");
    dom.teamBCard.innerHTML = renderCard(1, "rose");
  }

  function updateHUD() {
    const g = state.game;
    if (!g) return;

    const displayScore = g.isTeamMode ? getActiveTeam().score : g.score;
    const displayStreak = g.isTeamMode ? getActiveTeam().streak : g.streak;
    dom.hudScore.textContent = displayScore.toLocaleString("vi-VN");

    const pwr = getActivePowerupCount();
    dom.hudPowerupBadge.classList.toggle("hidden", pwr <= 0);
    if (pwr > 0) {
      dom.hudPowerupText.textContent = `50/50 x${pwr}`;
    }

    const mult = getMultiplier(displayStreak);
    if (mult === 3) {
      dom.hudStreakBox.className =
        "inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white border-2 border-rose-600 font-black text-xs sm:text-base shadow-md animate-pop";
      dom.hudStreakText.textContent = `Streak x3 (${displayStreak})`;
    } else if (mult === 2) {
      dom.hudStreakBox.className =
        "inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white border-2 border-amber-500 font-black text-xs sm:text-base shadow-sm animate-pop";
      dom.hudStreakText.textContent = `Streak x2 (${displayStreak})`;
    } else {
      dom.hudStreakBox.className =
        "inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-slate-100 text-slate-600 border-2 border-slate-200 font-black text-xs sm:text-base transition-all";
      dom.hudStreakText.textContent = displayStreak > 0 ? `Chuỗi ${displayStreak}` : "x1";
    }

    if (g.pace === "practice" || g.isMistakeLoop) {
      dom.hudTimerText.textContent = g.isMistakeLoop ? "∞ Ôn 100%" : "∞ Luyện tập";
      dom.hudTimeBar.style.width = "100%";
      dom.hudTimeBar.className = "h-full bg-sky-500 rounded-full transition-all duration-200";
      dom.hudTimerBox.className =
        "inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-sky-50 text-sky-700 border-2 border-sky-200 font-black text-xs sm:text-base justify-center";
      dom.hudTimerPausedTag.classList.add("hidden");
    } else {
      dom.hudTimerText.textContent = formatStopwatch(g.elapsedSec);
      dom.hudTimeBar.style.width = "100%";
      dom.hudTimerPausedTag.classList.toggle("hidden", !g.paused);
      dom.hudTimerBox.className =
        "inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-emerald-50 text-emerald-700 border-2 border-emerald-200 font-black text-xs sm:text-lg min-w-[66px] sm:min-w-[84px] justify-center transition-colors";
      dom.hudTimeBar.className = "h-full bg-emerald-500 rounded-full transition-all duration-200";
    }

    const pctProg = g.totalTarget > 0 ? Math.min(100, (g.completedCount / g.totalTarget) * 100) : 0;
    dom.hudProgressText.textContent = `${g.completedCount} / ${g.totalTarget}`;
    dom.hudProgressBar.style.width = `${pctProg}%`;
  }

  /* --- Ngăn kéo Phản hồi kiểu Duolingo (Bottom Slide-Up Drawer) --- */
  function showFeedbackDrawer({
    status = "wrong", // "correct" | "wrong"
    title,
    correctAnswer,
    explanation,
    speakText,
    extraExample,
    maskBoard = false,
    continueLabel = "Tiếp tục (Enter)",
    onContinue
  }) {
    const g = state.game;
    if (!g) return;
    setGamePaused(true);
    g.locked = true;
    g.currentFeedbackSpeakText = speakText || "";

    if (maskBoard) {
      const board = document.getElementById("sm-board-grid");
      const maskBanner = document.getElementById("sm-mask-notice");
      if (board) board.classList.add("arena-board-masked");
      if (maskBanner) maskBanner.classList.remove("hidden");
    }

    const isCorrect = status === "correct";
    dom.feedbackDrawer.classList.remove("drawer-correct", "drawer-wrong", "drawer-open");
    dom.feedbackDrawer.classList.add(isCorrect ? "drawer-correct" : "drawer-wrong");
    dom.screenArena.classList.add("arena-with-drawer");

    const btnClass = isCorrect
      ? "bg-emerald-600 hover:bg-emerald-500 border-emerald-700 text-white"
      : "bg-rose-600 hover:bg-rose-500 border-rose-700 text-white";

    dom.feedbackDrawerContent.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5">
        <div class="space-y-1.5 flex-1 min-w-0">
          <div class="flex items-center gap-2 font-black text-base sm:text-xl ${
            isCorrect ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"
          }">
            <i data-lucide="${isCorrect ? "check-circle-2" : "alert-circle"}" class="w-6 h-6 shrink-0"></i>
            <span>${escapeHtml(title)}</span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            ${
              correctAnswer
                ? `<span class="drawer-answer-pill px-3 py-1 rounded-xl bg-white/90 text-slate-900 border border-black/10 font-black text-xs sm:text-sm shadow-sm">
                    Đáp án: ${escapeHtml(correctAnswer)}
                  </span>`
                : ""
            }
            ${
              speakText
                ? `<button type="button" id="btn-feedback-speak" aria-label="Nghe phát âm chuẩn"
                    class="btn-game inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 border-2 border-sky-300 border-b-4 font-extrabold text-xs sm:text-sm">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                    <span>Nghe phát âm (Space)</span>
                  </button>`
                : ""
            }
          </div>

          ${
            explanation
              ? `<p class="drawer-subtext font-bold text-xs sm:text-sm leading-relaxed text-slate-700">
                  ${escapeHtml(explanation)}
                </p>`
              : ""
          }
          ${
            extraExample
              ? `<p class="drawer-subtext drawer-example-box text-xs font-semibold italic opacity-90 bg-white/60 px-3 py-1.5 rounded-xl border border-black/5 text-slate-700">
                  ${escapeHtml(extraExample)}
                </p>`
              : ""
          }
        </div>

        <button type="button" id="btn-feedback-continue"
          class="btn-game shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl border-2 border-b-4 font-black text-sm sm:text-base shadow-md ${btnClass}">
          <span>${escapeHtml(continueLabel)}</span>
          <i data-lucide="arrow-right" class="w-5 h-5"></i>
        </button>
      </div>
    `;
    renderIcons(dom.feedbackDrawerContent);

    requestAnimationFrame(() => {
      dom.feedbackDrawer.classList.add("drawer-open");
    });

    const speakBtn = document.getElementById("btn-feedback-speak");
    if (speakBtn && speakText) {
      speakBtn.addEventListener("click", () => speech.speak(speakText, { userInitiated: true }));
    }

    const continueBtn = document.getElementById("btn-feedback-continue");
    const proceed = () => {
      if (!state.game || state.game !== g || g.finished) return;
      sound.playClick();
      hideFeedback();
      g.locked = false;
      setGamePaused(false);
      if (typeof onContinue === "function") onContinue();
    };

    continueBtn.addEventListener("click", proceed);
    g.pendingContinue = proceed;
  }

  function hideFeedback() {
    const board = document.getElementById("sm-board-grid");
    const maskBanner = document.getElementById("sm-mask-notice");
    if (board) board.classList.remove("arena-board-masked");
    if (maskBanner) maskBanner.classList.add("hidden");

    dom.feedbackDrawer.classList.remove("drawer-open", "drawer-correct", "drawer-wrong");
    dom.feedbackDrawerContent.innerHTML = "";
    dom.screenArena.classList.remove("arena-with-drawer");
    if (state.game) {
      state.game.pendingContinue = null;
      state.game.currentFeedbackSpeakText = "";
    }
  }

  /* --------------------------------------------------------------------------
   * 6A. CHẾ ĐỘ 1: SPEED MATCH (NỐI TỪ SIÊU TỐC)
   * -------------------------------------------------------------------------- */
  function initSpeedMatch(vocabOverride = null) {
    const sourceList = Array.isArray(vocabOverride) ? vocabOverride : state.game.unit.vocab;
    const shuffled = shuffleArray(sourceList);
    const batches = createBalancedBatches(shuffled, 5);

    state.game.modeData = {
      batches,
      batchIndex: 0,
      leftItems: [],
      rightItems: [],
      matchedIds: new Set(),
      roundMistakes: new Map(),
      selectedLeftId: null,
      selectedRightId: null
    };

    loadSpeedMatchBatch(0);
  }

  function loadSpeedMatchBatch(index) {
    const md = state.game.modeData;
    md.batchIndex = index;
    const current = md.batches[index];
    md.leftItems = shuffleArray(current);
    md.rightItems = shuffleArray(current);
    md.matchedIds = new Set();
    md.selectedLeftId = null;
    md.selectedRightId = null;
    renderSpeedMatch();
  }

  function renderSpeedMatch() {
    const g = state.game;
    const md = g.modeData;
    const totalBatches = md.batches.length;
    const hideCardSpeaker = g.pace === "timed";

    dom.arenaStage.innerHTML = `
      <div class="space-y-2.5 sm:space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-extrabold text-xs sm:text-sm">
            <i data-lucide="zap" class="w-4 h-4 text-emerald-600 shrink-0"></i>
            <span>Đợt ${md.batchIndex + 1} / ${totalBatches}: Chạm 1 từ Anh &amp; 1 nghĩa Việt</span>
          </div>
          <div class="hidden sm:block text-xs font-bold text-slate-500">
            ${hideCardSpeaker ? "Loa tự động đọc tiếng Anh khi nối đúng cặp từ" : "Chế độ Luyện tập: Bấm loa để nghe phát âm"}
          </div>
        </div>

        <div id="sm-mask-notice" class="hidden p-3 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-900 font-extrabold text-xs sm:text-sm text-center">
          Bảng từ tạm ẩn trong lúc xem giải thích bên dưới — bấm <strong>Tiếp tục (Enter)</strong> để thi tiếp!
        </div>

        <div id="sm-board-grid" class="grid grid-cols-2 gap-2 sm:gap-5">
          <!-- Cột Trái: Từ tiếng Anh + Phiên âm -->
          <div class="space-y-2 sm:space-y-3">
            <div class="text-[11px] sm:text-xs font-black uppercase tracking-wider text-indigo-500 px-1">Tiếng Anh</div>
            ${md.leftItems
              .map((item) => {
                const matched = md.matchedIds.has(item.id);
                const selected = md.selectedLeftId === item.id;
                return `
                  <div data-side="left" data-id="${escapeHtml(item.id)}" role="button" tabindex="${matched ? -1 : 0}"
                    aria-disabled="${matched ? "true" : "false"}"
                    class="sm-card btn-game w-full p-2.5 sm:p-4 rounded-2xl border-2 border-b-4 min-h-[58px] sm:min-h-[76px] flex items-center justify-between gap-1.5 sm:gap-2 select-none transition ${
                      matched
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600 opacity-30 pointer-events-none cursor-default"
                        : selected
                        ? "bg-indigo-600 text-white border-indigo-700 shadow-md scale-[1.01] cursor-pointer"
                        : "bg-white hover:bg-indigo-50/70 text-slate-800 border-slate-200 cursor-pointer"
                    }">
                    <div class="min-w-0 flex-1">
                      <div class="sm-word-text font-black text-xs sm:text-lg leading-tight break-words">${escapeHtml(item.word)}</div>
                      ${
                        item.phonetic
                          ? `<div class="text-[10px] sm:text-xs font-bold ${selected ? "text-indigo-200" : "text-slate-400"} leading-tight break-words mt-0.5">
                              ${escapeHtml(item.phonetic)}
                            </div>`
                          : ""
                      }
                    </div>
                    ${
                      matched
                        ? `<span class="shrink-0 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center"><i data-lucide="check" class="w-4 h-4"></i></span>`
                        : !hideCardSpeaker
                        ? `<button type="button" data-speak="${escapeHtml(item.word)}"
                            aria-label="Nghe phát âm ${escapeHtml(item.word)}"
                            title="Nghe phát âm ${escapeHtml(item.word)}"
                            class="sm-speak-btn shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition ${
                              selected
                                ? "bg-white/20 hover:bg-white/30 text-white"
                                : "bg-sky-50 hover:bg-sky-100 text-sky-600 border border-sky-200"
                            }">
                            <i data-lucide="volume-2" class="w-4 h-4 sm:w-5 sm:h-5"></i>
                          </button>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
          </div>

          <!-- Cột Phải: Nghĩa tiếng Việt -->
          <div class="space-y-2 sm:space-y-3">
            <div class="text-[11px] sm:text-xs font-black uppercase tracking-wider text-emerald-600 px-1">Nghĩa tiếng Việt</div>
            ${md.rightItems
              .map((item) => {
                const matched = md.matchedIds.has(item.id);
                const selected = md.selectedRightId === item.id;
                return `
                  <div data-side="right" data-id="${escapeHtml(item.id)}" role="button" tabindex="${matched ? -1 : 0}"
                    aria-disabled="${matched ? "true" : "false"}"
                    class="sm-card btn-game w-full p-2.5 sm:p-4 rounded-2xl border-2 border-b-4 min-h-[58px] sm:min-h-[76px] flex items-center justify-between gap-2 select-none transition ${
                      matched
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600 opacity-30 pointer-events-none cursor-default"
                        : selected
                        ? "bg-emerald-600 text-white border-emerald-700 shadow-md scale-[1.01] cursor-pointer"
                        : "bg-white hover:bg-emerald-50/70 text-slate-800 border-slate-200 cursor-pointer"
                    }">
                    <div class="sm-meaning-text font-extrabold text-xs sm:text-base leading-snug break-words flex-1">
                      ${escapeHtml(item.meaning)}
                    </div>
                    ${
                      matched
                        ? `<span class="shrink-0 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center"><i data-lucide="check" class="w-4 h-4"></i></span>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
    renderIcons(dom.arenaStage);

    dom.arenaStage.querySelectorAll(".sm-speak-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        speech.speak(btn.dataset.speak, { userInitiated: true });
      });
    });

    dom.arenaStage.querySelectorAll(".sm-card").forEach((card) => {
      card.addEventListener("click", () => handleSpeedMatchSelect(card.dataset.side, card.dataset.id));
    });
  }

  function handleSpeedMatchSelect(side, id) {
    const g = state.game;
    if (!g || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.matchedIds.has(id)) return;

    sound.playClick();

    if (side === "left") {
      md.selectedLeftId = md.selectedLeftId === id ? null : id;
    } else {
      md.selectedRightId = md.selectedRightId === id ? null : id;
    }

    if (md.selectedLeftId && md.selectedRightId) {
      checkSpeedMatchPair();
    } else {
      renderSpeedMatch();
    }
  }

  function checkSpeedMatchPair() {
    const g = state.game;
    const md = g.modeData;
    const leftId = md.selectedLeftId;
    const rightId = md.selectedRightId;

    if (leftId === rightId) {
      const matchedItem = md.leftItems.find((i) => i.id === leftId);
      md.matchedIds.add(leftId);
      md.selectedLeftId = null;
      md.selectedRightId = null;

      if (matchedItem) {
        // Chỉ tự động đọc tiếng Anh 1 lần khi nối đúng
        speech.speak(matchedItem.word);
        recordAttemptToAnalytics(
          `vocab-${matchedItem.id}`,
          formatWordWithPhonetic(matchedItem.word, matchedItem.phonetic),
          matchedItem.meaning,
          matchedItem.example ? `Ví dụ: ${matchedItem.example}` : "",
          true
        );
      }

      registerCorrect();
      if (g.isTeamMode) {
        g.activeTeam = 1 - g.activeTeam;
        updateTeamScoreboard();
      }
      renderSpeedMatch();

      const currentBatch = md.batches[md.batchIndex];
      if (md.matchedIds.size === currentBatch.length) {
        g.locked = true;
        setGamePaused(true);
        scheduleGameTimeout(() => {
          g.locked = false;
          if (md.batchIndex + 1 < md.batches.length) {
            setGamePaused(false);
            loadSpeedMatchBatch(md.batchIndex + 1);
          } else if (g.isMistakeLoop && md.roundMistakes.size > 0) {
            // Ép luyện lại các từ vừa sai trong vòng ôn cho đến khi đúng 100%
            const retryList = Array.from(md.roundMistakes.values());
            if (retryList.length === 1) {
              const extra = g.unit.vocab.find((v) => v.id !== retryList[0].id);
              if (extra) retryList.push(extra);
            }
            showGlobalToast("Vẫn còn từ nối nhầm — cùng ôn tiếp đến khi đúng 100% nhé!");
            setGamePaused(false);
            initSpeedMatch(retryList);
          } else {
            finishGame(true);
          }
        }, 420);
      }
    } else {
      const engWord = md.leftItems.find((i) => i.id === leftId);
      const chosenVie = md.rightItems.find((i) => i.id === rightId);

      renderSpeedMatch();
      const leftCard = dom.arenaStage.querySelector(`.sm-card[data-side="left"][data-id="${leftId}"]`);
      const rightCard = dom.arenaStage.querySelector(`.sm-card[data-side="right"][data-id="${rightId}"]`);
      [leftCard, rightCard].forEach((el) => {
        if (el) {
          el.classList.add("animate-shake", "!bg-rose-100", "!border-rose-400", "!text-rose-800");
        }
      });

      const wordLabel = formatWordWithPhonetic(engWord.word, engWord.phonetic);
      const expText = engWord.example ? `Ví dụ: ${engWord.example}` : `Nghĩa đúng: ${engWord.meaning}`;

      recordAttemptToAnalytics(`vocab-${engWord.id}`, wordLabel, engWord.meaning, expText, false);
      if (g.isMistakeLoop) {
        md.roundMistakes.set(engWord.id, engWord);
      }

      registerWrong(
        {
          key: `vocab-${engWord.id}`,
          prompt: wordLabel,
          yourAnswer: chosenVie ? chosenVie.meaning : "",
          correctAnswer: engWord.meaning,
          explanation: expText,
          speakText: engWord.word
        },
        "vocab",
        engWord
      );

      showFeedbackDrawer({
        status: "wrong",
        title: `Chưa chính xác! Ghi nhớ từ "${engWord.word}" nhé:`,
        correctAnswer: `${wordLabel} = ${engWord.meaning}`,
        explanation: `Bạn vừa nối nhầm với "${chosenVie?.meaning || ""}". Bấm Space để nghe phát âm chuẩn!`,
        extraExample: engWord.example ? `Ví dụ: "${engWord.example}"` : "",
        speakText: engWord.word,
        maskBoard: true,
        onContinue: () => {
          md.selectedLeftId = null;
          md.selectedRightId = null;
          if (g.isTeamMode) {
            g.activeTeam = 1 - g.activeTeam;
            updateTeamScoreboard();
          }
          renderSpeedMatch();
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 6B. CHẾ ĐỘ 2: GRAMMAR NINJA (TRẮC NGHIỆM PHẢN XẠ + 50/50 + STEAL)
   * -------------------------------------------------------------------------- */
  function buildShuffledGrammarQuestion(q) {
    const taggedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.answer
    }));
    const shuffledOpts = shuffleArray(taggedOptions);
    return {
      ...q,
      shuffledOptions: shuffledOpts,
      correctIdx: shuffledOpts.findIndex((o) => o.isCorrect)
    };
  }

  function initGrammarNinja() {
    const questions = shuffleArray(state.game.unit.grammar).map(buildShuffledGrammarQuestion);
    state.game.modeData = {
      questions,
      currentIndex: 0,
      used5050OnCurrent: false,
      eliminatedIndices: new Set(),
      stealOfferPending: false,
      stealActive: false,
      stealWrongIdx: null
    };
    renderGrammarNinja();
  }

  function fillQuestionBlanks(question, answerText) {
    const blanks = String(question || "").match(/_{2,}/g) || [];
    const cleanReplacement = (val) => (String(val || "").trim() === "Ø" ? "" : String(val || ""));

    let filled;
    if (blanks.length >= 2 && String(answerText || "").includes("/")) {
      const parts = String(answerText).split("/").map((p) => cleanReplacement(p.trim()));
      let idx = 0;
      filled = String(question).replace(/_{2,}/g, () => {
        const rep = parts[idx] !== undefined ? parts[idx] : cleanReplacement(answerText);
        idx += 1;
        return rep;
      });
    } else {
      filled = String(question || "").replace(/_{2,}/g, cleanReplacement(answerText));
    }
    return filled.replace(/\s{2,}/g, " ").trim();
  }

  function resetGrammarQuestionTransient(md) {
    md.used5050OnCurrent = false;
    md.eliminatedIndices = new Set();
    md.stealOfferPending = false;
    md.stealActive = false;
    md.stealWrongIdx = null;
  }

  function activatePowerup5050() {
    const g = state.game;
    if (!g || g.mode !== "grammar-ninja" || g.locked || g.finished) return;
    const md = g.modeData;
    if (!md || md.used5050OnCurrent || md.stealOfferPending || md.stealActive) return;
    if (getActivePowerupCount() <= 0) return;

    const q = md.questions[md.currentIndex];
    if (!q) return;

    const wrongIndices = q.shuffledOptions
      .map((_, idx) => idx)
      .filter((idx) => idx !== q.correctIdx && idx !== md.stealWrongIdx);

    if (wrongIndices.length < 2) return;
    if (!consumePowerup5050()) return;

    const toHide = shuffleArray(wrongIndices).slice(0, 2);
    md.eliminatedIndices = new Set(toHide);
    md.used5050OnCurrent = true;
    sound.playClick();
    renderGrammarNinja();
  }

  function renderGrammarNinja() {
    const g = state.game;
    const md = g.modeData;
    const q = md.questions[md.currentIndex];
    if (!q) {
      finishGame(true);
      return;
    }

    const letters = ["A", "B", "C", "D"];
    const btnThemes = [
      "bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-950",
      "bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-950",
      "bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-950",
      "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-950"
    ];
    const badgeThemes = [
      "bg-sky-500 text-white",
      "bg-violet-500 text-white",
      "bg-amber-500 text-white",
      "bg-emerald-500 text-white"
    ];

    const highlightedQuestion = escapeHtml(q.question).replace(
      /_{2,}/g,
      `<span class="inline-block px-3 py-0.5 mx-1 rounded-xl bg-indigo-100 text-indigo-700 border-b-2 border-indigo-400 font-black">______</span>`
    );

    const avail5050 = getActivePowerupCount();
    const canShow5050 = avail5050 > 0 && !md.used5050OnCurrent && !md.stealOfferPending && !md.stealActive;
    const stealingTeam = g.isTeamMode ? g.teams[1 - g.baseTurnTeam] : null;
    const origTeam = g.isTeamMode ? g.teams[g.baseTurnTeam] : null;
    const isTimedPenalty = g.pace === "timed" && !g.isMistakeLoop;

    dom.arenaStage.innerHTML = `
      <div class="space-y-4 sm:space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold text-xs sm:text-sm">
              <i data-lucide="brain" class="w-4 h-4"></i>
              <span>Câu hỏi ${md.currentIndex + 1} / ${md.questions.length}</span>
            </span>
            ${
              canShow5050
                ? `<button type="button" id="btn-gn-5050"
                    class="btn-game inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 border-2 border-amber-500 border-b-4 font-black text-xs sm:text-sm shadow-sm animate-pop">
                    <i data-lucide="split" class="w-4 h-4"></i>
                    <span>Dùng Thẻ 50/50 (Còn ${avail5050}) [H]</span>
                  </button>`
                : ""
            }
          </div>
          <span class="hidden md:inline-flex items-center gap-1 text-xs font-bold text-slate-400">
            Phím 1–4 chọn đáp án • Space nghe phát âm sau khi trả lời
          </span>
        </div>

        <!-- Câu hỏi đục lỗ + Nút phao cứu sinh Xem công thức ở góc phải -->
        <div class="p-4 sm:p-7 rounded-3xl bg-slate-50 border-2 border-slate-200/80 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div class="gn-question-text text-lg sm:text-2xl lg:text-3xl font-black text-slate-900 leading-snug flex-1">
            ${highlightedQuestion}
          </div>
          <button type="button" id="btn-gn-formula" ${md.stealOfferPending ? "disabled" : ""}
            title="${isTimedPenalty ? "Mở Bí kíp Ngữ pháp (+5 giây phạt thời gian)" : "Mở Bí kíp Ngữ pháp (Miễn phí)"}"
            class="btn-game shrink-0 self-end sm:self-start inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-900 border-2 border-violet-300 border-b-4 font-black text-xs shadow-sm disabled:opacity-40">
            <i data-lucide="book-open-check" class="w-4 h-4 text-violet-700 shrink-0"></i>
            <span>Xem công thức</span>
            <span class="px-1.5 py-0.5 rounded-md text-[10px] font-black ${
              isTimedPenalty ? "bg-amber-300 text-amber-950" : "bg-emerald-200 text-emerald-950"
            }">${isTimedPenalty ? "+5s" : "Miễn phí"}</span>
          </button>
        </div>

        ${
          md.stealOfferPending && g.isTeamMode
            ? `<div id="team-steal-banner" class="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 flex flex-wrap items-center justify-between gap-3 animate-pop">
                <div class="space-y-0.5">
                  <div class="font-black text-amber-950 text-sm sm:text-base flex items-center gap-1.5">
                    <i data-lucide="zap" class="w-5 h-5 text-amber-600"></i>
                    <span>${escapeHtml(origTeam.name)} trả lời chưa đúng! Cơ hội CƯỚP ĐIỂM cho ${escapeHtml(stealingTeam.name)}!</span>
                  </div>
                  <div class="text-xs font-bold text-amber-800">Đáp án đúng vẫn đang được giữ bí mật.</div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" id="btn-gn-steal"
                    class="btn-game inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 border-2 border-amber-500 border-b-4 font-black text-xs sm:text-sm">
                    <i data-lucide="swords" class="w-4 h-4"></i>
                    <span>⚡ ${escapeHtml(stealingTeam.name)} Cướp điểm!</span>
                  </button>
                  <button type="button" id="btn-gn-skip-steal"
                    class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-300 border-b-4 font-extrabold text-xs sm:text-sm">
                    <span>Bỏ qua &amp; Xem đáp án</span>
                  </button>
                </div>
              </div>`
            : ""
        }

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          ${q.shuffledOptions
            .map((opt, idx) => {
              const isEliminated = md.eliminatedIndices.has(idx);
              const isStealWrong = md.stealWrongIdx === idx;
              const disabled = isEliminated || isStealWrong || md.stealOfferPending;
              const cls = isStealWrong
                ? "bg-rose-500 text-white border-rose-600 opacity-75 cursor-not-allowed"
                : isEliminated
                ? "bg-slate-100 text-slate-400 border-slate-200 opacity-30 line-through cursor-not-allowed"
                : btnThemes[idx];
              const badgeCls = isStealWrong ? "bg-rose-700 text-white" : badgeThemes[idx];

              return `
                <button type="button" data-idx="${idx}" ${disabled ? "disabled" : ""}
                  class="gn-option btn-game w-full p-3.5 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3.5 transition ${cls}">
                  <span class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl ${badgeCls} font-black text-base sm:text-lg flex items-center justify-center shrink-0 shadow-sm">
                    ${letters[idx]}
                  </span>
                  <span class="gn-option-text font-extrabold text-base sm:text-xl flex-1">${escapeHtml(opt.text)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
    renderIcons(dom.arenaStage);

    const btn5050 = document.getElementById("btn-gn-5050");
    if (btn5050) btn5050.addEventListener("click", activatePowerup5050);

    const btnFormula = document.getElementById("btn-gn-formula");
    if (btnFormula) {
      btnFormula.addEventListener("click", () => {
        if (!state.game || state.game !== g || g.locked || g.finished || md.stealOfferPending) return;
        sound.playClick();
        const applyPenalty = g.pace === "timed" && !g.isMistakeLoop;
        if (applyPenalty) {
          g.elapsedMs += 5000;
          g.elapsedSec = Math.floor(g.elapsedMs / 1000);
          updateHUD();
          showScorePopup("+5 giây", true);
          showGlobalToast("Đã mở Bí kíp Ngữ pháp (+5 giây phạt thời gian)!");
        }
        setGamePaused(true);
        if (window.VGAGrammarGuide && typeof window.VGAGrammarGuide.open === "function") {
          window.VGAGrammarGuide.open({
            unit: g.unit,
            grade: g.grade,
            inGame: true,
            isTimedPenalty: applyPenalty,
            onClose: () => {
              if (state.game === g && !g.finished && !g.pendingContinue && !g.modeData?.stealOfferPending) {
                setGamePaused(false);
              }
            }
          });
        }
      });
    }

    const btnSteal = document.getElementById("btn-gn-steal");
    if (btnSteal) {
      btnSteal.addEventListener("click", () => {
        sound.playClick();
        md.stealOfferPending = false;
        md.stealActive = true;
        g.activeTeam = 1 - g.baseTurnTeam;
        g.locked = false;
        setGamePaused(false);
        updateTeamScoreboard();
        updateHUD();
        renderGrammarNinja();
      });
    }

    const btnSkipSteal = document.getElementById("btn-gn-skip-steal");
    if (btnSkipSteal) {
      btnSkipSteal.addEventListener("click", () => {
        sound.playClick();
        md.stealOfferPending = false;
        g.completedCount += 1;
        revealGrammarWrongAndShowDrawer(q, md.stealWrongIdx);
      });
    }

    dom.arenaStage.querySelectorAll(".gn-option").forEach((btn) => {
      btn.addEventListener("click", () => handleGrammarAnswer(Number(btn.dataset.idx)));
    });
  }

  function advanceGrammarToNext() {
    const g = state.game;
    const md = g.modeData;
    md.currentIndex += 1;
    resetGrammarQuestionTransient(md);
    if (g.isTeamMode) {
      g.baseTurnTeam = 1 - g.baseTurnTeam;
      g.activeTeam = g.baseTurnTeam;
      updateTeamScoreboard();
      updateHUD();
    }
    if (md.currentIndex < md.questions.length) {
      renderGrammarNinja();
    } else {
      finishGame(true);
    }
  }

  function revealGrammarWrongAndShowDrawer(q, wrongIdx, customTitle = null) {
    const g = state.game;
    const md = g.modeData;
    const correctText = q.shuffledOptions[q.correctIdx].text;
    const fullCorrectSentence = fillQuestionBlanks(q.question, correctText);

    const buttons = dom.arenaStage.querySelectorAll(".gn-option");
    if (buttons[wrongIdx]) {
      buttons[wrongIdx].className =
        "gn-option btn-game w-full p-3.5 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3.5 bg-rose-500 text-white border-rose-600 animate-shake";
    }
    if (buttons[q.correctIdx]) {
      buttons[q.correctIdx].className =
        "gn-option btn-game w-full p-3.5 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3.5 bg-emerald-500 text-white border-emerald-600";
    }

    const banner = document.getElementById("team-steal-banner");
    if (banner) banner.classList.add("hidden");

    showFeedbackDrawer({
      status: "wrong",
      title: customTitle || "Chưa đúng rồi! Xem giải thích ngữ pháp nhé:",
      correctAnswer: correctText,
      explanation: q.explanation,
      extraExample: `Câu hoàn chỉnh: "${fullCorrectSentence}"`,
      speakText: fullCorrectSentence,
      onContinue: () => {
        if (g.isMistakeLoop) {
          // Đẩy xuống cuối hàng đợi để ép làm lại đến khi đúng 100%
          md.questions.push(buildShuffledGrammarQuestion(q));
          g.totalTarget = md.questions.length;
          updateHUD();
        }
        advanceGrammarToNext();
      }
    });
  }

  function handleGrammarAnswer(chosenIdx) {
    const g = state.game;
    if (!g || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.stealOfferPending) return;
    if (md.eliminatedIndices.has(chosenIdx) || md.stealWrongIdx === chosenIdx) return;

    const q = md.questions[md.currentIndex];
    if (!q || chosenIdx < 0 || chosenIdx >= q.shuffledOptions.length) return;

    const buttons = dom.arenaStage.querySelectorAll(".gn-option");
    const chosenBtn = buttons[chosenIdx];
    const correctText = q.shuffledOptions[q.correctIdx].text;
    const chosenText = q.shuffledOptions[chosenIdx].text;
    const fullCorrectSentence = fillQuestionBlanks(q.question, correctText);

    if (chosenIdx === q.correctIdx) {
      g.locked = true;
      chosenBtn.className =
        "gn-option btn-game w-full p-3.5 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3.5 bg-emerald-500 text-white border-emerald-600 animate-pop";

      if (!md.stealActive) {
        recordAttemptToAnalytics(`grammar-${q.id}`, q.question, correctText, q.explanation, true);
      }

      registerCorrect();
      const winTitle = md.stealActive
        ? `⚡ ${getActiveTeam().name} CƯỚP ĐIỂM thành công!`
        : "Chính xác! Làm tốt lắm!";

      showFeedbackDrawer({
        status: "correct",
        title: winTitle,
        correctAnswer: correctText,
        explanation: q.explanation,
        extraExample: `Câu hoàn chỉnh: "${fullCorrectSentence}"`,
        speakText: fullCorrectSentence,
        onContinue: advanceGrammarToNext
      });
    } else {
      // Lần sai đầu tiên ở Chế độ Đấu Đội: giữ bí mật đáp án và bật nút cho Đội kia Cướp điểm!
      if (g.isTeamMode && !md.stealActive) {
        md.stealWrongIdx = chosenIdx;
        md.stealOfferPending = true;
        setGamePaused(true);

        recordAttemptToAnalytics(`grammar-${q.id}`, q.question, correctText, q.explanation, false);
        registerWrong(
          {
            key: `grammar-${q.id}`,
            prompt: q.question,
            yourAnswer: chosenText,
            correctAnswer: correctText,
            explanation: q.explanation,
            speakText: fullCorrectSentence
          },
          "grammar",
          q
        );

        renderGrammarNinja();
        return;
      }

      g.locked = true;
      if (!md.stealActive) {
        recordAttemptToAnalytics(`grammar-${q.id}`, q.question, correctText, q.explanation, false);
      }

      if (!g.isMistakeLoop) {
        g.completedCount += 1;
      }

      registerWrong(
        {
          key: `grammar-${q.id}`,
          prompt: q.question,
          yourAnswer: chosenText,
          correctAnswer: correctText,
          explanation: q.explanation,
          speakText: fullCorrectSentence
        },
        "grammar",
        q
      );

      revealGrammarWrongAndShowDrawer(
        q,
        chosenIdx,
        md.stealActive ? "Cả 2 đội đều chưa đúng! Xem đáp án chuẩn nhé:" : null
      );
    }
  }

  /* --------------------------------------------------------------------------
   * 6C. CHẾ ĐỘ 3: SENTENCE BUILDER (CỤM 2-3 TỪ + GỢI Ý -20 ĐIỂM + STEAL)
   * -------------------------------------------------------------------------- */
  function buildSentenceItem(s, salt = "") {
    const tokens = splitIntoMeaningfulChunks(s.sentence);
    const shuffled = shuffleBankTokens(tokens);
    return {
      ...s,
      targetTokens: tokens,
      bank: shuffled.map((text, idx) => ({ id: `${s.id}${salt}-w${idx}`, text }))
    };
  }

  function initSentenceBuilder() {
    const items = shuffleArray(state.game.unit.sentences).map((s) => buildSentenceItem(s));
    state.game.modeData = {
      items,
      currentIndex: 0,
      selectedChunkIds: [],
      hintedChunkIds: new Set(),
      stealOfferPending: false,
      stealActive: false,
      lastBuiltSentence: ""
    };
    renderSentenceBuilder();
  }

  function resetSentenceQuestionTransient(md) {
    md.selectedChunkIds = [];
    md.hintedChunkIds = new Set();
    md.stealOfferPending = false;
    md.stealActive = false;
    md.lastBuiltSentence = "";
  }

  function renderSentenceBuilder() {
    const g = state.game;
    const md = g.modeData;
    const item = md.items[md.currentIndex];
    if (!item) {
      finishGame(true);
      return;
    }

    const selectedChunks = md.selectedChunkIds
      .map((id) => item.bank.find((c) => c.id === id))
      .filter(Boolean);

    const allPlaced = selectedChunks.length === item.bank.length;
    const stealingTeam = g.isTeamMode ? g.teams[1 - g.baseTurnTeam] : null;
    const origTeam = g.isTeamMode ? g.teams[g.baseTurnTeam] : null;

    dom.arenaStage.innerHTML = `
      <div class="space-y-4 sm:space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-extrabold text-xs sm:text-sm">
            <i data-lucide="puzzle" class="w-4 h-4 text-amber-600"></i>
            <span>Câu ${md.currentIndex + 1} / ${md.items.length}: Sắp xếp các cụm từ (2–3 từ) theo đúng thứ tự</span>
          </span>
          <button type="button" id="btn-sb-hint-word" ${allPlaced || md.stealOfferPending ? "disabled" : ""}
            title="Điền đúng 1 cụm từ kế tiếp và trừ ${HINT_WORD_COST} điểm"
            class="btn-game inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-300 border-b-4 font-black text-xs sm:text-sm disabled:opacity-40">
            <i data-lucide="lightbulb" class="w-4 h-4 text-amber-600"></i>
            <span>Gợi ý 1 cụm (-${HINT_WORD_COST} điểm)</span>
          </button>
        </div>

        <div class="p-4 sm:p-5 rounded-2xl bg-indigo-50/80 border-2 border-indigo-100">
          <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-1">Gợi ý nghĩa</div>
          <div class="sb-meaning-text text-lg sm:text-2xl font-black text-slate-900">
            "${escapeHtml(item.meaning)}"
          </div>
        </div>

        ${
          md.stealOfferPending && g.isTeamMode
            ? `<div id="team-steal-banner" class="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 flex flex-wrap items-center justify-between gap-3 animate-pop">
                <div class="space-y-0.5">
                  <div class="font-black text-amber-950 text-sm sm:text-base flex items-center gap-1.5">
                    <i data-lucide="zap" class="w-5 h-5 text-amber-600"></i>
                    <span>${escapeHtml(origTeam.name)} ghép chưa đúng ("${escapeHtml(md.lastBuiltSentence)}")! Cơ hội CƯỚP ĐIỂM cho ${escapeHtml(stealingTeam.name)}!</span>
                  </div>
                  <div class="text-xs font-bold text-amber-800">Đáp án chuẩn vẫn đang được giữ bí mật.</div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" id="btn-sb-steal"
                    class="btn-game inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 border-2 border-amber-500 border-b-4 font-black text-xs sm:text-sm">
                    <i data-lucide="swords" class="w-4 h-4"></i>
                    <span>⚡ ${escapeHtml(stealingTeam.name)} Cướp điểm!</span>
                  </button>
                  <button type="button" id="btn-sb-skip-steal"
                    class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-300 border-b-4 font-extrabold text-xs sm:text-sm">
                    <span>Bỏ qua &amp; Xem đáp án</span>
                  </button>
                </div>
              </div>`
            : ""
        }

        <div class="space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Câu của bạn (chạm vào cụm để bỏ ra)</div>
          <div id="sb-answer-zone"
            class="min-h-[82px] p-3.5 sm:p-4 rounded-2xl bg-slate-50 border-2 border-dashed ${
              selectedChunks.length > 0 ? "border-indigo-300 bg-indigo-50/30" : "border-slate-300"
            } flex flex-wrap items-center gap-2 sm:gap-2.5">
            ${
              selectedChunks.length === 0
                ? `<span class="text-slate-400 font-bold text-sm sm:text-base">Chọn từng cụm từ bên dưới để ghép thành câu tiếng Anh hoàn chỉnh...</span>`
                : selectedChunks
                    .map((c) => {
                      const isHinted = md.hintedChunkIds.has(c.id);
                      return `
                        <button type="button" data-chunk-id="${escapeHtml(c.id)}" ${md.stealOfferPending ? "disabled" : ""}
                          class="sb-selected-chunk btn-game px-3 sm:px-3.5 py-2 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-lg animate-pop ${
                            isHinted
                              ? "bg-amber-500 hover:bg-amber-400 text-white border-amber-600"
                              : "bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-700"
                          }">
                          ${escapeHtml(c.text)}
                        </button>
                      `;
                    })
                    .join("")
            }
          </div>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Ngân hàng cụm từ (2–3 từ)</div>
          <div class="flex flex-wrap gap-2 sm:gap-2.5">
            ${item.bank
              .map((c) => {
                const used = md.selectedChunkIds.includes(c.id);
                return `
                  <button type="button" data-chunk-id="${escapeHtml(c.id)}" ${used || md.stealOfferPending ? "disabled" : ""}
                    class="sb-bank-chunk btn-game px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-lg transition ${
                      used
                        ? "bg-slate-100 text-slate-300 border-slate-200 cursor-default"
                        : "bg-white hover:bg-amber-50 text-slate-800 border-amber-300 shadow-sm"
                    }">
                    ${escapeHtml(c.text)}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="pt-2 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <button type="button" id="btn-sb-undo" ${selectedChunks.length === 0 || md.stealOfferPending ? "disabled" : ""}
              class="btn-game inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm disabled:opacity-40">
              <i data-lucide="undo-2" class="w-4 h-4"></i>
              <span>Hoàn tác</span>
            </button>
            <button type="button" id="btn-sb-reset" ${selectedChunks.length === 0 || md.stealOfferPending ? "disabled" : ""}
              class="btn-game inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm disabled:opacity-40">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Xếp lại</span>
            </button>
          </div>

          <button type="button" id="btn-sb-check" ${selectedChunks.length === 0 || md.stealOfferPending ? "disabled" : ""}
            class="btn-game inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-black text-base sm:text-lg border-2 border-b-4 transition disabled:opacity-40 ${
              allPlaced
                ? "bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-600 shadow-md"
                : "bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-700"
            }">
            <i data-lucide="check-circle-2" class="w-5 h-5"></i>
            <span>Kiểm tra đáp án (Enter)</span>
          </button>
        </div>
      </div>
    `;
    renderIcons(dom.arenaStage);

    const hintBtn = document.getElementById("btn-sb-hint-word");
    if (hintBtn) hintBtn.addEventListener("click", handleSentenceHintWord);

    const stealBtn = document.getElementById("btn-sb-steal");
    if (stealBtn) {
      stealBtn.addEventListener("click", () => {
        sound.playClick();
        md.stealOfferPending = false;
        md.stealActive = true;
        md.selectedChunkIds = [];
        md.hintedChunkIds = new Set();
        g.activeTeam = 1 - g.baseTurnTeam;
        g.locked = false;
        setGamePaused(false);
        updateTeamScoreboard();
        updateHUD();
        renderSentenceBuilder();
      });
    }

    const skipStealBtn = document.getElementById("btn-sb-skip-steal");
    if (skipStealBtn) {
      skipStealBtn.addEventListener("click", () => {
        sound.playClick();
        md.stealOfferPending = false;
        g.completedCount += 1;
        revealSentenceWrongAndShowDrawer(item, md.lastBuiltSentence);
      });
    }

    dom.arenaStage.querySelectorAll(".sb-bank-chunk").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.game.locked || md.stealOfferPending) return;
        sound.playClick();
        md.selectedChunkIds.push(btn.dataset.chunkId);
        renderSentenceBuilder();
      });
    });

    dom.arenaStage.querySelectorAll(".sb-selected-chunk").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.game.locked || md.stealOfferPending) return;
        sound.playClick();
        md.selectedChunkIds = md.selectedChunkIds.filter((id) => id !== btn.dataset.chunkId);
        renderSentenceBuilder();
      });
    });

    document.getElementById("btn-sb-undo").addEventListener("click", () => {
      if (state.game.locked || md.stealOfferPending || md.selectedChunkIds.length === 0) return;
      sound.playClick();
      md.selectedChunkIds.pop();
      renderSentenceBuilder();
    });

    document.getElementById("btn-sb-reset").addEventListener("click", () => {
      if (state.game.locked || md.stealOfferPending || md.selectedChunkIds.length === 0) return;
      sound.playClick();
      md.selectedChunkIds = [];
      md.hintedChunkIds = new Set();
      renderSentenceBuilder();
    });

    document.getElementById("btn-sb-check").addEventListener("click", checkSentenceBuilderAnswer);
  }

  function handleSentenceHintWord() {
    const g = state.game;
    if (!g || g.locked || g.finished) return;
    const md = g.modeData;
    if (!md || md.stealOfferPending) return;
    const item = md.items[md.currentIndex];
    if (!item || md.selectedChunkIds.length >= item.targetTokens.length) return;

    // Giữ lại phần tiền tố đang đúng, tự động gỡ phần sau bị sai để đặt đúng từ tiếp theo
    let prefixLen = 0;
    while (prefixLen < md.selectedChunkIds.length && prefixLen < item.targetTokens.length) {
      const ch = item.bank.find((c) => c.id === md.selectedChunkIds[prefixLen]);
      if (!ch || ch.text.toLowerCase() !== item.targetTokens[prefixLen].toLowerCase()) {
        break;
      }
      prefixLen += 1;
    }

    md.selectedChunkIds = md.selectedChunkIds.slice(0, prefixLen);
    if (prefixLen >= item.targetTokens.length) return;

    const neededLower = item.targetTokens[prefixLen].toLowerCase();
    const candidate = item.bank.find(
      (c) => !md.selectedChunkIds.includes(c.id) && c.text.toLowerCase() === neededLower
    );
    if (!candidate) return;

    md.selectedChunkIds.push(candidate.id);
    md.hintedChunkIds.add(candidate.id);
    sound.playClick();
    applyHintPenalty(HINT_WORD_COST);
    renderSentenceBuilder();
  }

  function advanceSentenceToNext() {
    const g = state.game;
    const md = g.modeData;
    md.currentIndex += 1;
    resetSentenceQuestionTransient(md);
    if (g.isTeamMode) {
      g.baseTurnTeam = 1 - g.baseTurnTeam;
      g.activeTeam = g.baseTurnTeam;
      updateTeamScoreboard();
      updateHUD();
    }
    if (md.currentIndex < md.items.length) {
      renderSentenceBuilder();
    } else {
      finishGame(true);
    }
  }

  function revealSentenceWrongAndShowDrawer(item, builtSentence, customTitle = null) {
    const g = state.game;
    const md = g.modeData;
    const banner = document.getElementById("team-steal-banner");
    if (banner) banner.classList.add("hidden");

    showFeedbackDrawer({
      status: "wrong",
      title: customTitle || "Thứ tự từ chưa đúng! Xem câu chuẩn nhé:",
      correctAnswer: item.sentence,
      explanation: item.note || `Nghĩa: ${item.meaning}`,
      extraExample: `Câu bạn vừa ghép: ${builtSentence}`,
      speakText: item.sentence,
      onContinue: () => {
        if (g.isMistakeLoop) {
          md.items.push(buildSentenceItem(item, `-r${Date.now()}`));
          g.totalTarget = md.items.length;
          updateHUD();
        }
        advanceSentenceToNext();
      }
    });
  }

  function checkSentenceBuilderAnswer() {
    const g = state.game;
    if (!g || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.stealOfferPending) return;
    const item = md.items[md.currentIndex];
    if (!item || md.selectedChunkIds.length === 0) return;

    const selectedTokens = md.selectedChunkIds
      .map((id) => item.bank.find((c) => c.id === id)?.text || "")
      .filter(Boolean);

    const builtSentence = selectedTokens.join(" ").replace(/\s+/g, " ").trim();
    const isExactMatch =
      selectedTokens.length === item.targetTokens.length &&
      selectedTokens.every((t, i) => t.toLowerCase() === item.targetTokens[i].toLowerCase());

    const zone = document.getElementById("sb-answer-zone");

    if (isExactMatch) {
      g.locked = true;
      if (zone) {
        zone.classList.add("!bg-emerald-50", "!border-emerald-400", "animate-pop");
      }
      if (!md.stealActive) {
        recordAttemptToAnalytics(`sentence-${item.id}`, item.meaning, item.sentence, item.note, true);
      }
      registerCorrect();
      speech.speak(item.sentence);

      const winTitle = md.stealActive
        ? `⚡ ${getActiveTeam().name} CƯỚP ĐIỂM thành công!`
        : "Chính xác tuyệt đối!";

      showFeedbackDrawer({
        status: "correct",
        title: winTitle,
        correctAnswer: item.sentence,
        explanation: item.note || `Nghĩa tiếng Việt: ${item.meaning}`,
        speakText: item.sentence,
        onContinue: advanceSentenceToNext
      });
    } else {
      if (zone) {
        zone.classList.add("!bg-rose-50", "!border-rose-400", "animate-shake");
      }

      if (g.isTeamMode && !md.stealActive) {
        md.lastBuiltSentence = builtSentence;
        md.stealOfferPending = true;
        setGamePaused(true);

        recordAttemptToAnalytics(`sentence-${item.id}`, item.meaning, item.sentence, item.note, false);
        registerWrong(
          {
            key: `sentence-${item.id}`,
            prompt: item.meaning,
            yourAnswer: builtSentence,
            correctAnswer: item.sentence,
            explanation: item.note,
            speakText: item.sentence
          },
          "sentences",
          item
        );

        renderSentenceBuilder();
        return;
      }

      g.locked = true;
      if (!md.stealActive) {
        recordAttemptToAnalytics(`sentence-${item.id}`, item.meaning, item.sentence, item.note, false);
      }
      if (!g.isMistakeLoop) {
        g.completedCount += 1;
      }

      registerWrong(
        {
          key: `sentence-${item.id}`,
          prompt: item.meaning,
          yourAnswer: builtSentence,
          correctAnswer: item.sentence,
          explanation: item.note,
          speakText: item.sentence
        },
        "sentences",
        item
      );

      revealSentenceWrongAndShowDrawer(
        item,
        builtSentence,
        md.stealActive ? "Cả 2 đội đều ghép chưa đúng! Xem câu chuẩn nhé:" : null
      );
    }
  }

  /* --------------------------------------------------------------------------
   * 6D. MÀN HÌNH 3: TỔNG KẾT, RANK DANH HIỆU, VÒNG LẶP 100% & XUẤT PHIẾU
   * -------------------------------------------------------------------------- */
  function getRankMeta(accuracy, correctCount, isMistakeLoop) {
    if (isMistakeLoop) {
      return {
        title: "Hoàn thành sửa 100% lỗi sai!",
        icon: "check-check",
        color: "bg-emerald-300 text-emerald-950"
      };
    }
    if (accuracy >= 90 && correctCount > 0) {
      return {
        title: "Huyền Thoại Lớp Thầy Bình",
        icon: "crown",
        color: "bg-amber-300 text-amber-950"
      };
    }
    if (accuracy >= 75) {
      return {
        title: "Kiện Tướng Anh Ngữ",
        icon: "trophy",
        color: "bg-amber-300 text-amber-950"
      };
    }
    if (accuracy >= 50) {
      return {
        title: "Chiến Binh Bứt Phá",
        icon: "medal",
        color: "bg-emerald-200 text-emerald-950"
      };
    }
    return {
      title: "Tân Binh Nỗ Lực",
      icon: "award",
      color: "bg-sky-200 text-sky-900"
    };
  }

  function finishGame(completedAll) {
    const g = state.game;
    if (!g || g.finished) return;

    g.finished = true;
    stopActiveTimer();
    if (Array.isArray(g.pendingTimeouts)) {
      g.pendingTimeouts.forEach((id) => clearTimeout(id));
      g.pendingTimeouts = [];
    }
    hideFeedback();

    const totalAttempts = g.correctCount + g.wrongCount;
    const accuracy = totalAttempts > 0 ? Math.round((g.correctCount / totalAttempts) * 100) : 0;

    sound.playFinish(accuracy >= 60);

    let updatedTop10 = leaderboard.getFiltered({
      grade: g.grade,
      unitId: g.unit.id,
      mode: g.mode,
      limit: 10
    });
    let highlightEntryId = null;
    let shouldSubmitCloud = false;
    dom.resLbNote.classList.add("hidden");

    if (g.isMistakeLoop) {
      dom.resLbNote.textContent = "Phiên Luyện lại câu sai không ghi đè vào Bảng xếp hạng Thi đấu.";
      dom.resLbNote.classList.remove("hidden");
    } else if (g.isTeamMode) {
      dom.resLbNote.textContent = "Chế độ Thi đấu Nhóm hiển thị bảng tỷ số Đội A vs Đội B riêng.";
      dom.resLbNote.classList.remove("hidden");
    } else if (g.pace === "practice") {
      dom.resLbNote.textContent = "Chế độ Luyện tập (cộng 30% điểm tạo động lực) không ghi lên BXH Top 10 Thi đấu.";
      dom.resLbNote.classList.remove("hidden");
    } else if (!completedAll) {
      dom.resLbNote.textContent = "Cần hoàn thành trọn bộ câu hỏi mới được ghi danh lên Bảng xếp hạng Top 10.";
      dom.resLbNote.classList.remove("hidden");
    } else {
      const entryId = `entry-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const lbResult = leaderboard.addEntry({
        id: entryId,
        name: state.playerName,
        grade: g.grade,
        unitId: g.unit.id,
        unitTitle: g.unit.title,
        mode: g.mode,
        score: g.score,
        correctCount: g.correctCount,
        accuracy,
        durationSec: g.elapsedSec,
        maxStreak: g.maxStreak,
        createdAt: Date.now()
      });
      updatedTop10 = lbResult.list;

      if (lbResult.skippedZero) {
        dom.resLbNote.textContent = "Lượt chơi 0 điểm chưa được ghi vào Bảng xếp hạng Top 10.";
        dom.resLbNote.classList.remove("hidden");
      } else {
        shouldSubmitCloud = true;
        if (!lbResult.ok && lbResult.error) {
          dom.resLbNote.textContent = lbResult.error;
          dom.resLbNote.classList.remove("hidden");
        } else if (lbResult.isNewRecord) {
          highlightEntryId = entryId;
        } else {
          dom.resLbNote.textContent = "BXH giữ nguyên kỷ lục tốt hơn trước đó của bạn ở chế độ này.";
          dom.resLbNote.classList.remove("hidden");
        }
      }
    }

    const rankMeta = getRankMeta(accuracy, g.correctCount, g.isMistakeLoop);
    const badgeLabel = rankMeta.title;

    dom.resultMedalBox.className = `w-16 h-16 sm:w-20 sm:h-20 rounded-3xl ${rankMeta.color} flex items-center justify-center shadow-lg shrink-0 animate-pop`;
    dom.resultMedalBox.innerHTML = `<i data-lucide="${rankMeta.icon}" class="w-9 h-9 sm:w-11 sm:h-11"></i>`;
    dom.resultRankBadge.textContent = badgeLabel;

    let playerLabel = state.playerName;
    if (g.isTeamMode) {
      const [tA, tB] = g.teams;
      playerLabel = `${tA.name} vs ${tB.name}`;
      if (tA.score > tB.score) {
        dom.resultPlayerTitle.textContent = `🏆 ${tA.name} Vô Địch!`;
      } else if (tB.score > tA.score) {
        dom.resultPlayerTitle.textContent = `🏆 ${tB.name} Vô Địch!`;
      } else {
        dom.resultPlayerTitle.textContent = `🤝 Hai đội Hòa nhau đầy kịch tính!`;
      }

      dom.resultTeamBanner.classList.remove("hidden");
      dom.resultTeamBanner.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl border-2 ${tA.score >= tB.score ? "border-sky-500 bg-sky-50/70" : "border-slate-200 bg-slate-50"} flex items-center justify-between">
            <div>
              <div class="font-black text-lg text-slate-900">${escapeHtml(tA.name)} ${tA.score > tB.score ? "🏆" : ""}</div>
              <div class="text-xs font-bold text-slate-500">Đúng ${tA.correct} • Sai ${tA.wrong} • Chuỗi tối đa ${tA.maxStreak}</div>
            </div>
            <div class="text-3xl font-black text-sky-700">${tA.score.toLocaleString("vi-VN")}đ</div>
          </div>
          <div class="p-4 rounded-2xl border-2 ${tB.score >= tA.score ? "border-rose-500 bg-rose-50/70" : "border-slate-200 bg-slate-50"} flex items-center justify-between">
            <div>
              <div class="font-black text-lg text-slate-900">${escapeHtml(tB.name)} ${tB.score > tA.score ? "🏆" : ""}</div>
              <div class="text-xs font-bold text-slate-500">Đúng ${tB.correct} • Sai ${tB.wrong} • Chuỗi tối đa ${tB.maxStreak}</div>
            </div>
            <div class="text-3xl font-black text-rose-600">${tB.score.toLocaleString("vi-VN")}đ</div>
          </div>
        </div>
      `;
    } else {
      dom.resultTeamBanner.classList.add("hidden");
      dom.resultPlayerTitle.textContent = g.isMistakeLoop
        ? `Hoàn thành ôn lỗi sai, ${state.playerName}!`
        : `Chúc mừng ${state.playerName}!`;
    }

    dom.resultMetaSubtitle.textContent = `Khối ${g.grade} • ${g.unit.title} • ${MODE_META[g.mode].name}${
      g.isMistakeLoop
        ? " (Vòng sửa lỗi 100%)"
        : g.pace === "practice"
        ? " (Luyện tập • +30% điểm)"
        : ` • Thời gian ${formatStopwatch(g.elapsedSec)}`
    }`;

    dom.resTotalScore.textContent = g.score.toLocaleString("vi-VN");
    dom.resAccuracy.textContent = `${accuracy}%`;
    dom.resCorrectCount.textContent = `${g.correctCount}/${g.totalTarget}`;
    dom.resMaxStreak.textContent = `${g.maxStreak}`;

    const hasMistakes = g.wrongItems.length > 0 && canBuildPracticeFromGame(g);
    dom.btnRetryMistakes.classList.toggle("hidden", !hasMistakes);
    if (hasMistakes && dom.btnRetryMistakesLabel) {
      dom.btnRetryMistakesLabel.textContent = `Luyện lại ${g.wrongItems.length} câu vừa sai`;
    }

    const showExport = g.wrongItems.length > 0;
    dom.btnDownloadMistakeSheet.classList.toggle("hidden", !showExport);
    dom.btnCopyMistakeSheet.classList.toggle("hidden", !showExport);

    state.lastResultPayload = {
      playerLabel,
      grade: g.grade,
      unitId: g.unit.id,
      unitTitle: g.unit.title,
      modeName: MODE_META[g.mode].name,
      score: g.score,
      accuracy,
      rankTitle: rankMeta.title,
      wrongItems: [...g.wrongItems]
    };

    dom.resWrongBadge.textContent = `${g.wrongItems.length} câu`;
    if (g.wrongItems.length === 0) {
      dom.resultWrongList.innerHTML = `
        <div class="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center space-y-2">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-emerald-500 text-white flex items-center justify-center">
            <i data-lucide="check-check" class="w-7 h-7"></i>
          </div>
          <div class="font-black text-emerald-900 text-lg">Hoàn hảo tuyệt đối 100%!</div>
          <p class="text-sm font-bold text-emerald-700">
            Không có câu làm sai nào trong lượt này. Phong độ quá đỉnh!
          </p>
        </div>
      `;
    } else {
      dom.resultWrongList.innerHTML = g.wrongItems
        .map(
          (item, i) => `
        <div class="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200/80 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="font-black text-slate-900 text-sm sm:text-base">
              <span class="text-rose-500 mr-1">#${i + 1}</span>
              ${escapeHtml(item.prompt)}
            </div>
            ${
              item.speakText
                ? `<button type="button" data-review-speak="${escapeHtml(item.speakText)}"
                    aria-label="Nghe phát âm câu sai ${i + 1}" title="Nghe phát âm chuẩn"
                    class="review-speak-btn btn-game shrink-0 w-9 h-9 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-700 border border-sky-300 flex items-center justify-center">
                    <i data-lucide="volume-2" class="w-4 h-4"></i>
                  </button>`
                : ""
            }
          </div>
          <div class="flex flex-wrap gap-2 text-xs sm:text-sm font-bold">
            <span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 line-through">
              Bạn chọn: ${escapeHtml(item.yourAnswer || "(Chưa chọn)")}
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">
              Đúng: ${escapeHtml(item.correctAnswer)}
            </span>
          </div>
          <p class="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed">
            ${escapeHtml(item.explanation)}
          </p>
        </div>
      `
        )
        .join("");

      dom.resultWrongList.querySelectorAll(".review-speak-btn").forEach((btn) => {
        btn.addEventListener("click", () => speech.speak(btn.dataset.reviewSpeak, { userInitiated: true }));
      });
    }

    dom.resLbTitle.textContent = `Top 10 Khối ${g.grade}`;
    if (dom.resLbScope) {
      dom.resLbScope.textContent = `${g.unit.title} • ${MODE_META[g.mode].name}`;
    }
    renderLeaderboardList(dom.resultLeaderboardList, updatedTop10, highlightEntryId);

    switchScreen("result");
    renderIcons(dom.screenResult);

    syncResultLeaderboard(g, accuracy, shouldSubmitCloud);
  }

  function canBuildPracticeFromGame(g) {
    if (!g) return false;
    if (g.mode === "speed-match") return g.rawWrongEntities.vocab.size >= 1 && g.unit.vocab.length >= 2;
    if (g.mode === "grammar-ninja") return g.rawWrongEntities.grammar.size >= 1;
    if (g.mode === "sentence-builder") return g.rawWrongEntities.sentences.size >= 1;
    return false;
  }

  function startRetryMistakes() {
    const g = state.game;
    if (!g || !canBuildPracticeFromGame(g)) return;

    const practiceUnit = {
      id: g.unit.id,
      title: g.unit.title,
      topic: "Luyện lại các câu vừa sai (đến khi đúng 100%)",
      vocab: [],
      grammar: [],
      sentences: []
    };

    if (g.mode === "speed-match") {
      const wrongVocab = Array.from(g.rawWrongEntities.vocab.values());
      if (wrongVocab.length === 1) {
        const extra = g.unit.vocab.find((v) => v.id !== wrongVocab[0].id);
        if (extra) wrongVocab.push(extra);
      }
      practiceUnit.vocab = wrongVocab;
    } else if (g.mode === "grammar-ninja") {
      practiceUnit.grammar = Array.from(g.rawWrongEntities.grammar.values());
    } else if (g.mode === "sentence-builder") {
      practiceUnit.sentences = Array.from(g.rawWrongEntities.sentences.values());
    }

    startGame({
      grade: g.grade,
      mode: g.mode,
      unit: practiceUnit
    });
  }

  /* --------------------------------------------------------------------------
   * 6E. BẢNG XẾP HẠNG TOP 10 (TRANG KẾT QUẢ & MODAL — ĐỒNG BỘ SUPABASE)
   * -------------------------------------------------------------------------- */
  function setCloudStatusBadge(el, tone, text) {
    if (!el) return;
    if (tone === "loading") {
      el.className =
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200";
    } else if (tone === "cloud") {
      el.className =
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200";
    } else {
      el.className =
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200";
    }
    el.textContent = text;
  }

  function resolveUnitShortTitle(grade, unitId) {
    if (!unitId) return "";
    const units = window.APP_DATA?.grades?.[String(grade)]?.units || [];
    const found = units.find((u) => String(u.id) === String(unitId));
    return found ? found.title : unitId;
  }

  async function syncResultLeaderboard(g, accuracy, shouldSubmitCloud) {
    const seq = ++state.resLbFetchSeq;
    const sb = window.VGASupabase;

    if (!sb || typeof sb.fetchLeaderboard !== "function") {
      setCloudStatusBadge(dom.resLbCloudStatus, "fallback", "Dự phòng cục bộ (localStorage)");
      return;
    }

    setCloudStatusBadge(
      dom.resLbCloudStatus,
      "loading",
      shouldSubmitCloud ? "Đang gửi điểm & tải BXH..." : "Đang tải từ Supabase..."
    );

    let submitFailedRes = null;
    if (shouldSubmitCloud) {
      const submitRes = await sb.submitLeaderboardEntry({
        student_name: state.playerName,
        grade: String(g.grade),
        unit: String(g.unit.id),
        mode: String(g.mode),
        score: g.score,
        accuracy,
        time_seconds: g.elapsedSec
      });
      if (submitRes && !submitRes.ok) {
        submitFailedRes = submitRes;
      }
    }

    const fetchRes = await sb.fetchLeaderboard({
      grade: String(g.grade),
      unit: String(g.unit.id),
      mode: String(g.mode),
      limit: 10
    });

    if (seq !== state.resLbFetchSeq) return;

    if (fetchRes && fetchRes.ok) {
      const normalizedPlayer = String(state.playerName || "").trim().replace(/\s+/g, " ").toLowerCase();
      const matched = fetchRes.entries.find(
        (e) =>
          e.name.trim().replace(/\s+/g, " ").toLowerCase() === normalizedPlayer &&
          e.score === g.score &&
          String(e.unitId) === String(g.unit.id) &&
          String(e.mode) === String(g.mode)
      );
      setCloudStatusBadge(
        dom.resLbCloudStatus,
        submitFailedRes ? "fallback" : "cloud",
        submitFailedRes ? sb.statusLabel(submitFailedRes) : "Đám mây Supabase"
      );
      renderLeaderboardList(dom.resultLeaderboardList, fetchRes.entries, matched ? matched.id : null);
    } else {
      setCloudStatusBadge(dom.resLbCloudStatus, "fallback", sb.statusLabel(fetchRes || submitFailedRes));
    }
  }

  function renderLeaderboardList(container, entries, highlightId = null, { showUnitChip = false } = {}) {
    if (!entries || entries.length === 0) {
      container.innerHTML = `
        <div class="p-8 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-center space-y-2">
          <i data-lucide="trophy" class="w-10 h-10 mx-auto text-slate-300"></i>
          <div class="font-extrabold text-slate-500">Chưa có học sinh nào ghi danh</div>
          <p class="text-xs font-bold text-slate-400">Hãy hoàn thành trọn bộ bài thi ở Chế độ Thi đấu (00:00) để trở thành người dẫn đầu!</p>
        </div>
      `;
      renderIcons(container);
      return;
    }

    container.innerHTML = entries
      .map((entry, index) => {
        const rank = index + 1;
        const isHighlight = entry.id === highlightId;
        const modeInfo = MODE_META[entry.mode] || { name: entry.mode, badgeClass: "bg-slate-100 text-slate-700" };
        const unitLabel = showUnitChip && entry.unitId ? resolveUnitShortTitle(entry.grade, entry.unitId) : "";

        let rankBadgeHtml = `<span class="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 font-black text-sm flex items-center justify-center shrink-0">${rank}</span>`;
        if (rank === 1) {
          rankBadgeHtml = `<span class="w-8 h-8 rounded-xl bg-amber-400 text-amber-950 font-black text-sm flex items-center justify-center shrink-0 shadow-sm">1</span>`;
        } else if (rank === 2) {
          rankBadgeHtml = `<span class="w-8 h-8 rounded-xl bg-slate-300 text-slate-800 font-black text-sm flex items-center justify-center shrink-0">2</span>`;
        } else if (rank === 3) {
          rankBadgeHtml = `<span class="w-8 h-8 rounded-xl bg-orange-300 text-orange-950 font-black text-sm flex items-center justify-center shrink-0">3</span>`;
        }

        return `
          <div class="p-3 rounded-2xl border-2 flex items-center justify-between gap-3 ${
            isHighlight
              ? "bg-indigo-50 border-indigo-400 shadow-sm"
              : "bg-slate-50/80 border-slate-100"
          }">
            <div class="flex items-center gap-3 min-w-0">
              ${rankBadgeHtml}
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="font-black text-slate-900 text-sm sm:text-base truncate">${escapeHtml(entry.name)}</span>
                  ${
                    isHighlight
                      ? `<span class="px-1.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-black uppercase">Mới</span>`
                      : ""
                  }
                </div>
                <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
                  <span class="px-2 py-0.5 rounded-md text-[11px] font-extrabold ${modeInfo.badgeClass}">
                    ${escapeHtml(modeInfo.name)}
                  </span>
                  ${
                    unitLabel
                      ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-600 truncate max-w-[160px]">
                          ${escapeHtml(unitLabel)}
                        </span>`
                      : ""
                  }
                  <span class="text-[11px] font-bold text-slate-500">Chính xác ${entry.accuracy}%</span>
                  ${
                    Number.isFinite(entry.durationSec)
                      ? `<span class="text-[11px] font-extrabold text-indigo-600">⏱ ${formatStopwatch(entry.durationSec)}</span>`
                      : ""
                  }
                </div>
              </div>
            </div>

            <div class="text-right shrink-0">
              <div class="font-black text-base sm:text-lg text-indigo-700">${entry.score.toLocaleString("vi-VN")}</div>
              <div class="text-[10px] font-extrabold text-slate-400 uppercase">điểm</div>
            </div>
          </div>
        `;
      })
      .join("");
    renderIcons(container);
  }

  function populateLbUnitDropdown() {
    if (!dom.lbFilterUnit) return;
    const units = window.APP_DATA?.grades?.[state.modalLbGrade]?.units || [];
    const options = [`<option value="all">Tất cả các Unit (${units.length})</option>`];
    units.forEach((u) => {
      options.push(`<option value="${escapeHtml(u.id)}">${escapeHtml(u.title)}</option>`);
    });
    dom.lbFilterUnit.innerHTML = options.join("");
    if (units.some((u) => String(u.id) === String(state.modalLbUnit))) {
      dom.lbFilterUnit.value = state.modalLbUnit;
    } else {
      state.modalLbUnit = "all";
      dom.lbFilterUnit.value = "all";
    }
  }

  function openLeaderboardModal(
    defaultGrade = state.selectedGrade,
    defaultUnitId = state.selectedUnitId || "all",
    defaultMode = state.selectedMode || "all"
  ) {
    if (state.screen === "arena") return;
    sound.playClick();
    state.modalLbGrade = String(defaultGrade || state.selectedGrade);
    state.modalLbUnit = String(defaultUnitId || "all");
    state.modalLbMode = String(defaultMode || "all");
    if (dom.lbFilterMode) {
      dom.lbFilterMode.value = state.modalLbMode;
    }
    dom.modalLeaderboard.classList.remove("hidden");
    renderModalLeaderboard();
  }

  function closeLeaderboardModal() {
    dom.modalLeaderboard.classList.add("hidden");
  }

  async function renderModalLeaderboard() {
    const grades = Object.keys(window.APP_DATA.grades);
    dom.lbGradeTabs.innerHTML = grades
      .map((g) => {
        const active = g === state.modalLbGrade;
        return `
          <button type="button" data-lb-grade="${g}"
            class="lb-tab-btn px-3.5 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition ${
              active
                ? "bg-indigo-600 text-white border-indigo-700"
                : "bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200"
            }">
            Khối ${g}
          </button>
        `;
      })
      .join("");

    dom.lbGradeTabs.querySelectorAll(".lb-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.playClick();
        state.modalLbGrade = btn.dataset.lbGrade;
        state.modalLbUnit = state.modalLbGrade === state.selectedGrade ? state.selectedUnitId || "all" : "all";
        renderModalLeaderboard();
      });
    });

    populateLbUnitDropdown();
    if (dom.lbFilterMode) {
      dom.lbFilterMode.value = state.modalLbMode;
    }

    const showUnitChip = state.modalLbUnit === "all";
    const localEntries = leaderboard.getFiltered({
      grade: state.modalLbGrade,
      unitId: state.modalLbUnit,
      mode: state.modalLbMode,
      limit: 10
    });
    renderLeaderboardList(dom.modalLeaderboardBody, localEntries, null, { showUnitChip });

    const seq = ++state.lbFetchSeq;
    const sb = window.VGASupabase;
    if (!sb || typeof sb.fetchLeaderboard !== "function") {
      setCloudStatusBadge(dom.lbCloudStatus, "fallback", "Dự phòng cục bộ (localStorage)");
      return;
    }

    setCloudStatusBadge(dom.lbCloudStatus, "loading", "Đang tải từ Supabase...");

    const cloudRes = await sb.fetchLeaderboard({
      grade: state.modalLbGrade,
      unit: state.modalLbUnit,
      mode: state.modalLbMode,
      limit: 10
    });

    if (seq !== state.lbFetchSeq) return;

    if (cloudRes && cloudRes.ok) {
      setCloudStatusBadge(dom.lbCloudStatus, "cloud", "Đám mây Supabase");
      renderLeaderboardList(dom.modalLeaderboardBody, cloudRes.entries, null, { showUnitChip });
    } else {
      setCloudStatusBadge(dom.lbCloudStatus, "fallback", sb.statusLabel(cloudRes));
    }
  }

  /* --------------------------------------------------------------------------
   * 7. TEACHER STUDIO (PIN AUTH, BULK IMPORT 2.0, QR PACK, ANALYTICS TAB)
   * -------------------------------------------------------------------------- */
  function slugifyUnitId(grade, title) {
    const clean = String(title || "unit")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 28);
    return `g${grade}-${clean || "custom"}`;
  }

  function splitSentenceIntoChunks(sentence) {
    const clean = String(sentence || "").trim().replace(/\s+/g, " ");
    if (!clean) return [];
    const words = clean.split(" ").filter(Boolean);
    if (words.length <= 4) return words;

    let targetChunks = 5;
    if (words.length <= 7) targetChunks = 4;
    else if (words.length > 12) targetChunks = 6;

    const commaParts = clean.split(/,\s*/).map((p, idx, arr) => (idx < arr.length - 1 ? `${p},` : p));
    if (commaParts.length >= 2 && commaParts.length <= 3) {
      const result = [];
      commaParts.forEach((part) => {
        const pw = part.split(/\s+/).filter(Boolean);
        const subCount = Math.max(1, Math.round((pw.length / words.length) * targetChunks));
        const base = Math.floor(pw.length / subCount);
        const rem = pw.length % subCount;
        let c = 0;
        for (let i = 0; i < subCount; i++) {
          const len = base + (i < rem ? 1 : 0);
          if (len > 0) result.push(pw.slice(c, c + len).join(" "));
          c += len;
        }
      });
      if (result.length >= 3) return result;
    }

    const baseSize = Math.floor(words.length / targetChunks);
    const extra = words.length % targetChunks;
    const chunks = [];
    let cursor = 0;
    for (let i = 0; i < targetChunks; i++) {
      const len = baseSize + (i < extra ? 1 : 0);
      if (len > 0) chunks.push(words.slice(cursor, cursor + len).join(" "));
      cursor += len;
    }
    return chunks;
  }

  function parseBulkVocab(rawText) {
    const lines = String(rawText || "").split(/\r?\n/);
    const vocab = [];
    const sentences = [];
    const invalidLines = [];

    lines.forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line) return;

      const parts = line.split("|").map((p) => p.trim());
      if (parts.length < 2 || !parts[0] || !parts[1]) {
        invalidLines.push(idx + 1);
        return;
      }

      const word = parts[0];
      let phonetic = "";
      let meaning = parts[1];
      let example = parts[2] || "";
      let sentenceMeaning = parts[3] || "";

      if (parts.length >= 3 && /^\/.*\/$/.test(parts[1])) {
        phonetic = parts[1];
        meaning = parts[2] || "";
        example = parts[3] || "";
        sentenceMeaning = parts.slice(4).join(" | ").trim();
      } else if (parts.length > 4) {
        sentenceMeaning = parts.slice(3).join(" | ").trim();
      }

      if (!word || !meaning) {
        invalidLines.push(idx + 1);
        return;
      }

      const itemNum = vocab.length + 1;
      vocab.push({
        id: `cv${itemNum}`,
        word,
        phonetic,
        meaning,
        example: example || `Example with "${word}".`
      });

      if (example && example.split(/\s+/).filter(Boolean).length >= 3) {
        sentences.push({
          id: `cs${sentences.length + 1}`,
          sentence: example,
          chunks: splitSentenceIntoChunks(example),
          meaning: sentenceMeaning || `Đặt câu dùng "${word}" (${meaning})`,
          note: `Ôn từ vựng: ${word} = ${meaning}`
        });
      }
    });

    return { vocab, sentences, invalidLines };
  }

  function parseBulkGrammar(rawText) {
    const lines = String(rawText || "").split(/\r?\n/);
    const grammar = [];
    const invalidLines = [];

    lines.forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line) return;

      const parts = line.split("|").map((p) => p.trim());
      if (parts.length < 3) {
        invalidLines.push(idx + 1);
        return;
      }

      const question = parts[0];
      const explanation = parts.length >= 6 ? parts.slice(5).join(" | ").trim() : "Chọn đáp án đúng theo ngữ cảnh câu.";
      const rawOptions = parts.slice(1, 5).filter(Boolean);
      if (!question || rawOptions.length < 2) {
        invalidLines.push(idx + 1);
        return;
      }

      let answerIdx = 0;
      const options = rawOptions.map((opt, oIdx) => {
        if (opt.endsWith("*")) {
          answerIdx = oIdx;
          return opt.slice(0, -1).trim();
        }
        return opt;
      });

      grammar.push({
        id: `cg${grammar.length + 1}`,
        question,
        options,
        answer: answerIdx,
        explanation
      });
    });

    return { grammar, invalidLines };
  }

  function generateContextGrammarFromVocab(vocab) {
    if (!Array.isArray(vocab) || vocab.length < 4) return [];
    const generated = [];

    vocab.forEach((item) => {
      if (!item.example || !item.word) return;
      const regex = new RegExp(`\\b(${escapeRegExp(item.word)})\\b`, "i");
      if (!regex.test(item.example)) return;

      const maskedQuestion = item.example.replace(regex, "________");
      const distractors = shuffleArray(vocab.filter((v) => v.id !== item.id && v.word !== item.word))
        .slice(0, 3)
        .map((v) => v.word);

      if (distractors.length < 3) return;

      generated.push({
        id: `ag${generated.length + 1}`,
        question: maskedQuestion,
        options: [item.word, ...distractors],
        answer: 0,
        explanation: `"${item.word}" có nghĩa là "${item.meaning}".`
      });
    });

    return generated;
  }

  function updateBulkParsePreview() {
    const { vocab, sentences, invalidLines } = parseBulkVocab(dom.tcBulkInput.value);
    const manualGram = parseBulkGrammar(dom.tcGrammarInput.value);

    if (!dom.tcBulkInput.value.trim() && !dom.tcGrammarInput.value.trim()) {
      dom.tcParseStatus.innerHTML = `<span class="text-slate-500">Nhập ít nhất 2 từ vựng theo định dạng <code>Từ tiếng Anh | Nghĩa tiếng Việt | Câu ví dụ</code>.</span>`;
      return;
    }

    const autoGram = dom.tcAutoGrammar.checked ? generateContextGrammarFromVocab(vocab) : [];
    const totalGrammar = manualGram.grammar.length + autoGram.length;

    const badges = [
      `<span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">${vocab.length} từ vựng hợp lệ</span>`
    ];
    if (totalGrammar > 0) {
      badges.push(`<span class="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800">${totalGrammar} câu Grammar Ninja</span>`);
    }
    if (sentences.length > 0) {
      badges.push(`<span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800">${sentences.length} câu Sentence Builder</span>`);
    }
    if (invalidLines.length > 0) {
      badges.push(`<span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700">Lỗi định dạng từ vựng dòng: ${invalidLines.join(", ")}</span>`);
    }
    if (manualGram.invalidLines.length > 0) {
      badges.push(`<span class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700">Lỗi định dạng ngữ pháp dòng: ${manualGram.invalidLines.join(", ")}</span>`);
    }
    dom.tcParseStatus.innerHTML = badges.join("");
  }

  function showTeacherToast(message, isError = false) {
    dom.tcToast.textContent = message;
    dom.tcToast.className = `px-3 py-1.5 rounded-xl font-extrabold text-xs ${
      isError ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-800"
    }`;
    dom.tcToast.classList.remove("hidden");
    clearTimeout(showTeacherToast._tid);
    showTeacherToast._tid = setTimeout(() => {
      dom.tcToast.classList.add("hidden");
    }, 3600);
  }

  function buildUnitFromTeacherForm() {
    const grade = dom.tcGrade.value;
    const title = dom.tcUnitTitle.value.trim();
    const topic = dom.tcUnitTopic.value.trim();

    if (!title) {
      showTeacherToast("Vui lòng nhập Tên / Mã Unit mới (VD: Unit 8: Films)!", true);
      dom.tcUnitTitle.focus();
      sound.playWrong();
      return null;
    }

    const { vocab, sentences } = parseBulkVocab(dom.tcBulkInput.value);
    const manualGram = parseBulkGrammar(dom.tcGrammarInput.value);
    const autoGram = dom.tcAutoGrammar.checked ? generateContextGrammarFromVocab(vocab) : [];
    const grammar = [...manualGram.grammar, ...autoGram];

    if (vocab.length < 2 && grammar.length < 1) {
      showTeacherToast("Cần ít nhất 2 dòng từ vựng hợp lệ hoặc 1 câu hỏi ngữ pháp!", true);
      dom.tcBulkInput.focus();
      sound.playWrong();
      return null;
    }

    return {
      grade,
      unit: {
        id: slugifyUnitId(grade, title),
        title,
        topic: topic || `Bộ bài học tự soạn (${vocab.length} từ, ${grammar.length} câu ngữ pháp)`,
        vocab,
        grammar,
        sentences
      }
    };
  }

  function renderJsonExportOutput() {
    if (!state.lastExportedUnit) return;
    const gradeKey = String(state.lastExportedGrade || "7");
    const gradeFile = `data-${gradeKey}.js`;
    const cleanUnit = { ...state.lastExportedUnit };
    delete cleanUnit.isCustom;

    dom.tcJsonWrapper.classList.remove("hidden");
    dom.tcZaloHint.classList.toggle("hidden", !isZaloOrInAppWebView());

    const isFull = state.jsonExportMode === "full";
    dom.btnJsonModeUnit.className = `px-2.5 py-1 rounded-md ${isFull ? "text-slate-300 hover:text-white" : "bg-indigo-600 text-white"}`;
    dom.btnJsonModeFull.className = `px-2.5 py-1 rounded-md ${isFull ? "bg-indigo-600 text-white" : "text-slate-300 hover:text-white"}`;
    dom.btnJsonModeFull.textContent = `Toàn bộ file ${gradeFile}`;

    if (!isFull) {
      dom.tcJsonHint.innerHTML = `Dán đoạn JSON này vào trong mảng <code>units: [ ... ]</code> của tệp <code>${escapeHtml(gradeFile)}</code> để dùng vĩnh viễn.`;
      dom.tcJsonOutput.textContent = JSON.stringify(cleanUnit, null, 2);
    } else {
      dom.tcJsonHint.innerHTML = `Sao chép toàn bộ nội dung bên dưới và <strong>dán đè vào tệp <code>${escapeHtml(gradeFile)}</code></strong> để lưu vĩnh viễn tất cả Unit của Khối ${escapeHtml(gradeKey)}.`;
      const clonedGrade = JSON.parse(JSON.stringify(window.APP_DATA.grades[gradeKey] || { label: `Khối ${gradeKey}`, subtitle: `Global Success ${gradeKey}`, units: [] }));
      const targetList = Array.isArray(clonedGrade.units) ? clonedGrade.units : [];
      const existIdx = targetList.findIndex((u) => u.id === cleanUnit.id);
      if (existIdx >= 0) {
        targetList[existIdx] = cleanUnit;
      } else {
        targetList.push(cleanUnit);
      }
      targetList.forEach((u) => delete u.isCustom);
      clonedGrade.units = targetList;
      dom.tcJsonOutput.textContent = `window.APP_DATA = window.APP_DATA || { grades: {} };\n\nwindow.APP_DATA.grades["${gradeKey}"] = ${JSON.stringify(clonedGrade, null, 2)};\n`;
    }
  }

  function renderCustomUnitsList() {
    const items = customUnitsStore.getAllList();
    if (items.length === 0) {
      dom.tcCustomUnitsList.innerHTML = `
        <div class="p-3.5 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-xs font-bold text-slate-400 text-center">
          Chưa có Unit nào được tạo thêm trong trình duyệt này.
        </div>
      `;
      return;
    }

    dom.tcCustomUnitsList.innerHTML = items
      .map(
        ({ grade, unit }) => `
      <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="font-black text-sm text-slate-800 flex items-center gap-1.5">
            <span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs">Khối ${escapeHtml(grade)}</span>
            <span class="truncate">${escapeHtml(unit.title)}</span>
          </div>
          <div class="text-xs font-bold text-slate-500 mt-0.5">
            ${unit.vocab.length} từ vựng • ${unit.grammar.length} ngữ pháp • ${unit.sentences.length} câu ghép
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" data-action="select" data-grade="${escapeHtml(grade)}" data-unit-id="${escapeHtml(unit.id)}"
            class="tc-unit-act px-2.5 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-extrabold text-xs transition">
            Chọn chơi
          </button>
          <button type="button" data-action="export" data-grade="${escapeHtml(grade)}" data-unit-id="${escapeHtml(unit.id)}"
            class="tc-unit-act px-2.5 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-extrabold text-xs transition">
            Xuất JSON
          </button>
          <button type="button" data-action="delete" data-grade="${escapeHtml(grade)}" data-unit-id="${escapeHtml(unit.id)}"
            class="tc-unit-act px-2.5 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 font-extrabold text-xs transition">
            Xóa
          </button>
        </div>
      </div>
    `
      )
      .join("");

    dom.tcCustomUnitsList.querySelectorAll(".tc-unit-act").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const { action, grade, unitId } = btn.dataset;
        const found = window.APP_DATA.grades[grade]?.units.find((u) => u.id === unitId);
        if (action === "select" && found) {
          sound.playClick();
          state.selectedGrade = grade;
          state.selectedUnitId = unitId;
          if (!isUnitPlayableForMode(found, state.selectedMode)) {
            state.selectedMode = found.vocab.length >= 2 ? "speed-match" : "grammar-ninja";
          }
          renderGradeSelector();
          renderUnitSelector();
          renderModeCards();
          updateStartButtonState();
          closeTeacherPanel();
        } else if (action === "export" && found) {
          sound.playClick();
          state.lastExportedGrade = grade;
          state.lastExportedUnit = found;
          renderJsonExportOutput();
          dom.tcJsonWrapper.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else if (action === "delete") {
          const ok = await showConfirm({
            title: "Xóa Unit tự tạo",
            message: "Bạn có chắc muốn xóa Unit tự tạo này khỏi bộ nhớ trình duyệt?",
            confirmText: "Xóa Unit"
          });
          if (!ok) return;
          customUnitsStore.deleteUnit(grade, unitId);
          if (state.selectedGrade === grade && state.selectedUnitId === unitId) {
            state.selectedUnitId = window.APP_DATA.grades[grade].units[0]?.id || "";
          }
          renderGradeSelector();
          renderUnitSelector();
          updateStartButtonState();
          renderCustomUnitsList();
          showTeacherToast("Đã xóa Unit khỏi trình duyệt.");
        }
      });
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        ta.remove();
      }
    });
  }

  function encodeUtf8Base64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function decodeUtf8Base64Url(b64Url) {
    let b64 = String(b64Url || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function encodeInstantPack(grade, unit) {
    const manualGrammar = (unit.grammar || []).filter((q) => !String(q.id || "").startsWith("ag"));
    const hasAutoGrammar = (unit.grammar || []).some((q) => String(q.id || "").startsWith("ag"));
    const compact = {
      g: grade,
      i: unit.id,
      t: unit.title,
      p: unit.topic || "",
      v: (unit.vocab || []).slice(0, 12).map((v) => [v.word, v.phonetic || "", v.meaning, v.example || ""]),
      gr: manualGrammar.slice(0, 6).map((q) => [q.question, q.options, q.answer, q.explanation || ""]),
      ag: hasAutoGrammar ? 1 : 0
    };
    return encodeUtf8Base64Url(JSON.stringify(compact));
  }

  function decodeInstantPack(encoded) {
    try {
      const parsed = JSON.parse(decodeUtf8Base64Url(encoded));
      if (!parsed || typeof parsed !== "object" || !parsed.g || !parsed.t) return null;

      const vocab = Array.isArray(parsed.v)
        ? parsed.v
            .filter((arr) => Array.isArray(arr) && arr[0] && arr[2])
            .map((arr, idx) => ({
              id: `pv${idx + 1}`,
              word: String(arr[0]),
              phonetic: String(arr[1] || ""),
              meaning: String(arr[2]),
              example: String(arr[3] || "")
            }))
        : [];

      const sentences = vocab
        .filter((v) => v.example && v.example.split(/\s+/).filter(Boolean).length >= 3)
        .map((v, idx) => ({
          id: `ps${idx + 1}`,
          sentence: v.example,
          chunks: splitSentenceIntoChunks(v.example),
          meaning: `Đặt câu dùng "${v.word}" (${v.meaning})`,
          note: `Ôn từ vựng: ${v.word} = ${v.meaning}`
        }));

      const manualGrammar = Array.isArray(parsed.gr)
        ? parsed.gr
            .filter((arr) => Array.isArray(arr) && arr[0] && Array.isArray(arr[1]))
            .map((arr, idx) => ({
              id: `pg${idx + 1}`,
              question: String(arr[0]),
              options: arr[1].map((o) => String(o)),
              answer: Number(arr[2]) || 0,
              explanation: String(arr[3] || "")
            }))
        : [];

      const autoGrammar = parsed.ag || manualGrammar.length === 0 ? generateContextGrammarFromVocab(vocab) : [];
      const grammar = [...manualGrammar, ...autoGrammar];

      return {
        grade: String(parsed.g),
        unit: sanitizeUnit({
          id: String(parsed.i || slugifyUnitId(parsed.g, parsed.t)),
          title: String(parsed.t),
          topic: String(parsed.p || `Bộ bài học chia sẻ qua mã QR (${vocab.length} từ)`),
          vocab,
          grammar,
          sentences,
          isCustom: true
        })
      };
    } catch {
      return null;
    }
  }

  function buildShareUrl() {
    let rawBase = dom.tcQrUrl.value.trim();
    if (!rawBase) {
      rawBase =
        window.location.origin === "null"
          ? window.location.href.split("#")[0].split("?")[0]
          : window.location.origin + window.location.pathname;
    }

    const baseWithoutQuery = rawBase.split("#")[0].split("?")[0];
    if (!dom.tcQrIncludeParams.checked) {
      return { url: baseWithoutQuery, packed: false, packTooLong: false };
    }

    const params = new URLSearchParams();
    params.set("grade", state.selectedGrade);
    params.set("unit", state.selectedUnitId);
    params.set("mode", state.selectedMode);

    let fullUrl = `${baseWithoutQuery}?${params.toString()}`;
    let packed = false;
    let packTooLong = false;

    const unit = getSelectedUnit();
    if (unit && unit.isCustom && dom.tcQrEmbedPack.checked) {
      const encoded = encodeInstantPack(state.selectedGrade, unit);
      const candidateUrl = `${fullUrl}#pack=${encoded}`;
      if (candidateUrl.length <= MAX_QR_PACK_URL_LEN) {
        fullUrl = candidateUrl;
        packed = true;
      } else {
        packTooLong = true;
      }
    }

    return { url: fullUrl, packed, packTooLong };
  }

  function drawQRCode(container, text, size = 210, useLowCorrection = false) {
    container.innerHTML = "";
    if (!text) return;

    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(container, {
          text,
          width: size,
          height: size,
          colorDark: "#0f172a",
          colorLight: "#ffffff",
          correctLevel: useLowCorrection ? window.QRCode.CorrectLevel.L : window.QRCode.CorrectLevel.M
        });
      } catch {
        container.innerHTML = `
          <div class="p-4 text-center text-xs font-bold text-rose-600 max-w-[210px]">
            Đường dẫn quá dài để tạo mã QR. Hãy tắt tùy chọn đóng gói #pack hoặc giảm bớt số từ.
          </div>
        `;
      }
    } else {
      container.innerHTML = `
        <div class="p-4 text-center text-xs font-bold text-rose-600 max-w-[200px]">
          Chưa tải được thư viện QRCode (cần kết nối Internet để nạp CDN).
        </div>
      `;
    }
  }

  function refreshTeacherQR(resetInput = false) {
    const unit = getSelectedUnit();
    const modeInfo = MODE_META[state.selectedMode];
    dom.tcQrCurrentSelection.textContent = `Khối ${state.selectedGrade} • ${unit ? unit.title : ""} • ${modeInfo.name}`;
    dom.tcQrEmbedWrap.classList.toggle("hidden", !(unit && unit.isCustom));

    if (resetInput || !dom.tcQrUrl.value.trim()) {
      const cleanHref = window.location.href.split("#")[0].split("?")[0];
      dom.tcQrUrl.value = cleanHref;
    }

    const { url: finalUrl, packed, packTooLong } = buildShareUrl();
    drawQRCode(dom.tcQrCanvas, finalUrl, 210, packed);
    dom.tcQrCaption.textContent = packed
      ? `${finalUrl.split("#")[0]}#pack=... (đã nhúng ${unit.vocab.length} từ vào QR)`
      : finalUrl;

    const warnings = [];
    if (/^(file:|http:\/\/localhost|http:\/\/127\.0\.0\.1)/i.test(finalUrl)) {
      warnings.push("Link hiện tại đang mở trên máy cục bộ. Để điện thoại học sinh truy cập được, hãy dán đường link Web (GitHub Pages / Netlify) hoặc IP Wi-Fi nội bộ vào ô phía trên.");
    }
    if (packTooLong) {
      warnings.push("Bộ từ này hơi dài vượt mức nhúng trực tiếp vào mã QR (≤ 1800 ký tự). Hãy xuất JSON sang file data.js để chia sẻ cho lớp.");
    } else if (unit && unit.isCustom && dom.tcQrIncludeParams.checked && !packed) {
      warnings.push("Unit này mới lưu cục bộ trên máy thầy/cô. Hãy bật đóng gói #pack=... hoặc dán JSON vào data.js để máy học sinh nhận được bài mới.");
    }

    if (warnings.length > 0) {
      dom.tcQrWarningText.innerHTML = warnings.map((w) => `• ${escapeHtml(w)}`).join("<br>");
      dom.tcQrLocalWarning.classList.remove("hidden");
    } else {
      dom.tcQrLocalWarning.classList.add("hidden");
    }
    renderIcons(dom.teacherTabQr);
  }

  function openProjectorQR() {
    sound.playClick();
    const { url: finalUrl, packed } = buildShareUrl();
    const unit = getSelectedUnit();
    const modeInfo = MODE_META[state.selectedMode];
    dom.projectorQrMeta.textContent = `Khối ${state.selectedGrade} • ${unit ? unit.title : ""} • ${modeInfo.name}`;
    dom.projectorQrUrl.textContent = packed ? `${finalUrl.split("#")[0]}#pack=...` : finalUrl;
    dom.modalQrProjector.classList.remove("hidden");
    drawQRCode(dom.projectorQrCanvas, finalUrl, 320, packed);
    renderIcons(dom.modalQrProjector);
  }

  function closeProjectorQR() {
    dom.modalQrProjector.classList.add("hidden");
  }

  function switchTeacherTab(tab) {
    state.teacherTab = tab;
    dom.teacherTabImport.classList.toggle("hidden", tab !== "import");
    dom.teacherTabQr.classList.toggle("hidden", tab !== "qr");
    dom.teacherTabAnalytics.classList.toggle("hidden", tab !== "analytics");
    if (dom.teacherTabTeam) dom.teacherTabTeam.classList.toggle("hidden", tab !== "team");
    dom.teacherTabSecurity.classList.toggle("hidden", tab !== "security");

    dom.teacherTabBtns.forEach((btn) => {
      const active = btn.dataset.teacherTab === tab;
      btn.className = `teacher-tab-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition ${
        active
          ? "bg-indigo-600 text-white border-indigo-700"
          : "bg-white text-slate-700 border-slate-200 hover:bg-indigo-50"
      }`;
    });

    if (tab === "qr") {
      refreshTeacherQR(false);
    } else if (tab === "analytics") {
      if (window.VGAAnalytics && typeof window.VGAAnalytics.renderTab === "function") {
        window.VGAAnalytics.renderTab();
      }
      renderIcons(dom.teacherTabAnalytics);
    } else if (tab === "team") {
      renderMatchTypeUI();
      if (dom.teacherTabTeam) renderIcons(dom.teacherTabTeam);
    } else if (tab === "security") {
      dom.tcPinStatus.classList.add("hidden");
    }
  }

  function stopPinLockCountdown() {
    if (state.pinLockTimer) {
      clearInterval(state.pinLockTimer);
      state.pinLockTimer = null;
    }
  }

  function updatePinLockUI() {
    const rem = teacherAuth.getLockRemainingSec();
    if (rem > 0) {
      dom.teacherPinError.textContent = `Đã nhập sai quá ${MAX_PIN_ATTEMPTS} lần. Vui lòng thử lại sau ${rem} giây.`;
      dom.teacherPinError.classList.remove("hidden");
      dom.btnSubmitPin.disabled = true;
      dom.inputTeacherPin.disabled = true;
      return true;
    }
    stopPinLockCountdown();
    dom.btnSubmitPin.disabled = false;
    dom.inputTeacherPin.disabled = false;
    return false;
  }

  function requestTeacherAuth({
    title = "Xác thực Giáo viên",
    desc = "Nhập mã PIN Giáo viên để mở quyền quản trị lớp học.",
    onSuccess
  }) {
    sound.playClick();
    state.pinAction = { onSuccess };
    dom.pinModalTitle.textContent = title;
    dom.pinModalDesc.textContent = desc;
    dom.inputTeacherPin.value = "";
    dom.teacherPinError.classList.add("hidden");
    dom.inputTeacherPin.classList.remove("border-rose-400");
    dom.modalTeacherPin.classList.remove("hidden");

    if (updatePinLockUI()) {
      stopPinLockCountdown();
      state.pinLockTimer = setInterval(() => {
        if (!updatePinLockUI()) {
          dom.teacherPinError.classList.add("hidden");
          dom.inputTeacherPin.focus();
        }
      }, 1000);
    } else {
      setTimeout(() => dom.inputTeacherPin.focus(), 80);
    }
    renderIcons(dom.modalTeacherPin);
  }

  function closePinModal() {
    stopPinLockCountdown();
    dom.modalTeacherPin.classList.add("hidden");
    state.pinAction = null;
  }

  async function verifyTeacherPin() {
    if (state.pinVerifying || updatePinLockUI()) return;

    const pin = dom.inputTeacherPin.value.trim();
    state.pinVerifying = true;
    dom.btnSubmitPin.disabled = true;
    dom.btnSubmitPin.textContent = "Đang xác thực...";

    let res;
    try {
      res = await teacherAuth.verifyAsync(pin);
    } finally {
      state.pinVerifying = false;
      dom.btnSubmitPin.disabled = false;
      dom.btnSubmitPin.textContent = "Xác nhận";
    }

    if (res.ok) {
      sound.playCorrect(2);
      const callback = state.pinAction?.onSuccess;
      closePinModal();
      if (typeof callback === "function") callback();
      return;
    }

    sound.playWrong();
    if (res.locked) {
      updatePinLockUI();
      stopPinLockCountdown();
      state.pinLockTimer = setInterval(() => {
        if (!updatePinLockUI()) {
          dom.teacherPinError.classList.add("hidden");
          dom.inputTeacherPin.focus();
        }
      }, 1000);
    } else {
      dom.teacherPinError.textContent = `Mã PIN không đúng! Còn ${res.attemptsLeft} lần thử trước khi tạm khóa 30s.`;
      dom.teacherPinError.classList.remove("hidden");
      dom.inputTeacherPin.classList.add("border-rose-400", "animate-shake");
      setTimeout(() => dom.inputTeacherPin.classList.remove("animate-shake"), 380);
      dom.inputTeacherPin.select();
    }
  }

  function openTeacherPanel() {
    dom.modalTeacherPanel.classList.remove("hidden");
    renderCustomUnitsList();
    updateBulkParsePreview();
    switchTeacherTab(state.teacherTab);
    renderIcons(dom.modalTeacherPanel);
  }

  function closeTeacherPanel() {
    dom.modalTeacherPanel.classList.add("hidden");
  }

  function applyUrlParams() {
    try {
      const hash = window.location.hash || "";
      if (hash.startsWith("#pack=")) {
        const encoded = hash.slice(6);
        const decoded = decodeInstantPack(encoded);
        if (decoded && decoded.unit && window.APP_DATA.grades[decoded.grade]) {
          const injected = customUnitsStore.injectTransientPack(decoded.grade, decoded.unit);
          if (injected) {
            state.selectedGrade = decoded.grade;
            state.selectedUnitId = injected.id;
            const params = new URLSearchParams(window.location.search);
            const qMode = params.get("mode");
            if (qMode && MODE_META[qMode] && isUnitPlayableForMode(injected, qMode)) {
              state.selectedMode = qMode;
            } else {
              state.selectedMode = injected.vocab.length >= 2 ? "speed-match" : "grammar-ninja";
            }
            showLobbyNotice(
              `Đã nhận bộ bài học "${injected.title}" (Khối ${decoded.grade}) từ mã QR của Giáo viên! Nhập tên và bấm Bắt đầu ngay.`,
              "success"
            );
            return;
          }
        } else {
          showLobbyNotice("Gói bài học trong đường link QR không hợp lệ hoặc bị cắt ngắn.", "warning");
        }
      }

      const params = new URLSearchParams(window.location.search);
      const qGrade = params.get("grade");
      const qUnit = params.get("unit");
      const qMode = params.get("mode");

      if (!qGrade && !qUnit && !qMode) return;

      const noticeNotes = [];
      if (qGrade && window.APP_DATA.grades[qGrade]) {
        state.selectedGrade = qGrade;
        const units = window.APP_DATA.grades[qGrade].units;
        if (qUnit) {
          const found = units.find((u) => u.id === qUnit);
          if (found) {
            state.selectedUnitId = found.id;
          } else {
            state.selectedUnitId = units.find((u) => u.vocab.length > 0 || u.grammar.length > 0)?.id || units[0]?.id || "";
            noticeNotes.push("Unit trong link QR chưa có trên máy này (nếu là bài tự soạn, thầy/cô hãy bật tùy chọn đóng gói #pack vào mã QR).");
          }
        } else if (units[0]) {
          state.selectedUnitId = units[0].id;
        }
      } else if (qGrade) {
        noticeNotes.push(`Không tìm thấy Khối ${qGrade} trong dữ liệu.`);
      }

      const activeUnit = getSelectedUnit();
      if (qMode && MODE_META[qMode]) {
        if (isUnitPlayableForMode(activeUnit, qMode)) {
          state.selectedMode = qMode;
        } else if (activeUnit) {
          const fallbackMode = ["speed-match", "grammar-ninja", "sentence-builder"].find((m) =>
            isUnitPlayableForMode(activeUnit, m)
          );
          if (fallbackMode) {
            state.selectedMode = fallbackMode;
            noticeNotes.push(`Bài học này chưa có câu hỏi cho ${MODE_META[qMode].name}, đã tự chuyển sang ${MODE_META[fallbackMode].name}.`);
          }
        }
      }

      if (noticeNotes.length > 0) {
        showLobbyNotice(noticeNotes.join(" "), "warning");
      }
    } catch {
      // Ignore malformed URL params
    }
  }

  /* --------------------------------------------------------------------------
   * 8. GẮN SỰ KIỆN & KHỞI TẠO ỨNG DỤNG
   * -------------------------------------------------------------------------- */
  function bindEvents() {
    dom.btnHeaderHome.addEventListener("click", async () => {
      if (state.screen === "arena" && state.game && !state.game.finished) {
        setGamePaused(true);
        const ok = await showConfirm({
          title: "Thoát trận đấu",
          message: "Bạn đang thi đấu, có chắc muốn thoát về Sảnh chờ không?",
          confirmText: "Thoát về Sảnh"
        });
        if (!ok) {
          if (!state.game?.pendingContinue && !state.game?.modeData?.stealOfferPending) setGamePaused(false);
          return;
        }
      }
      abortCurrentGame();
      sound.playClick();
      switchScreen("lobby");
    });

    dom.btnToggleTheme.addEventListener("click", () => {
      settings.darkMode = !settings.darkMode;
      saveSettings();
      updateHeaderControls();
      sound.playClick();
      showGlobalToast(settings.darkMode ? "Đã bật Dark Mode dịu mắt" : "Đã chuyển về Light Mode");
    });

    dom.btnToggleProjector.addEventListener("click", () => {
      settings.projectorMode = !settings.projectorMode;
      saveSettings();
      updateHeaderControls();
      sound.playClick();
      showGlobalToast(settings.projectorMode ? "Đã bật Chế độ Máy chiếu (Chữ lớn)" : "Đã tắt Chế độ Máy chiếu");
    });

    dom.btnToggleAccent.addEventListener("click", () => {
      settings.accent = settings.accent === "en-US" ? "en-GB" : "en-US";
      speech.setAccent(settings.accent);
      saveSettings();
      updateHeaderControls();
      sound.playClick();
      if (settings.soundEnabled) {
        speech.speak(settings.accent === "en-GB" ? "British English" : "American English");
      }
    });

    dom.btnToggleSound.addEventListener("click", () => {
      settings.soundEnabled = !settings.soundEnabled;
      sound.enabled = settings.soundEnabled;
      speech.setEnabled(settings.soundEnabled);
      saveSettings();
      updateHeaderControls();
      if (settings.soundEnabled) {
        sound.playClick();
      } else {
        showGlobalToast("Đã tắt toàn bộ âm thanh và giọng đọc.");
      }
    });

    dom.btnHeaderLeaderboard.addEventListener("click", () =>
      openLeaderboardModal(state.selectedGrade, state.selectedUnitId || "all", state.selectedMode || "all")
    );
    dom.btnLobbyLeaderboard.addEventListener("click", () =>
      openLeaderboardModal(state.selectedGrade, state.selectedUnitId || "all", state.selectedMode || "all")
    );
    dom.btnResultAllLb.addEventListener("click", () =>
      openLeaderboardModal(
        state.game?.grade || state.selectedGrade,
        state.game?.unit?.id || state.selectedUnitId || "all",
        state.game?.mode || state.selectedMode || "all"
      )
    );
    dom.btnCloseLobbyNotice.addEventListener("click", hideLobbyNotice);

    // Match type: Solo vs Team (trong Chế độ Giáo viên + banner Sảnh chờ)
    if (dom.btnMatchSolo) {
      dom.btnMatchSolo.addEventListener("click", () => {
        sound.playClick();
        state.matchType = "solo";
        renderMatchTypeUI();
      });
    }
    if (dom.btnMatchTeam) {
      dom.btnMatchTeam.addEventListener("click", () => {
        sound.playClick();
        state.matchType = "team";
        dom.nameError.classList.add("hidden");
        renderMatchTypeUI();
      });
    }
    if (dom.btnExitTeamMode) {
      dom.btnExitTeamMode.addEventListener("click", () => {
        sound.playClick();
        state.matchType = "solo";
        renderMatchTypeUI();
        showGlobalToast("Đã chuyển về chế độ Cá nhân.");
      });
    }
    if (dom.inputTeamA) {
      dom.inputTeamA.addEventListener("input", () => {
        if (state.matchType === "team") renderMatchTypeUI();
      });
    }
    if (dom.inputTeamB) {
      dom.inputTeamB.addEventListener("input", () => {
        if (state.matchType === "team") renderMatchTypeUI();
      });
    }
    if (dom.btnTcStartTeam) {
      dom.btnTcStartTeam.addEventListener("click", () => {
        sound.playClick();
        state.matchType = "team";
        renderMatchTypeUI();
        closeTeacherPanel();
        if (state.screen === "lobby" && !dom.btnStartGame.disabled) {
          startGame();
        } else {
          showGlobalToast("Đã bật chế độ Đấu Đội! Sẵn sàng bắt đầu ngoài Sảnh chờ.");
        }
      });
    }

    // Pace mode: Timed 60s vs Practice
    dom.btnPaceTimed.addEventListener("click", () => {
      sound.playClick();
      state.pace = "timed";
      renderPaceUI();
    });
    dom.btnPacePractice.addEventListener("click", () => {
      sound.playClick();
      state.pace = "practice";
      renderPaceUI();
    });

    // Pre-game Flashcards & Bí kíp Ngữ pháp
    dom.btnOpenFlashcards.addEventListener("click", () => {
      const unit = getSelectedUnit();
      if (!unit || !unit.vocab.length) {
        showGlobalToast("Unit này chưa có từ vựng để ôn tập!");
        return;
      }
      sound.playClick();
      if (window.VGAFlashcards && typeof window.VGAFlashcards.open === "function") {
        window.VGAFlashcards.open(unit, state.selectedGrade);
      }
    });

    if (dom.btnOpenGrammarGuide) {
      dom.btnOpenGrammarGuide.addEventListener("click", () => {
        const unit = getSelectedUnit();
        if (!unit) return;
        sound.playClick();
        if (window.VGAGrammarGuide && typeof window.VGAGrammarGuide.open === "function") {
          window.VGAGrammarGuide.open({
            unit,
            grade: state.selectedGrade,
            inGame: false,
            isTimedPenalty: false
          });
        }
      });
    }

    dom.inputPlayerName.value = state.playerName;
    dom.inputPlayerName.addEventListener("input", () => {
      if (dom.inputPlayerName.value.trim()) {
        dom.nameError.classList.add("hidden");
        dom.inputPlayerName.classList.remove("border-rose-400");
      }
    });
    dom.inputPlayerName.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !dom.btnStartGame.disabled && !isAnyModalOpen()) {
        startGame();
      }
    });

    dom.selectUnit.addEventListener("change", () => {
      sound.playClick();
      state.selectedUnitId = dom.selectUnit.value;
      renderUnitInfo();
      updateStartButtonState();
    });

    dom.modeCards.forEach((card) => {
      card.addEventListener("click", () => {
        sound.playClick();
        state.selectedMode = card.dataset.mode;
        renderModeCards();
        renderUnitInfo();
        updateStartButtonState();
      });
    });

    dom.btnStartGame.addEventListener("click", () => startGame());

    // Arena controls
    dom.btnTeamSwap.addEventListener("click", () => {
      const g = state.game;
      if (!g || !g.isTeamMode || g.locked || g.finished || g.modeData?.stealOfferPending) return;
      sound.playClick();
      g.activeTeam = 1 - g.activeTeam;
      g.baseTurnTeam = g.activeTeam;
      updateTeamScoreboard();
      updateHUD();
      showGlobalToast(`Đã chuyển lượt sang ${getActiveTeam().name}`);
    });

    dom.btnQuitArena.addEventListener("click", async () => {
      if (state.game && !state.game.finished) {
        setGamePaused(true);
        const ok = await showConfirm({
          title: "Thoát trận đấu",
          message: "Thoát trận đấu hiện tại và quay về Sảnh chờ?",
          confirmText: "Thoát ngay"
        });
        if (!ok) {
          if (!state.game?.pendingContinue && !state.game?.modeData?.stealOfferPending) setGamePaused(false);
          return;
        }
      }
      abortCurrentGame();
      sound.playClick();
      switchScreen("lobby");
    });

    // Result actions
    dom.btnRetryMistakes.addEventListener("click", startRetryMistakes);
    dom.btnDownloadMistakeSheet.addEventListener("click", () => {
      if (!state.lastResultPayload || !window.VGAExportSheet) return;
      sound.playClick();
      window.VGAExportSheet.downloadMistakeSheet(state.lastResultPayload, {
        showToast: showGlobalToast,
        copyText: copyTextToClipboard
      });
    });
    dom.btnCopyMistakeSheet.addEventListener("click", () => {
      if (!state.lastResultPayload || !window.VGAExportSheet) return;
      const text = window.VGAExportSheet.buildMistakePlainText(state.lastResultPayload);
      copyTextToClipboard(text)
        .then(() => {
          sound.playClick();
          showGlobalToast("Đã sao chép Phiếu ôn tập lỗi sai!");
        })
        .catch(() => showGlobalToast("Không thể sao chép tự động trong trình duyệt này."));
    });
    dom.btnPlayAgain.addEventListener("click", () => startGame());
    dom.btnBackLobby.addEventListener("click", () => {
      sound.playClick();
      speech.stop();
      switchScreen("lobby");
    });

    // Modal Leaderboard
    dom.btnCloseLeaderboard.addEventListener("click", closeLeaderboardModal);
    dom.modalLeaderboard.addEventListener("click", (e) => {
      if (e.target === dom.modalLeaderboard) closeLeaderboardModal();
    });
    if (dom.lbFilterUnit) {
      dom.lbFilterUnit.addEventListener("change", () => {
        state.modalLbUnit = dom.lbFilterUnit.value || "all";
        renderModalLeaderboard();
      });
    }
    if (dom.lbFilterMode) {
      dom.lbFilterMode.addEventListener("change", () => {
        state.modalLbMode = dom.lbFilterMode.value || "all";
        renderModalLeaderboard();
      });
    }
    if (dom.btnLbRefresh) {
      dom.btnLbRefresh.addEventListener("click", () => {
        sound.playClick();
        renderModalLeaderboard();
      });
    }
    dom.btnClearGradeLb.addEventListener("click", () => {
      const targetGrade = state.modalLbGrade;
      const targetUnit = state.modalLbUnit || "all";
      const targetMode = state.modalLbMode || "all";
      const scopeDesc = `Khối ${targetGrade}${targetUnit !== "all" ? ` • ${resolveUnitShortTitle(targetGrade, targetUnit)}` : " • Tất cả Unit"}${
        targetMode !== "all" ? ` • ${MODE_META[targetMode]?.name || targetMode}` : ""
      }`;

      requestTeacherAuth({
        title: "Xác thực xóa Bảng xếp hạng",
        desc: `Nhập mã PIN Giáo viên để xóa BXH (${scopeDesc}) trên Supabase & thiết bị.`,
        onSuccess: async () => {
          const ok = await showConfirm({
            title: `Xóa BXH Khối ${targetGrade}`,
            message: `Thao tác này sẽ xóa điểm theo bộ lọc (${scopeDesc}) trên Supabase và thiết bị này.`,
            confirmText: "Xóa ngay"
          });
          if (!ok) return;

          let cloudOk = false;
          if (window.VGASupabase && typeof window.VGASupabase.clearLeaderboard === "function") {
            const res = await window.VGASupabase.clearLeaderboard({
              grade: targetGrade,
              unit: targetUnit,
              mode: targetMode
            });
            cloudOk = Boolean(res && res.ok);
          }

          leaderboard.clearFiltered({
            grade: targetGrade,
            unitId: targetUnit,
            mode: targetMode
          });
          await renderModalLeaderboard();
          if (state.screen === "result" && state.game?.grade === targetGrade) {
            renderLeaderboardList(
              dom.resultLeaderboardList,
              leaderboard.getFiltered({
                grade: state.game.grade,
                unitId: state.game.unit.id,
                mode: state.game.mode,
                limit: 10
              })
            );
          }
          showGlobalToast(
            cloudOk
              ? `Đã xóa Bảng xếp hạng (${scopeDesc}) trên Supabase & cục bộ.`
              : `Đã xóa BXH cục bộ (${scopeDesc}). Supabase chưa cấp quyền xóa anon.`
          );
        }
      });
    });

    // Custom Confirm Modal
    dom.btnCloseConfirm.addEventListener("click", () => closeConfirmModal(false));
    dom.btnConfirmCancel.addEventListener("click", () => closeConfirmModal(false));
    dom.btnConfirmOk.addEventListener("click", () => closeConfirmModal(true));
    dom.modalConfirm.addEventListener("click", (e) => {
      if (e.target === dom.modalConfirm) closeConfirmModal(false);
    });

    // Teacher Mode: PIN Gate
    dom.btnOpenTeacher.addEventListener("click", () => {
      requestTeacherAuth({
        title: "Chế độ Giáo viên",
        desc: "Nhập mã PIN Giáo viên để mở công cụ Nhập liệu nhanh, QR, Thống kê Điểm yếu và Bảo mật.",
        onSuccess: openTeacherPanel
      });
    });
    dom.btnClosePin.addEventListener("click", closePinModal);
    dom.btnCancelPin.addEventListener("click", closePinModal);
    dom.modalTeacherPin.addEventListener("click", (e) => {
      if (e.target === dom.modalTeacherPin) closePinModal();
    });
    dom.btnSubmitPin.addEventListener("click", verifyTeacherPin);
    dom.inputTeacherPin.addEventListener("keydown", (e) => {
      if (e.key === "Enter") verifyTeacherPin();
    });

    // Teacher Mode: Panel & Tabs
    dom.btnCloseTeacherPanel.addEventListener("click", closeTeacherPanel);
    dom.modalTeacherPanel.addEventListener("click", (e) => {
      if (e.target === dom.modalTeacherPanel) closeTeacherPanel();
    });
    dom.teacherTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.playClick();
        switchTeacherTab(btn.dataset.teacherTab);
      });
    });

    // Teacher Mode: Bulk Import 2.0 & JSON Export
    dom.tcBulkInput.addEventListener("input", updateBulkParsePreview);
    dom.tcGrammarInput.addEventListener("input", updateBulkParsePreview);
    dom.tcAutoGrammar.addEventListener("change", updateBulkParsePreview);

    dom.btnTcSample.addEventListener("click", () => {
      sound.playClick();
      dom.tcGrade.value = "7";
      dom.tcUnitTitle.value = "Unit 8: Films";
      dom.tcUnitTopic.value = "Từ vựng chủ đề Phim ảnh (Global Success 7)";
      dom.tcBulkInput.value = [
        "documentary | phim tài liệu | We watched an interesting documentary about wildlife.",
        "comedy | phim hài | My sister loves watching a funny comedy at weekends.",
        "frightening | đáng sợ | That horror film was too frightening for young children.",
        "moving | cảm động | The ending of the film was really moving.",
        "science fiction | phim khoa học viễn tưởng | Many teenagers enjoy watching science fiction films.",
        "cartoon | phim hoạt hình | Children around the world love watching a colourful cartoon."
      ].join("\n");
      dom.tcAutoGrammar.checked = true;
      updateBulkParsePreview();
    });

    dom.btnTcSaveLocal.addEventListener("click", () => {
      const built = buildUnitFromTeacherForm();
      if (!built) return;

      const saveRes = customUnitsStore.saveUnit(built.grade, built.unit);
      if (!saveRes.ok) {
        sound.playWrong();
        showTeacherToast(saveRes.error || "Không thể lưu dữ liệu vào trình duyệt!", true);
        return;
      }

      state.selectedGrade = built.grade;
      state.selectedUnitId = built.unit.id;
      if (!isUnitPlayableForMode(built.unit, state.selectedMode)) {
        state.selectedMode = built.unit.vocab.length >= 2 ? "speed-match" : "grammar-ninja";
      }

      renderGradeSelector();
      renderUnitSelector();
      renderModeCards();
      updateStartButtonState();
      renderCustomUnitsList();

      sound.playCorrect(3);
      showTeacherToast(`Đã lưu "${built.unit.title}" (Khối ${built.grade}) vào trình duyệt & chọn sẵn ngoài Sảnh!`);
    });

    dom.btnTcExportJson.addEventListener("click", () => {
      const built = buildUnitFromTeacherForm();
      if (!built) return;
      sound.playClick();
      state.lastExportedGrade = built.grade;
      state.lastExportedUnit = built.unit;
      renderJsonExportOutput();
      dom.tcJsonWrapper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    dom.btnJsonModeUnit.addEventListener("click", () => {
      sound.playClick();
      state.jsonExportMode = "unit";
      renderJsonExportOutput();
    });

    dom.btnJsonModeFull.addEventListener("click", () => {
      sound.playClick();
      state.jsonExportMode = "full";
      renderJsonExportOutput();
    });

    dom.btnTcCopyJson.addEventListener("click", () => {
      const text = dom.tcJsonOutput.textContent;
      if (!text) return;
      copyTextToClipboard(text)
        .then(() => {
          sound.playClick();
          showTeacherToast("Đã sao chép mã JSON vào bộ nhớ tạm!");
        })
        .catch(() => showTeacherToast("Không thể tự động sao chép, vui lòng bôi đen để copy.", true));
    });

    dom.btnTcDownloadJson.addEventListener("click", () => {
      const text = dom.tcJsonOutput.textContent;
      if (!text) return;
      if (isZaloOrInAppWebView()) {
        showTeacherToast("Trình duyệt Zalo/In-App thường chặn tải file — hãy bấm nút Sao chép.", true);
      }
      const isFull = state.jsonExportMode === "full";
      const fileName = isFull ? `data-${state.lastExportedGrade || "7"}.js` : `${state.lastExportedUnit?.id || "unit"}.json`;
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      sound.playClick();
      showTeacherToast(`Đã tải xuống tệp ${fileName}!`);
    });

    // Teacher Mode: QR Code Generator & Projector
    dom.btnTcGenerateQr.addEventListener("click", () => {
      sound.playClick();
      refreshTeacherQR(false);
    });
    dom.tcQrIncludeParams.addEventListener("change", () => refreshTeacherQR(false));
    dom.tcQrEmbedPack.addEventListener("change", () => refreshTeacherQR(false));
    dom.tcQrUrl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        refreshTeacherQR(false);
      }
    });
    dom.btnTcCopyUrl.addEventListener("click", () => {
      const { url } = buildShareUrl();
      copyTextToClipboard(url)
        .then(() => {
          sound.playClick();
          const span = dom.btnTcCopyUrl.querySelector("span");
          if (span) {
            span.textContent = "Đã sao chép!";
            setTimeout(() => {
              span.textContent = "Sao chép link";
            }, 1800);
          }
        })
        .catch(() => showGlobalToast("Không thể sao chép tự động trong trình duyệt này."));
    });
    dom.btnTcFullscreenQr.addEventListener("click", openProjectorQR);
    dom.btnCloseQrProjector.addEventListener("click", closeProjectorQR);

    // Teacher Mode: Security Tab
    dom.btnTcChangePin.addEventListener("click", async () => {
      const curr = dom.tcPinCurrent.value;
      const next = dom.tcPinNew.value;
      const conf = dom.tcPinConfirm.value;

      if (next !== conf) {
        sound.playWrong();
        dom.tcPinStatus.textContent = "Mã PIN mới nhập lại chưa khớp!";
        dom.tcPinStatus.className = "text-xs font-extrabold px-3 py-2 rounded-xl bg-rose-100 text-rose-700";
        dom.tcPinStatus.classList.remove("hidden");
        return;
      }

      dom.btnTcChangePin.disabled = true;
      let res;
      try {
        res = await teacherAuth.changePinAsync(curr, next);
      } finally {
        dom.btnTcChangePin.disabled = false;
      }

      dom.tcPinStatus.textContent = res.message;
      dom.tcPinStatus.className = `text-xs font-extrabold px-3 py-2 rounded-xl ${
        res.ok
          ? res.cloudSynced
            ? "bg-emerald-100 text-emerald-800"
            : "bg-amber-100 text-amber-800"
          : "bg-rose-100 text-rose-700"
      }`;
      dom.tcPinStatus.classList.remove("hidden");

      if (res.ok) {
        sound.playCorrect(2);
        dom.tcPinCurrent.value = "";
        dom.tcPinNew.value = "";
        dom.tcPinConfirm.value = "";
      } else {
        sound.playWrong();
      }
    });

    dom.btnTcResetPin.addEventListener("click", async () => {
      const ok = await showConfirm({
        title: "Khôi phục PIN mặc định",
        message: "Đặt lại mã PIN Giáo viên trên Supabase & thiết bị về giá trị mặc định ban đầu?",
        confirmText: "Khôi phục",
        danger: false
      });
      if (!ok) return;

      dom.btnTcResetPin.disabled = true;
      let res;
      try {
        res = await teacherAuth.resetToDefaultAsync();
      } finally {
        dom.btnTcResetPin.disabled = false;
      }

      dom.tcPinStatus.textContent = res.message;
      dom.tcPinStatus.className = `text-xs font-extrabold px-3 py-2 rounded-xl ${
        res.ok
          ? res.cloudSynced
            ? "bg-emerald-100 text-emerald-800"
            : "bg-amber-100 text-amber-800"
          : "bg-rose-100 text-rose-700"
      }`;
      dom.tcPinStatus.classList.remove("hidden");
      sound.playClick();
    });

    // Global Keyboard Shortcuts (1-4 chọn đáp án, Enter tiếp tục/kiểm tra, Space nghe phát âm, H dùng 50/50)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.modalConfirm.classList.contains("hidden")) {
          closeConfirmModal(false);
          return;
        }
        if (!dom.modalQrProjector.classList.contains("hidden")) {
          closeProjectorQR();
          return;
        }
        if (!dom.modalTeacherPin.classList.contains("hidden")) {
          closePinModal();
          return;
        }
        if (!dom.modalTeacherPanel.classList.contains("hidden")) {
          closeTeacherPanel();
          return;
        }
        if (!dom.modalLeaderboard.classList.contains("hidden")) {
          closeLeaderboardModal();
          return;
        }
      }

      if (isAnyModalOpen()) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (state.screen !== "arena" || !state.game || state.game.finished) return;

      const g = state.game;

      // Ngăn kéo đang mở: Space đọc câu hoàn chỉnh, Enter tiếp tục sang câu sau
      if (g.pendingContinue) {
        if (e.key === " ") {
          e.preventDefault();
          if (g.currentFeedbackSpeakText) {
            speech.speak(g.currentFeedbackSpeakText, { userInitiated: true });
          }
          return;
        }
        if (e.key === "Enter") {
          e.preventDefault();
          g.pendingContinue();
          return;
        }
      }

      if (g.mode === "grammar-ninja" && !g.locked && !g.modeData?.stealOfferPending) {
        const lower = e.key.toLowerCase();
        if (lower === "h") {
          e.preventDefault();
          activatePowerup5050();
          return;
        }
        const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[lower];
        if (idx !== undefined) {
          e.preventDefault();
          handleGrammarAnswer(idx);
        }
      } else if (g.mode === "sentence-builder" && !g.locked && !g.modeData?.stealOfferPending) {
        if (e.key === "Enter" && g.modeData?.selectedChunkIds?.length > 0) {
          e.preventDefault();
          checkSentenceBuilderAnswer();
        }
      }
    });
  }

  function init() {
    customUnitsStore.mergeIntoAppData();
    applyUrlParams();
    updateHeaderControls();
    renderMatchTypeUI();
    renderPaceUI();
    renderGradeSelector();
    renderUnitSelector();
    renderModeCards();
    updateStartButtonState();
    bindEvents();

    if (window.VGAFlashcards && typeof window.VGAFlashcards.init === "function") {
      window.VGAFlashcards.init({
        sound,
        speech,
        renderIcons,
        showToast: showGlobalToast,
        onStartFromFlashcards: () => startGame()
      });
    }

    if (window.VGAGrammarGuide && typeof window.VGAGrammarGuide.init === "function") {
      window.VGAGrammarGuide.init({
        sound,
        renderIcons,
        onStartFromGuide: () => startGame()
      });
    }

    if (window.VGAAnalytics && typeof window.VGAAnalytics.initUI === "function") {
      window.VGAAnalytics.initUI({
        showConfirm,
        showTeacherToast,
        copyText: copyTextToClipboard,
        requestTeacherAuth,
        clearAllLocalLeaderboards: () => leaderboard.clearAll(),
        refreshLeaderboardUI: () => {
          if (!dom.modalLeaderboard.classList.contains("hidden")) {
            renderModalLeaderboard();
          }
          if (state.screen === "result" && state.game) {
            renderLeaderboardList(
              dom.resultLeaderboardList,
              leaderboard.getFiltered({
                grade: state.game.grade,
                unitId: state.game.unit.id,
                mode: state.game.mode,
                limit: 10
              })
            );
          }
        }
      });
    }

    renderIcons(document);
  }

  init();
})();
