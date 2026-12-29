/**
 * ============================================================================
 * LUYỆN TẬP TIẾNG ANH CÙNG THẦY BÌNH — v6.3
 * ============================================================================
 * Phân hệ:
 *   1. Config, Utils, Hash, Tokenizer & Sanitizer (Cụm 1–2 từ)
 *   2. IconHelper (cập nhật cục bộ DOM + SVG dự phòng khi mất CDN)
 *   3. SoundEngine (Web Audio API) & SpeechEngine (Neural MP3 ưu tiên + fallback SpeechSynthesis)
 *   4. Storage (TeacherAuthStore PIN cố định, LeaderboardStore mở rộng)
 *   5. DialogManager, ToastManager, WebView Rescue & Trendy Reaction Overlay
 *   6. GameEngine (Speed Match 15 từ, Audio Spelling, Grammar Ninja, Sentence Builder, Sửa sai Bắt buộc 2s + Re-queue)
 *   7. TeacherStudio (Đấu Đội Máy chiếu & Tab Quản lý BXH Supabase)
 * ============================================================================
 */

(() => {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. CONFIG, UTILS, HASH, TOKENIZER & SANITIZER
   * -------------------------------------------------------------------------- */
  const ROSTER_SHEET_API_URL =
    "https://script.google.com/macros/s/AKfycbxxTRvTLDKgdzxiy9KeIMVz01Eq5pSi2YfZ_HsYLEr1HbZpQ4UGsDRjc1_fOp6eqN3x/exec";

  // VAPID Public Key cho Web Push tự động (v8.2.2)
  const VAPID_PUBLIC_KEY =
    "BPdyI5dbeGmKbXx_HFyfGhiFlGRLtEOLQegVEMgwBdLohEFvzzjyixooGI4oz8nd_YyQ56OMvs9de-V3TuN22SU";

  const DEFAULT_ROSTER_CLASSES = [
    "Trảng Dài - 6A",
    "Trảng Dài - 6B",
    "Trảng Dài - 7",
    "Trảng Dài - 8",
    "Trảng Dài - 9A",
    "Trảng Dài - 9B",
    "Ngô Gia Tự - 7",
    "Ngô Gia Tự - 9"
  ];

  const STORAGE_KEYS = {
    LEADERBOARD: "vga_leaderboard_v1",
    PLAYER_NAME: "vga_player_name_v1",
    PLAYER_CLASS: "vga_player_class_v1",
    STUDENT_ID: "vga_student_id_v1",
    SHEET_ROSTER: "vga_sheet_roster_v1",
    PLAYER_AVATAR: "vga_player_avatar_v1",
    DAILY_QUEST: "vga_daily_quest_v1",
    STREAK: "vga_streak_v1",
    MISTAKE_BANK: "vga_mistake_bank_v1",
    SRS: "vga_srs_v1",
    UNIT_PATH: "vga_unit_path_v1",
    ACTIVITY_DONE: "vga_activity_done_v1",
    SYNC_QUEUE: "vga_sync_queue_v1",
    MOCK_8PLUS: "vga_mock_8plus_v1",
    STUDY_TIME: "vga_study_time_v1",
    PUSH_ENABLED: "vga_push_enabled_v1",
    TEACHER_AUTH: "vga_teacher_auth_v3"
  };

  function getActiveCampaignForMonth(monthNum) {
    const m = Number(monthNum);
    if (m === 10) {
      return { enabled: true, id: "hk1-mid", unitSuffix: "mid1", badge: "🔥 ÔN THI GIỮA HK1", subtitle: "Unit 1–3" };
    }
    if (m === 12) {
      return { enabled: true, id: "hk1-final", unitSuffix: "fin1", badge: "🔥 ÔN THI CUỐI HK1", subtitle: "Unit 1–6" };
    }
    if (m === 3) {
      return { enabled: true, id: "hk2-mid", unitSuffix: "mid2", badge: "🔥 ÔN THI GIỮA HK2", subtitle: "Unit 7–9" };
    }
    if (m === 5) {
      return { enabled: true, id: "hk2-final", unitSuffix: "fin2", badge: "🔥 ÔN THI CUỐI HK2", subtitle: "Unit 7–12" };
    }
    return { enabled: false, id: "", unitSuffix: "", badge: "", subtitle: "" };
  }

  function getVietnamMonthNumber() {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh",
        month: "numeric"
      }).formatToParts(new Date());
      const m = Number(parts.find((p) => p.type === "month")?.value);
      return Number.isFinite(m) && m >= 1 && m <= 12 ? m : new Date().getMonth() + 1;
    } catch {
      return new Date().getMonth() + 1;
    }
  }

  const ACTIVE_CAMPAIGN = getActiveCampaignForMonth(getVietnamMonthNumber());

  const CLASS_OPTIONS_BY_GRADE = {
    "6": ["6A", "6B"],
    "7": ["7 (Trảng Dài)", "7/1", "7/3", "7/4"],
    "8": ["8 (Trảng Dài)"],
    "9": ["9A", "9B", "9/2", "9/3", "9/4", "9/5"]
  };
  const ALL_KNOWN_CLASSES = Object.values(CLASS_OPTIONS_BY_GRADE).flat();

  function getGradeFromClassName(className) {
    const clean = String(className || "").trim();
    if (!clean) return null;
    for (const [g, list] of Object.entries(CLASS_OPTIONS_BY_GRADE)) {
      if (list.includes(clean)) return g;
    }
    const m = clean.match(/(?:^|[\s\-–—])([6-9])(?:[a-zA-Z\/(\s]|$)/);
    if (m) return m[1];
    return null;
  }

  function normalizeClassNameDisplay(raw) {
    const clean = String(raw ?? "").trim().replace(/\s+/g, " ");
    if (!clean || clean.toLowerCase() === "null" || clean.toLowerCase() === "undefined") {
      return "";
    }
    return clean;
  }

  function normalizeClassKey(raw) {
    const clean = normalizeClassNameDisplay(raw);
    return clean ? normalizeVietnameseKey(clean) : "";
  }

  function normalizeVietnameseKey(name) {
    if (window.VGASupabase && typeof window.VGASupabase.normalizeVietnameseKey === "function") {
      return window.VGASupabase.normalizeVietnameseKey(name);
    }
    return String(name || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "d")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function parseNameAndClass(fullInput) {
    const fullName = String(fullInput || "").trim().replace(/\s+/g, " ");
    if (!fullName) {
      return { fullName: "", className: null, grade: null };
    }

    // 1. Khớp lớp có địa danh như "7 (Trảng Dài)" hoặc "8 (Trảng Dài)" ở cuối chuỗi
    const parenClassMatch = fullName.match(/(?:\s+|[-–—]\s*)(?:lớp\s*)?([6-9]\s*\([^)]+\))$/i);
    if (parenClassMatch) {
      const clsRaw = parenClassMatch[1].replace(/\s+/g, " ").trim();
      const gradeMatch = clsRaw.match(/^([6-9])/);
      return {
        fullName,
        className: clsRaw,
        grade: gradeMatch ? gradeMatch[1] : null
      };
    }

    // 2. Khớp các dạng lớp chuẩn ở cuối chuỗi: 6A, 6B, 7/1, 7/3, 7/4, 7A, 8, 8A1, 9A, 9/2..9/5...
    const suffixMatch = fullName.match(
      /(?:\s+|[-–—]\s*)(?:lớp\s*)?([6-9](?:\/[0-9]{1,2}|[A-Za-z][0-9]{0,2})?)$/i
    );
    if (suffixMatch) {
      const rawToken = suffixMatch[1].trim();
      const formattedClass = rawToken.replace(/[a-z]+/g, (m) => m.toUpperCase());
      const grade = formattedClass.charAt(0);
      return {
        fullName,
        className: formattedClass,
        grade
      };
    }

    return { fullName, className: null, grade: null };
  }

  function migrateLegacyPlayerNameAndClass(rawName, rawClass) {
    const cleanName = String(rawName || "").trim().replace(/\s+/g, " ");
    const cleanClass = normalizeClassNameDisplay(rawClass);
    if (!cleanName || !cleanClass) {
      return { mergedName: cleanName, migrated: false };
    }
    const nameKey = normalizeVietnameseKey(cleanName);
    const classKey = normalizeVietnameseKey(cleanClass);
    if (nameKey === classKey || nameKey.endsWith(" " + classKey) || nameKey.endsWith("-" + classKey)) {
      return { mergedName: cleanName, migrated: true };
    }
    return { mergedName: `${cleanName} ${cleanClass}`.replace(/\s+/g, " ").trim(), migrated: true };
  }

  function entryMatchesClass(entry, targetClass) {
    const targetKey = normalizeClassKey(targetClass);
    if (!targetKey || targetKey === "all") return true;
    const explicitKey = normalizeClassKey(entry?.class_name);
    if (explicitKey && explicitKey === targetKey) return true;
    const displayName = String(entry?.name || entry?.student_name || "").trim();
    if (!displayName) return false;
    const parsed = parseNameAndClass(displayName);
    if (parsed.className && normalizeClassKey(parsed.className) === targetKey) return true;
    const normName = normalizeVietnameseKey(displayName);
    return normName.endsWith(" " + targetKey);
  }

  function stripClassSuffixFromName(fullName) {
    const clean = String(fullName || "").trim().replace(/\s+/g, " ");
    if (!clean) return "";
    const parsed = parseNameAndClass(clean);
    if (!parsed.className) return clean;
    const escaped = parsed.className.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const stripped = clean
      .replace(new RegExp(`(?:\\s+|[-–—]\\s*)(?:lớp\\s*)?${escaped}$`, "i"), "")
      .trim();
    return stripped || clean;
  }

  function parseRosterPayload(raw) {
    let list = [];
    if (Array.isArray(raw)) {
      list = raw;
    } else if (raw && typeof raw === "object") {
      list = raw.students || raw.rows || raw.data || raw.roster || [];
    }
    if (!Array.isArray(list)) return [];

    const seen = new Set();
    const result = [];
    list.forEach((item, idx) => {
      if (!item || typeof item !== "object") return;
      const name = String(item.name ?? item.ho_ten ?? item.student_name ?? item["Họ và tên"] ?? item["Họ tên"] ?? "")
        .trim()
        .replace(/\s+/g, " ");
      if (!name) return;
      const id = String(item.id ?? item.student_id ?? item.ma_hs ?? item["Mã HS"] ?? `HS${String(idx + 1).padStart(3, "0")}`)
        .trim()
        .toUpperCase();
      const className = normalizeClassNameDisplay(
        item.className ?? item.class_name ?? item.lop ?? item["Lớp"] ?? ""
      );
      const gradeRaw = String(item.grade ?? item.khoi ?? item["Khối"] ?? "").trim();
      const grade = /^[6-9]$/.test(gradeRaw) ? gradeRaw : (getGradeFromClassName(className) || "");
      const note = String(item.note ?? item.ghi_chu ?? item["Ghi chú"] ?? "").trim();
      const statusRaw = normalizeVietnameseKey(
        item.status ?? item.trang_thai ?? item["Trạng thái"] ?? item["Trang thai"] ?? ""
      );
      if (
        statusRaw &&
        (statusRaw.includes("nghi") ||
          statusRaw.includes("inactive") ||
          statusRaw.includes("dropped") ||
          statusRaw.includes("bao luu"))
      ) {
        return;
      }

      const dedupeKey = id || `${normalizeVietnameseKey(name)}|${normalizeClassKey(className)}`;
      if (seen.has(dedupeKey)) return;
      seen.add(dedupeKey);
      result.push({ id, name, grade, className, note });
    });
    return result;
  }

  function getRosterClassList(rosterList) {
    const list = Array.isArray(rosterList) ? rosterList : (state?.rosterStudents || []);
    const seen = new Set();
    const classes = [];
    list.forEach((s) => {
      const c = normalizeClassNameDisplay(s?.className);
      if (c && !seen.has(c)) {
        seen.add(c);
        classes.push(c);
      }
    });
    return classes.length > 0 ? classes : [...DEFAULT_ROSTER_CLASSES];
  }

  function filterRosterByQuery(rosterList, query) {
    const list = Array.isArray(rosterList) ? rosterList : [];
    const q = normalizeVietnameseKey(query);
    if (!q) return [];
    return list
      .filter((s) => {
        const idKey = normalizeVietnameseKey(s.id);
        const nameKey = normalizeVietnameseKey(s.name);
        const clsKey = normalizeVietnameseKey(s.className);
        const noteKey = normalizeVietnameseKey(s.note);
        return idKey.includes(q) || nameKey.includes(q) || clsKey.includes(q) || noteKey.includes(q);
      })
      .slice(0, 15);
  }

  function computeClassControlReport(rosterStudents, lbRows, className) {
    const targetClassKey = normalizeClassKey(className);
    const classStudents = (Array.isArray(rosterStudents) ? rosterStudents : []).filter(
      (s) => s && (!targetClassKey || normalizeClassKey(s.className) === targetClassKey)
    );

    const rows = Array.isArray(lbRows) ? lbRows : [];
    const shortTokenMatch = String(className || "").match(/([6-9](?:\/[0-9]{1,2}|[A-Za-z][0-9]{0,2})?)$/);
    const shortClassKey = shortTokenMatch ? normalizeClassKey(shortTokenMatch[1]) : "";

    const practicedMap = new Map();
    rows.forEach((r) => {
      if (!r) return;
      const rawName = String(r.student_name || r.name || "").trim();
      if (!rawName) return;
      const strippedKey = normalizeVietnameseKey(stripClassSuffixFromName(rawName));
      const fullKey = normalizeVietnameseKey(rawName);
      const rowClassKey = normalizeClassKey(r.class_name || parseNameAndClass(rawName).className);
      const rowGrade = String(r.grade || "").trim();
      const rec = {
        rawName,
        strippedKey,
        fullKey,
        rowClassKey,
        rowGrade,
        mode: String(r.mode || ""),
        accuracy: Number.isFinite(Number(r.accuracy)) ? Number(r.accuracy) : null,
        score: Math.round(Number(r.score) || 0)
      };
      if (!practicedMap.has(strippedKey)) practicedMap.set(strippedKey, []);
      practicedMap.get(strippedKey).push(rec);
    });

    const doneStudents = [];
    const missingStudents = [];

    classStudents.forEach((stu) => {
      const sNameKey = normalizeVietnameseKey(stu.name);
      const sClassKey = normalizeClassKey(stu.className);
      const sGrade = String(stu.grade || getGradeFromClassName(stu.className) || "");
      const candidates = practicedMap.get(sNameKey) || [];
      const matchedList = candidates.filter((c) => {
        if (c.rowGrade && sGrade && c.rowGrade !== sGrade) return false;
        if (!c.rowClassKey) return true; // Bản ghi cũ chưa có class_name
        if (c.rowClassKey === sClassKey) return true;
        if (shortClassKey && c.rowClassKey === shortClassKey) return true;
        return false;
      });
      if (matchedList.length > 0) {
        const bestScore = Math.max(...matchedList.map((m) => m.score));
        const modeStats = {};
        matchedList.forEach((m) => {
          if (!m.mode || m.accuracy === null) return;
          if (!modeStats[m.mode]) modeStats[m.mode] = { sum: 0, count: 0 };
          modeStats[m.mode].sum += m.accuracy;
          modeStats[m.mode].count += 1;
        });
        let weakSkill = "";
        let lowestAcc = 50;
        const skillLabels = {
          listening: "Nghe",
          reading: "Đọc",
          "grammar-pro": "Tự luận",
          "grammar-ninja": "Ngữ pháp",
          "mock-exam": "Thi thử"
        };
        Object.keys(modeStats).forEach((mKey) => {
          const avg = Math.round(modeStats[mKey].sum / modeStats[mKey].count);
          if (avg < lowestAcc && skillLabels[mKey]) {
            lowestAcc = avg;
            weakSkill = `${skillLabels[mKey]} ${avg}%`;
          }
        });
        doneStudents.push({ ...stu, bestScore, attempts: matchedList.length, weakSkill });
      } else {
        missingStudents.push(stu);
      }
    });

    const total = classStudents.length;
    const doneCount = doneStudents.length;
    const missingCount = missingStudents.length;
    const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    return {
      className: String(className || ""),
      total,
      doneCount,
      missingCount,
      percent,
      doneStudents,
      missingStudents
    };
  }

  function buildRosterZaloReminderMessage(report, { periodLabel = "Hôm nay", todayKey = getVietnamDateKey() } = {}) {
    const ddmm = `${todayKey.slice(8, 10)}/${todayKey.slice(5, 7)}`;
    const lines = [
      `📋 BÁO CÁO LUYỆN TẬP — ${String(report.className || "LỚP").toUpperCase()} (${periodLabel} • ${ddmm})`,
      `📊 Tiến độ: ${report.doneCount}/${report.total} em (${report.percent}%)`,
      ""
    ];

    lines.push(`🌟 Tuyên dương đã luyện (${report.doneCount} em):`);
    if (report.doneStudents.length === 0) {
      lines.push("• (Chưa có học sinh nào hoàn thành)");
    } else {
      report.doneStudents.forEach((s, i) => {
        lines.push(`${i + 1}. ${s.name}${s.note ? ` (${s.note})` : ""}`);
      });
    }

    lines.push("");
    lines.push(`⏰ Nhắc các em chưa luyện (${report.missingCount} em):`);
    if (report.missingStudents.length === 0) {
      lines.push("• Tuyệt vời! 100% cả lớp đã hoàn thành bài luyện tập! 🎉");
    } else {
      report.missingStudents.forEach((s, i) => {
        lines.push(`${i + 1}. ${s.name}${s.note ? ` (${s.note})` : ""}`);
      });
      lines.push("👉 Các em tranh thủ vào app làm ít nhất 1 bài hôm nay để giữ chuỗi nhé!");
    }

    return lines.join("\n");
  }

  function isValidRosterApiUrl(url) {
    const s = String(url || "").trim();
    return /^https?:\/\/.+/i.test(s) && !s.includes("[DÁN_LINK");
  }

  function readOfflineSyncQueue() {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.SYNC_QUEUE);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function enqueueOfflineSync(kind, payload) {
    try {
      const q = readOfflineSyncQueue();
      q.push({ kind, payload, queuedAt: Date.now() });
      // Giữ tối đa 40 bản ghi chờ để tránh đầy localStorage
      const trimmed = q.slice(-40);
      safeStorageSet(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(trimmed));
    } catch {
      // ignore
    }
  }

  let isFlushingSyncQueue = false;
  async function flushOfflineSyncQueue() {
    if (isFlushingSyncQueue) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    const queue = readOfflineSyncQueue();
    if (!queue.length) return;
    isFlushingSyncQueue = true;
    const remaining = [];
    const sb = window.VGASupabase;

    try {
      for (const item of queue) {
        try {
          if (item.kind === "leaderboard" && sb && typeof sb.submitLeaderboardEntry === "function") {
            const res = await sb.submitLeaderboardEntry(item.payload);
            if (!res || res.ok === false) remaining.push(item);
          } else if (item.kind === "sheet_log") {
            const r = await postPracticeLogToSheet(item.payload, { skipEnqueue: true });
            if (!r || !r.ok) remaining.push(item);
          } else if (item.kind === "streak" && sb && typeof sb.upsertStudentStreak === "function") {
            const res = await sb.upsertStudentStreak(item.payload);
            if (!res || res.ok === false) remaining.push(item);
          }
        } catch {
          remaining.push(item);
        }
      }
      safeStorageSet(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(remaining));
    } finally {
      isFlushingSyncQueue = false;
    }
  }

  async function postPracticeLogToSheet(
    {
      student_id,
      student_name,
      grade,
      class_name,
      unit,
      mode,
      score,
      total,
      streak
    },
    { skipEnqueue = false } = {}
  ) {
    if (!isValidRosterApiUrl(ROSTER_SHEET_API_URL)) return { ok: false, skipped: true };
    const payload = {
      student_id: String(student_id || "").trim(),
      student_name: String(student_name || "").trim(),
      grade: String(grade || "").trim(),
      class_name: String(class_name || "").trim(),
      unit: String(unit || "").trim(),
      mode: String(mode || "").trim(),
      score: Math.round(Number(score) || 0),
      total: Math.round(Number(total) || 0),
      streak: Math.max(0, Math.round(Number(streak) || 0))
    };
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      if (!skipEnqueue) enqueueOfflineSync("sheet_log", payload);
      return { ok: false, offline: true };
    }
    try {
      await fetch(ROSTER_SHEET_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      return { ok: true };
    } catch {
      if (!skipEnqueue) enqueueOfflineSync("sheet_log", payload);
      return { ok: false };
    }
  }

  const GRAMMAR_NINJA_ROUND_LIMIT = 15;
  const SENTENCE_BUILDER_ROUND_LIMIT = 15;
  const COMPREHENSIVE_ROUND_LIMIT = 20;
  const MIXED_LESSON_STAGE_LIMIT = 3;
  const SRS_BOX_INTERVALS = [1, 3, 7, 14, 30];
  const MAX_SMART_REVIEW_ITEMS = 12;

  const COMPREHENSIVE_REVIEW_SPECS = [
    { suffix: "mid1", replacesReview: "r1", title: "🎯 Ôn tập Giữa HK1 (Unit 1–3)", unitNums: [1, 2, 3], reviewNums: [1] },
    { suffix: "fin1", replacesReview: "r2", title: "🎯 Ôn tập Cuối HK1 (Unit 1–6)", unitNums: [1, 2, 3, 4, 5, 6], reviewNums: [1, 2] },
    { suffix: "mid2", replacesReview: "r3", title: "🎯 Ôn tập Giữa HK2 (Unit 7–9)", unitNums: [7, 8, 9], reviewNums: [3] },
    { suffix: "fin2", replacesReview: "r4", title: "🎯 Ôn tập Cuối HK2 (Unit 7–12)", unitNums: [7, 8, 9, 10, 11, 12], reviewNums: [3, 4] }
  ];

  const ORIGINAL_AVATARS_12 = ["🦁", "🦊", "🐼", "🐯", "🐱", "🐶", "🐸", "🦄", "🦖", "🦉", "🚀", "⭐"];
  const AVATAR_CATEGORIES = [
    {
      id: "animals",
      label: "Động vật",
      icons: [
        "🦁", "🦊", "🐼", "🐯", "🐱", "🐶", "🐸", "🦄", "🦖", "🦉",
        "🐨", "🐻", "🐰", "🐹", "🐭", "🐷", "🐮", "🐵", "🐔", "🐧",
        "🐦", "🐤", "🦆", "🦅", "🐺", "🐗", "🐴", "🐝", "🦋", "🐢",
        "🐙", "🐬", "🐳", "🦈", "🐊", "🐘", "🦒", "🦘"
      ]
    },
    {
      id: "study",
      label: "Học tập",
      icons: [
        "🚀", "⭐", "🎓", "📚", "✏️", "🎨", "🎭", "🎮", "🕹️", "🎧",
        "🎸", "🎹", "🏆", "🥇", "🎯", "💡", "🔬", "🔭", "🤖", "🛸",
        "🌍", "🌙"
      ]
    },
    {
      id: "sports",
      label: "Thể thao",
      icons: [
        "⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏓", "🏸", "🥊", "🛹",
        "🚴", "🏊", "⚡", "🔥"
      ]
    },
    {
      id: "food",
      label: "Ẩm thực",
      icons: [
        "🍎", "🍓", "🍉", "🍑", "🍍", "🥑", "🍕", "🍔", "🍟", "🍩",
        "🍪", "🍦", "🧋", "🌻", "🍀", "🌈"
      ]
    },
    {
      id: "cool",
      label: "Ngầu",
      icons: [
        "😎", "🤓", "🥳", "🤩", "😇", "🤠", "🥷", "🦸", "👑", "💎"
      ]
    }
  ];
  const AVATAR_CHOICES = [
    ...ORIGINAL_AVATARS_12,
    ...AVATAR_CATEGORIES.flatMap((cat) => cat.icons).filter((icon) => !ORIGINAL_AVATARS_12.includes(icon))
  ];
  const AVATARS = AVATAR_CHOICES;
  const DEFAULT_AVATAR = "🦁";

  function getAvatarUnlockRequirement(icon) {
    if (!icon || ORIGINAL_AVATARS_12.includes(icon)) return 0;
    const sports = AVATAR_CATEGORIES.find((c) => c.id === "sports")?.icons || [];
    const food = AVATAR_CATEGORIES.find((c) => c.id === "food")?.icons || [];
    if (sports.includes(icon) || food.includes(icon)) return 3;
    return 7;
  }

  function isAvatarUnlocked(icon, streakState, currentSelectedAvatar = "") {
    if (!icon) return false;
    if (icon === currentSelectedAvatar) return true;
    const req = getAvatarUnlockRequirement(icon);
    if (req <= 0) return true;
    const maxStreak = Math.max(
      Number(streakState?.current_streak || 0),
      Number(streakState?.best_streak || 0)
    );
    return maxStreak >= req;
  }

  function hasMock8PlusBadge() {
    return safeStorageGet(STORAGE_KEYS.MOCK_8PLUS) === "1";
  }

  function markMock8PlusBadge() {
    safeStorageSet(STORAGE_KEYS.MOCK_8PLUS, "1");
  }

  const MODE_META = {
    "mixed-lesson": {
      name: "Kiểm tra Unit",
      shortName: "KT Unit",
      badgeClass: "bg-teal-100 text-teal-800"
    },
    "listening": {
      name: "Luyện nghe hiểu",
      shortName: "Nghe hiểu",
      badgeClass: "bg-sky-100 text-sky-700"
    },
    "reading": {
      name: "Luyện đọc hiểu",
      shortName: "Đọc hiểu",
      badgeClass: "bg-teal-100 text-teal-800"
    },
    "grammar-pro": {
      name: "Tự luận Ngữ pháp",
      shortName: "Tự luận NP",
      badgeClass: "bg-violet-100 text-violet-800"
    },
    "mock-exam": {
      name: "Thi thử 45 phút",
      shortName: "Thi thử 45p",
      badgeClass: "bg-purple-100 text-purple-800"
    },
    "speed-match": {
      name: "Speed Match",
      shortName: "Nối từ siêu tốc",
      badgeClass: "bg-emerald-100 text-emerald-700"
    },
    "audio-spelling": {
      name: "Nghe & Ghép từ",
      shortName: "Audio Spelling",
      badgeClass: "bg-fuchsia-100 text-fuchsia-700"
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
  const HINT_WORD_COST = 20;
  const TIMED_BASE_POINTS = 100;

  function formatStopwatch(totalSeconds) {
    const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function formatDateTimeVN(value) {
    if (!value) return "--";
    const dt = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(dt.getTime())) return "--";
    const d = String(dt.getDate()).padStart(2, "0");
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const y = dt.getFullYear();
    const hh = String(dt.getHours()).padStart(2, "0");
    const mm = String(dt.getMinutes()).padStart(2, "0");
    return `${d}/${m}/${y} ${hh}:${mm}`;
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

  function normalizeStudentName(raw) {
    const collapsed = String(raw || "").trim().replace(/\s+/g, " ");
    if (!collapsed) return "";
    return collapsed
      .split(" ")
      .map((tok) => {
        if (/\d/.test(tok)) {
          return tok.toLocaleUpperCase("vi-VN");
        }
        return tok
          .split("-")
          .map((seg) => {
            if (!seg) return "";
            return seg.charAt(0).toLocaleUpperCase("vi-VN") + seg.slice(1).toLocaleLowerCase("vi-VN");
          })
          .join("-");
      })
      .join(" ");
  }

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

  // Chia câu thành cụm ngắn 1–2 từ cho học sinh dễ ghép, giữ nguyên chữ hoa đầu câu & dấu câu cuối
  function splitIntoMeaningfulChunks(sentence) {
    const clean = String(sentence || "").trim().replace(/\s+/g, " ");
    if (!clean) return [];

    const allWords = clean.split(" ").filter(Boolean);
    if (allWords.length <= 2) return allWords;

    const rawClauses = clean.split(/([,;]\s+)/);
    const clauses = [];
    for (let i = 0; i < rawClauses.length; i += 2) {
      const text = rawClauses[i] || "";
      const punct = rawClauses[i + 1] ? rawClauses[i + 1].trim() : "";
      const piece = `${text}${punct}`.trim();
      if (piece) clauses.push(piece);
    }

    const chunks = [];
    const targetClauses = clauses.length > 0 ? clauses : [clean];
    targetClauses.forEach((clause) => {
      const words = clause.split(" ").filter(Boolean);
      for (let i = 0; i < words.length; i += 2) {
        chunks.push(words.slice(i, i + 2).join(" "));
      }
    });

    if (chunks.length < 2 && allWords.length >= 2) {
      return [allWords[0], allWords.slice(1).join(" ")];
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

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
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
            example: String(v.example || "").trim(),
            audio: String(v.audio || "").trim()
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
    "upload-cloud": `<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/>`,
    "file-spreadsheet": `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>`,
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
    split: `<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>`,
    search: `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
    "alert-triangle": `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
    headphones: `<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>`,
    keyboard: `<rect width="20" height="16" x="2" y="4" rx="2" ry="2"/><path d="M6 8h.001M10 8h.001M14 8h.001M18 8h.001M8 12h.001M12 12h.001M16 12h.001M7 16h10"/>`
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
      const step = Math.min(Math.max(0, (Number(streak) || 1) - 1), 7);
      const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
      const root = scale[step];
      this._playTone(root, 0, 0.11, "triangle", 0.14);
      this._playTone(root * 1.25, 0.065, 0.13, "sine", 0.13);
      this._playTone(root * 1.5, 0.13, 0.22, "triangle", 0.15);
    }

    playWrong() {
      const ctx = this._ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.exponentialRampToValueAtTime(195, now + 0.26);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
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
    constructor(enabled = true) {
      this.accent = "en-US";
      this.enabled = enabled;
      this.voices = [];
      this._speakTimer = null;
      this._playSeq = 0;
      this._wordAudioMap = new Map();
      this._audioUnlocked = false;
      this._audio = typeof Audio === "function" ? new Audio() : null;
      if (this._audio) {
        this._audio.preload = "auto";
      }
      this._loadVoices();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
      }
    }

    _normalizeWordKey(word) {
      return String(word || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    }

    indexVocabularyAudio(appData) {
      this._wordAudioMap.clear();
      const grades = appData && appData.grades ? Object.values(appData.grades) : [];
      grades.forEach((g) => {
        const units = Array.isArray(g?.units) ? g.units : [];
        units.forEach((u) => {
          const vocab = Array.isArray(u?.vocab) ? u.vocab : [];
          vocab.forEach((v) => {
            const key = this._normalizeWordKey(v?.word);
            const audio = String(v?.audio || "").trim();
            if (key && audio && !this._wordAudioMap.has(key)) {
              this._wordAudioMap.set(key, audio);
            }
          });
        });
      });
    }

    _loadVoices() {
      if (!("speechSynthesis" in window)) return;
      try {
        this.voices = window.speechSynthesis.getVoices() || [];
      } catch {
        this.voices = [];
      }
    }

    _pickBestUsMaleVoice() {
      if (!this.voices.length) this._loadVoices();
      const usVoices = this.voices.filter((v) => String(v.lang || "").replace("_", "-").toLowerCase().startsWith("en-us"));
      const pool = usVoices.length
        ? usVoices
        : this.voices.filter((v) => String(v.lang || "").toLowerCase().startsWith("en"));

      if (!pool.length) return null;

      const scoreVoice = (v) => {
        const name = String(v.name || "");
        let score = 0;
        if (String(v.lang || "").replace("_", "-").toLowerCase() === "en-us") score += 20;
        if (/^(Alex|Aaron|Matthew|Guy)\b/i.test(name) || /\b(Alex|Aaron|Matthew|Guy)\b/i.test(name)) score += 100;
        else if (/\b(Andrew|Brian|Christopher|Eric|Roger|Steffan|Davis|Brandon|Tony|Evan|Nathan)\b/i.test(name)) score += 85;
        else if (/Google US English|Microsoft David|Microsoft Mark|\b(Fred|Tom|Male)\b/i.test(name)) score += 65;

        if (/Enhanced|Premium|Natural|Online/i.test(name)) score += 25;
        if (/Samantha|Victoria|Jenny|Aria|Zira|Karen|Moira|Tessa|Serena|Female/i.test(name)) score -= 80;
        return score;
      };

      return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || null;
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
      if (!this.enabled) {
        this.stop();
      }
    }

    unlock() {
      this._loadVoices();
      if (this._audio && !this._audioUnlocked) {
        this._audioUnlocked = true;
      }
      if (!("speechSynthesis" in window)) return;
      try {
        const synth = window.speechSynthesis;
        if (synth.paused) synth.resume();
      } catch {
        // Ignore WebView restrictions
      }
    }

    _finishActiveCallback() {
      if (typeof this._activeOnEnd === "function") {
        const cb = this._activeOnEnd;
        this._activeOnEnd = null;
        try {
          cb();
        } catch {
          // Ignore UI callback error
        }
      }
    }

    _speakWithSynthesis(cleaned, seq, onStart = null, onEnd = null) {
      if (!this.enabled || !cleaned || !("speechSynthesis" in window)) {
        if (typeof onEnd === "function") onEnd();
        return;
      }
      const synth = window.speechSynthesis;
      try {
        synth.cancel();
      } catch {
        // Ignore
      }

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = "en-US";
      utterance.rate = 0.92;
      utterance.pitch = 0.96;

      const preferredVoice = this._pickBestUsMaleVoice();
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      this._activeOnEnd = onEnd;
      utterance.onstart = () => {
        if (this._playSeq === seq && typeof onStart === "function") onStart();
      };
      utterance.onend = () => {
        if (this._playSeq === seq) this._finishActiveCallback();
      };
      utterance.onerror = () => {
        if (this._playSeq === seq) this._finishActiveCallback();
      };

      try {
        if (synth.paused) synth.resume();
        if (typeof onStart === "function") onStart();
        synth.speak(utterance);
      } catch {
        this._finishActiveCallback();
      }
    }

    speak(text, { audioUrl = "", userInitiated = false, immediate = false, onStart = null, onEnd = null } = {}) {
      if (!this.enabled || !text) {
        if (typeof onEnd === "function") onEnd();
        return;
      }

      const cleaned = String(text).replace(/_{2,}/g, "blank").trim();
      if (!cleaned) {
        if (typeof onEnd === "function") onEnd();
        return;
      }

      if (this._speakTimer) {
        clearTimeout(this._speakTimer);
        this._speakTimer = null;
      }

      this._finishActiveCallback();
      const seq = ++this._playSeq;
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }

      const resolvedAudio = String(audioUrl || "").trim() || this._wordAudioMap.get(this._normalizeWordKey(cleaned)) || "";

      if (resolvedAudio && this._audio) {
        try {
          const audio = this._audio;
          audio.pause();
          audio.onended = () => {
            if (this._playSeq === seq) this._finishActiveCallback();
          };
          audio.onerror = () => {
            if (this._playSeq !== seq) return;
            this._speakWithSynthesis(cleaned, seq, onStart, onEnd);
          };
          this._activeOnEnd = onEnd;
          audio.src = resolvedAudio;
          audio.currentTime = 0;
          if (typeof onStart === "function") onStart();
          const playPromise = audio.play();
          this._audioUnlocked = true;
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch((err) => {
              if (this._playSeq !== seq) return;
              if (err && err.name === "AbortError") {
                this._finishActiveCallback();
                return;
              }
              this._speakWithSynthesis(cleaned, seq, onStart, onEnd);
            });
          }
          return;
        } catch {
          // Fallback to Web Speech below
        }
      } else if (this._audio) {
        try {
          this._audio.pause();
        } catch {
          // Ignore
        }
      }

      if (immediate || userInitiated) {
        this._speakWithSynthesis(cleaned, seq, onStart, onEnd);
      } else {
        this._speakTimer = setTimeout(() => {
          this._speakTimer = null;
          if (this._playSeq === seq) {
            this._speakWithSynthesis(cleaned, seq, onStart, onEnd);
          }
        }, 40);
      }
    }

    stop() {
      this._playSeq += 1;
      this._finishActiveCallback();
      if (this._speakTimer) {
        clearTimeout(this._speakTimer);
        this._speakTimer = null;
      }
      if (this._audio) {
        try {
          this._audio.onended = null;
          this._audio.onerror = null;
          this._audio.pause();
          this._audio.currentTime = 0;
        } catch {
          // Ignore
        }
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
   * 4. STORAGE (TEACHER AUTH PIN CỐ ĐỊNH, LEADERBOARD STORE)
   * -------------------------------------------------------------------------- */
  class TeacherAuthStore {
    _read() {
      try {
        const raw = safeStorageGet(STORAGE_KEYS.TEACHER_AUTH);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
          failCount: Number.isFinite(parsed.failCount) ? parsed.failCount : 0,
          lockUntil: Number.isFinite(parsed.lockUntil) ? parsed.lockUntil : 0
        };
      } catch {
        return { failCount: 0, lockUntil: 0 };
      }
    }

    _write(data) {
      return safeStorageSet(STORAGE_KEYS.TEACHER_AUTH, JSON.stringify(data));
    }

    getLockRemainingSec() {
      const auth = this._read();
      const diff = auth.lockUntil - Date.now();
      return diff > 0 ? Math.ceil(diff / 1000) : 0;
    }

    resetFailures() {
      this._write({ failCount: 0, lockUntil: 0 });
    }

    recordFailure() {
      const auth = this._read();
      const now = Date.now();
      const nextFail = auth.failCount + 1;
      let lockUntil = 0;
      if (nextFail >= MAX_PIN_ATTEMPTS) {
        lockUntil = now + PIN_LOCKOUT_MS;
      }
      this._write({ failCount: nextFail, lockUntil });
      if (lockUntil > 0) {
        return { locked: true, remainingSec: Math.ceil(PIN_LOCKOUT_MS / 1000) };
      }
      return { locked: false, attemptsLeft: MAX_PIN_ATTEMPTS - nextFail };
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
      const durA = Number.isFinite(a.durationSec) ? a.durationSec : 999999;
      const durB = Number.isFinite(b.durationSec) ? b.durationSec : 999999;
      if (durA !== durB) return durA - durB; // Bằng điểm thì ưu tiên thời gian ngắn hơn
      if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
      return (b.createdAt || 0) - (a.createdAt || 0);
    }

    _normalizeName(name) {
      return String(name || "")
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
    }

    _cleanDisplayName(name) {
      return String(name || "")
        .trim()
        .replace(/\s+/g, " ");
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

    getFiltered({ grade, unitId = "all", mode = "all", limit = null, sinceMs = null } = {}) {
      const hasSince = Number.isFinite(Number(sinceMs)) && Number(sinceMs) > 0;
      const filtered = this.getByGrade(grade).filter((e) => {
        if (unitId && unitId !== "all" && String(e.unitId || "") !== String(unitId)) return false;
        if (mode && mode !== "all" && String(e.mode || "") !== String(mode)) return false;
        if (hasSince && Number(e.createdAt || 0) < Number(sinceMs)) return false;
        return true;
      });

      const bestByStudent = new Map();
      filtered.forEach((rawItem) => {
        const displayName = this._cleanDisplayName(rawItem.name) || "Ẩn danh";
        const key = this._normalizeName(displayName);
        if (!key) return;
        const item = displayName === rawItem.name ? rawItem : { ...rawItem, name: displayName };
        const prev = bestByStudent.get(key);
        if (!prev || this._compareEntries(item, prev) < 0) {
          bestByStudent.set(key, item);
        }
      });

      const sorted = Array.from(bestByStudent.values()).sort((a, b) => this._compareEntries(a, b));
      const hasPositiveLimit = Number.isFinite(Number(limit)) && Number(limit) > 0;
      return hasPositiveLimit ? sorted.slice(0, Math.min(1000, Number(limit))) : sorted;
    }

    getRawFiltered({ grade = "all", unitId = "all", mode = "all", sinceMs = null } = {}) {
      const all = this._readAll();
      const grades = grade && grade !== "all" ? [String(grade)] : Object.keys(all);
      const rawRows = [];
      const hasSince = Number.isFinite(Number(sinceMs)) && Number(sinceMs) > 0;

      grades.forEach((g) => {
        const list = Array.isArray(all[g]) ? all[g] : [];
        list.forEach((e) => {
          if (!this._isValidEntry(e)) return;
          if (unitId && unitId !== "all" && String(e.unitId || "") !== String(unitId)) return;
          if (mode && mode !== "all" && String(e.mode || "") !== String(mode)) return;
          if (hasSince && Number(e.createdAt || 0) < Number(sinceMs)) return;
          rawRows.push({
            id: e.id,
            student_name: this._cleanDisplayName(e.name) || "Ẩn danh",
            avatar: String(e.avatar || "").trim() || "🎓",
            grade: String(e.grade || g),
            unit: String(e.unitId || ""),
            mode: String(e.mode || ""),
            score: Math.round(Number(e.score) || 0),
            accuracy: Math.max(0, Math.min(100, Math.round(Number(e.accuracy) || 0))),
            time_seconds: Number.isFinite(Number(e.durationSec)) ? Math.max(0, Math.round(Number(e.durationSec))) : null,
            created_at: e.createdAt ? new Date(e.createdAt).toISOString() : null,
            source: "local"
          });
        });
      });

      rawRows.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const durA = Number.isFinite(a.time_seconds) ? a.time_seconds : 999999;
        const durB = Number.isFinite(b.time_seconds) ? b.time_seconds : 999999;
        if (durA !== durB) return durA - durB;
        const tA = a.created_at ? Date.parse(a.created_at) || 0 : 0;
        const tB = b.created_at ? Date.parse(b.created_at) || 0 : 0;
        return tB - tA;
      });
      return rawRows;
    }

    removeByIds(ids) {
      const idSet = new Set();
      (Array.isArray(ids) ? ids : [ids]).forEach((item) => {
        if (item == null) return;
        const s = String(item).trim();
        if (!s) return;
        idSet.add(s);
        if (s.startsWith("sb-")) idSet.add(s.slice(3));
        else idSet.add(`sb-${s}`);
      });
      if (idSet.size === 0) return { ok: true };

      const all = this._readAll();
      Object.keys(all).forEach((g) => {
        const list = Array.isArray(all[g]) ? all[g] : [];
        all[g] = list.filter((e) => e && !idSet.has(String(e.id || "")));
      });
      return this._writeAll(all);
    }

    removeById(id) {
      return this.removeByIds([id]);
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
            mode: rawEntry?.mode || "all"
          })
        };
      }

      const cleanEntry = {
        ...rawEntry,
        name: this._cleanDisplayName(rawEntry.name) || "Ẩn danh"
      };
      const entry = {
        ...cleanEntry,
        sig: this._computeSignature(cleanEntry)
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

      all[entry.grade] = currentList.slice(0, 1000);
      const saveRes = this._writeAll(all);
      return {
        ok: saveRes.ok,
        error: saveRes.error,
        skippedZero: false,
        isNewRecord,
        list: this.getFiltered({
          grade: entry.grade,
          unitId: entry.unitId || "all",
          mode: entry.mode || "all"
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

  function normalizeBuiltinAppData() {
    Object.keys(window.APP_DATA.grades).forEach((g) => {
      const rawUnits = Array.isArray(window.APP_DATA.grades[g].units) ? window.APP_DATA.grades[g].units : [];
      window.APP_DATA.grades[g].units = rawUnits.map((u) => sanitizeUnit(u)).filter(Boolean);
    });
    if (typeof speech !== "undefined" && typeof speech.indexVocabularyAudio === "function") {
      speech.indexVocabularyAudio(window.APP_DATA);
    }
  }

  /* --------------------------------------------------------------------------
   * 5. TRẠNG THÁI ỨNG DỤNG, DOM, DIALOG MANAGER & TOAST
   * -------------------------------------------------------------------------- */
  const sound = new SoundEngine(true);
  const speech = new SpeechEngine(true);
  const teacherAuth = new TeacherAuthStore();
  const leaderboard = new LeaderboardStore();

  class SRSStore {
    _readAll() {
      try {
        const raw = safeStorageGet(STORAGE_KEYS.SRS);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
          version: 1,
          migratedMistakeBank: Boolean(parsed.migratedMistakeBank),
          grades: parsed.grades && typeof parsed.grades === "object" ? parsed.grades : {}
        };
      } catch {
        return { version: 1, migratedMistakeBank: false, grades: {} };
      }
    }

    _writeAll(data) {
      return safeStorageSet(STORAGE_KEYS.SRS, JSON.stringify(data));
    }

    _entityKey(bucket, obj) {
      if (!obj) return "";
      if (obj.id) return String(obj.id);
      if (bucket === "vocab") return `w:${String(obj.word || "").trim().toLowerCase()}`;
      if (bucket === "grammar") return `g:${String(obj.question || "").trim().toLowerCase()}`;
      return `s:${String(obj.sentence || "").trim().toLowerCase()}`;
    }

    _ensureBucket(data, grade, bucket) {
      const gKey = String(grade);
      if (!data.grades[gKey] || typeof data.grades[gKey] !== "object") {
        data.grades[gKey] = { vocab: {}, grammar: {}, sentences: {} };
      }
      if (!data.grades[gKey][bucket] || typeof data.grades[gKey][bucket] !== "object") {
        data.grades[gKey][bucket] = {};
      }
      return data.grades[gKey][bucket];
    }

    migrateFromMistakeBankIfNeeded() {
      const data = this._readAll();
      if (data.migratedMistakeBank) return false;
      const todayKey = getVietnamDateKey();
      let migratedAny = false;
      try {
        const rawMb = safeStorageGet(STORAGE_KEYS.MISTAKE_BANK);
        const mb = rawMb ? JSON.parse(rawMb) : null;
        if (mb && typeof mb === "object") {
          Object.keys(mb).forEach((gKey) => {
            const gBucket = mb[gKey];
            if (!gBucket || typeof gBucket !== "object") return;
            ["vocab", "grammar", "sentences"].forEach((bucket) => {
              const arr = Array.isArray(gBucket[bucket]) ? gBucket[bucket] : [];
              if (!arr.length) return;
              const target = this._ensureBucket(data, gKey, bucket);
              arr.forEach((item) => {
                const k = this._entityKey(bucket, item);
                if (!k || target[k]) return;
                target[k] = {
                  box: 0,
                  nextReview: todayKey,
                  lastReviewed: "",
                  promotedDate: "",
                  lapses: 1
                };
                migratedAny = true;
              });
            });
          });
        }
      } catch {
        // ignore migration parse error
      }
      data.migratedMistakeBank = true;
      this._writeAll(data);
      return migratedAny;
    }

    getRecord(grade, bucket, objOrKey) {
      const key = typeof objOrKey === "string" ? objOrKey : this._entityKey(bucket, objOrKey);
      if (!key) return null;
      const data = this._readAll();
      const map = data.grades?.[String(grade)]?.[bucket];
      return map && map[key] ? map[key] : null;
    }

    recordCorrect(grade, bucket, obj, { isRetry = false, isSmartReview = false, wasMissedInSession = false } = {}) {
      if (!grade || !bucket || !obj) return null;
      const key = this._entityKey(bucket, obj);
      if (!key) return null;

      const todayKey = getVietnamDateKey();
      const data = this._readAll();
      const map = this._ensureBucket(data, grade, bucket);
      const rec = map[key] || null;

      if (isRetry || wasMissedInSession) {
        if (isSmartReview && rec) {
          rec.nextReview = addDaysToDateKey(todayKey, 1);
          rec.lastReviewed = todayKey;
          map[key] = rec;
          this._writeAll(data);
        }
        return rec;
      }

      if (rec && rec.promotedDate === todayKey) {
        rec.lastReviewed = todayKey;
        map[key] = rec;
        this._writeAll(data);
        return rec;
      }

      const nextBox = rec ? Math.min(4, Number(rec.box || 0) + 1) : 1;
      const days = SRS_BOX_INTERVALS[nextBox] || 1;
      const nextRec = {
        box: nextBox,
        nextReview: addDaysToDateKey(todayKey, days),
        lastReviewed: todayKey,
        promotedDate: todayKey,
        lapses: rec ? Number(rec.lapses || 0) : 0
      };
      map[key] = nextRec;
      this._writeAll(data);
      return nextRec;
    }

    recordWrong(grade, bucket, obj) {
      if (!grade || !bucket || !obj) return null;
      const key = this._entityKey(bucket, obj);
      if (!key) return null;

      const todayKey = getVietnamDateKey();
      const data = this._readAll();
      const map = this._ensureBucket(data, grade, bucket);
      const prev = map[key] || null;
      const nextRec = {
        box: 0,
        nextReview: todayKey,
        lastReviewed: todayKey,
        promotedDate: "",
        lapses: (prev ? Number(prev.lapses || 0) : 0) + 1
      };
      map[key] = nextRec;
      this._writeAll(data);
      return nextRec;
    }

    resolveCanonicalMap(grade, bucket) {
      const map = new Map();
      if (bucket === "grammar_pro") {
        const prefix = `g${String(grade)}-u`;
        const allGp = window.GRAMMAR_PRO_DATA || {};
        Object.keys(allGp).forEach((uId) => {
          if (!uId.startsWith(prefix)) return;
          const items = Array.isArray(allGp[uId]?.items) ? allGp[uId].items : [];
          items.forEach((item) => {
            const k = this._entityKey(bucket, item);
            if (k && !map.has(k)) map.set(k, item);
          });
        });
        return map;
      }
      const units = window.APP_DATA?.grades?.[String(grade)]?.units || [];
      units.forEach((u) => {
        const list = Array.isArray(u?.[bucket]) ? u[bucket] : [];
        list.forEach((item) => {
          const k = this._entityKey(bucket, item);
          if (k && !map.has(k)) map.set(k, item);
        });
      });
      // Nạp thêm các từ ngoài SGK đã lưu từ Quick Dict (vga_dict_cache_v1) cho bucket vocab
      if (bucket === "vocab") {
        try {
          const rawDict = safeStorageGet("vga_dict_cache_v1");
          const dictCache = rawDict ? JSON.parse(rawDict) : null;
          if (dictCache && typeof dictCache === "object") {
            Object.keys(dictCache).forEach((wKey) => {
              const entry = dictCache[wKey];
              if (!entry || !entry.meaning) return;
              const idKey = `dict:${wKey}`;
              if (!map.has(idKey)) {
                map.set(idKey, {
                  id: idKey,
                  word: entry.word || wKey,
                  meaning: entry.meaning,
                  ipa: entry.ipa || "",
                  example: ""
                });
              }
            });
          }
        } catch {
          // ignore dict cache parse error
        }
      }
      return map;
    }

    getDueItems(grade, bucket, cap = MAX_SMART_REVIEW_ITEMS) {
      const todayKey = getVietnamDateKey();
      const data = this._readAll();
      const recMap = data.grades?.[String(grade)]?.[bucket] || {};
      const canonical = this.resolveCanonicalMap(grade, bucket);
      const due = [];

      Object.keys(recMap).forEach((k) => {
        const rec = recMap[k];
        if (!rec || !rec.nextReview || rec.nextReview > todayKey) return;
        const item = canonical.get(k);
        if (!item) return;
        due.push({ item, rec });
      });

      due.sort((a, b) => {
        const boxA = Number(a.rec.box || 0);
        const boxB = Number(b.rec.box || 0);
        if (boxA !== boxB) return boxA - boxB;
        if (a.rec.nextReview !== b.rec.nextReview) {
          return a.rec.nextReview < b.rec.nextReview ? -1 : 1;
        }
        return Number(b.rec.lapses || 0) - Number(a.rec.lapses || 0);
      });

      const items = due.slice(0, cap).map((entry) => ({
        ...entry.item,
        srsBox: Number(entry.rec.box || 0)
      }));

      return { totalDue: due.length, items };
    }

    getGradeOverview(grade) {
      const todayKey = getVietnamDateKey();
      const data = this._readAll();
      const g = data.grades?.[String(grade)] || {};
      const counts = { totalTracked: 0, vocabDue: 0, grammarDue: 0, sentencesDue: 0, gpDue: 0, totalDue: 0 };

      [
        ["vocab", "vocabDue"],
        ["grammar", "grammarDue"],
        ["sentences", "sentencesDue"],
        ["grammar_pro", "gpDue"]
      ].forEach(([bucket, dueKey]) => {
        const recMap = g[bucket] || {};
        const canonical = this.resolveCanonicalMap(grade, bucket);
        Object.keys(recMap).forEach((k) => {
          if (!canonical.has(k)) return;
          counts.totalTracked += 1;
          const rec = recMap[k];
          if (rec && rec.nextReview && rec.nextReview <= todayKey) {
            counts[dueKey] += 1;
            counts.totalDue += 1;
          }
        });
      });

      return counts;
    }

    getUnitVocabMastery(grade, unit) {
      const vocab = Array.isArray(unit?.vocab) ? unit.vocab : [];
      const total = vocab.length;
      if (total === 0) return { total: 0, learningCount: 0, masteredCount: 0, pct: 0, masteredPct: 0 };

      const data = this._readAll();
      const recMap = data.grades?.[String(grade)]?.vocab || {};
      let learningCount = 0;
      let masteredCount = 0;

      vocab.forEach((v) => {
        const k = this._entityKey("vocab", v);
        const rec = recMap[k];
        if (!rec) return;
        const box = Number(rec.box || 0);
        if (box >= 1) learningCount += 1;
        if (box >= 3) masteredCount += 1;
      });

      return {
        total,
        learningCount,
        masteredCount,
        pct: Math.round((learningCount / total) * 100),
        masteredPct: Math.round((masteredCount / total) * 100)
      };
    }
  }

  class UnitPathStore {
    _readAll() {
      try {
        const raw = safeStorageGet(STORAGE_KEYS.UNIT_PATH);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch {
        return {};
      }
    }

    _writeAll(data) {
      return safeStorageSet(STORAGE_KEYS.UNIT_PATH, JSON.stringify(data || {}));
    }

    getUnitProgress(unitId) {
      const id = String(unitId || "").trim();
      if (!id) return { vocab: false, spelling: false, grammar: false, mixed: false };
      const all = this._readAll();
      const row = all[id] || {};
      return {
        vocab: Boolean(row.vocab),
        spelling: Boolean(row.spelling),
        grammar: Boolean(row.grammar),
        mixed: Boolean(row.mixed)
      };
    }

    markStageDone(unitId, stageKey) {
      const id = String(unitId || "").trim();
      if (!id || !["vocab", "spelling", "grammar", "mixed"].includes(stageKey)) {
        return { vocab: false, spelling: false, grammar: false, mixed: false };
      }
      const all = this._readAll();
      const prev = this.getUnitProgress(id);
      const next = { ...prev, [stageKey]: true };
      all[id] = next;
      this._writeAll(all);
      return next;
    }
  }

  const srs = new SRSStore();
  const unitPath = new UnitPathStore();
  const savedAvatar = safeStorageGet(STORAGE_KEYS.PLAYER_AVATAR);
  const initialStudentId = String(safeStorageGet(STORAGE_KEYS.STUDENT_ID) || "").trim().toUpperCase();
  const initialPlayerName = normalizeStudentName(safeStorageGet(STORAGE_KEYS.PLAYER_NAME) || "");
  const storedClass = normalizeClassNameDisplay(safeStorageGet(STORAGE_KEYS.PLAYER_CLASS));
  const initialParsed = parseNameAndClass(initialPlayerName);
  const initialPlayerClass = storedClass || initialParsed.className || "";
  const initialDetectedGrade = getGradeFromClassName(initialPlayerClass) || initialParsed.grade || "8";

  const state = {
    screen: "lobby", // lobby | arena | result
    studentId: initialStudentId,
    playerName: initialPlayerName,
    playerClass: initialPlayerClass,
    rosterStudents: [],
    rosterManualMode: false,
    pendingRosterPick: null,
    isEditingName: !initialPlayerName,
    playerAvatar: AVATAR_CHOICES.includes(savedAvatar) ? savedAvatar : DEFAULT_AVATAR,
    avatarCategory: "all",
    modalLbTab: "score", // "score" | "streak"
    modalLbPeriod: "week", // "week" | "all"
    tcLbPeriod: "week", // "week" | "all"
    streakSyncSeq: 0,
    selectedGrade: initialDetectedGrade,
    selectedUnitId: "g8-u7",
    selectedMode: null,
    urlExplicitUnit: false,
    campaignAppliedGrades: new Set(),
    modalLbGrade: initialDetectedGrade,
    modalLbClass: "all",
    modalLbUnit: "all",
    modalLbMode: "all",
    lbFetchSeq: 0,
    resLbFetchSeq: 0,
    teacherTab: "oral", // "oral" | "roster" | "lb"
    tcRosterClass: DEFAULT_ROSTER_CLASSES[0],
    tcRosterPeriod: "today", // "today" | "week"
    tcRosterLastReport: null,
    oralUnpracticedPool: [],
    oralConfig: {
      grade: "8",
      unitId: "g8-u7",
      type: "mixed", // "mixed" | "vocab" | "grammar"
      count: 5, // 5 | 10
      timerSec: 0 // 0 | 15 | 20
    },
    oralCheck: null,
    tcLbGrade: "all",
    tcLbClass: "all",
    tcLbUnit: "all",
    tcLbMode: "all",
    tcLbSearch: "",
    tcLbRawEntries: [],
    tcLbSource: "cloud",
    tcLbFetchSeq: 0,
    lastResultPayload: null,
    pinAction: null,
    pinLockTimer: null,
    confirmResolve: null,
    deferredInstallPrompt: null,
    game: null
  };

  const dom = {
    btnHeaderHome: document.getElementById("btn-header-home"),
    btnInstallApp: document.getElementById("btn-install-app"),
    modalInstallGuide: document.getElementById("modal-install-guide"),
    btnCloseInstallGuide: document.getElementById("btn-close-install-guide"),
    btnInstallGuideOk: document.getElementById("btn-install-guide-ok"),
    toastGlobal: document.getElementById("toast-global"),
    answerReactionOverlay: document.getElementById("answer-reaction-overlay"),
    webviewAndroidBanner: document.getElementById("webview-android-banner"),
    btnWebviewOpenChrome: document.getElementById("btn-webview-open-chrome"),
    btnWebviewAndroidClose: document.getElementById("btn-webview-android-close"),
    webviewIosModal: document.getElementById("webview-ios-modal"),
    webviewGuideTitle: document.getElementById("webview-guide-title"),
    webviewGuideDesc: document.getElementById("webview-guide-desc"),
    webviewGuideStep1: document.getElementById("webview-guide-step1"),
    webviewGuideStep2: document.getElementById("webview-guide-step2"),
    btnWebviewGuideChrome: document.getElementById("btn-webview-guide-chrome"),
    btnWebviewIosX: document.getElementById("btn-webview-ios-x"),
    btnWebviewIosCopy: document.getElementById("btn-webview-ios-copy"),
    btnWebviewIosClose: document.getElementById("btn-webview-ios-close"),

    screenLobby: document.getElementById("screen-lobby"),
    screenArena: document.getElementById("screen-arena"),
    screenResult: document.getElementById("screen-result"),
    screenOralCheck: document.getElementById("screen-oral-check"),
    screenListening: document.getElementById("screen-listening"),
    screenReading: document.getElementById("screen-reading"),
    screenGrammarPro: document.getElementById("screen-grammar-pro"),
    screenMockExam: document.getElementById("screen-mock-exam"),
    skillsTierWrap: document.getElementById("skills-tier-wrap"),
    btnStartMockExam: document.getElementById("btn-start-mock-exam"),
    mockExamCtaTitle: document.getElementById("mock-exam-cta-title"),

    lobbyNotice: document.getElementById("lobby-notice"),
    lobbyNoticeIcon: document.getElementById("lobby-notice-icon"),
    lobbyNoticeText: document.getElementById("lobby-notice-text"),
    btnCloseLobbyNotice: document.getElementById("btn-close-lobby-notice"),

    soloNameWrap: document.getElementById("solo-name-wrap"),
    heroBadge8Plus: document.getElementById("hero-badge-8plus"),
    heroRankNudge: document.getElementById("hero-rank-nudge"),
    btnEnablePush: document.getElementById("btn-enable-push"),
    stMinutesText: document.getElementById("st-minutes-text"),
    stPercentText: document.getElementById("st-percent-text"),
    stProgressBar: document.getElementById("st-progress-bar"),
    stMilestone15: document.getElementById("st-milestone-15"),
    stMilestone30: document.getElementById("st-milestone-30"),
    btnQuickDailyQuest: document.getElementById("btn-quick-daily-quest"),
    quickDailyCtaTitle: document.getElementById("quick-daily-cta-title"),
    quickDailyCtaSub: document.getElementById("quick-daily-cta-sub"),
    btnLbToggleAdvanced: document.getElementById("btn-lb-toggle-advanced"),
    lbAdvancedFilters: document.getElementById("lb-advanced-filters"),
    dqStreakBadge: document.getElementById("dq-streak-badge"),
    dqShieldBadge: document.getElementById("dq-shield-badge"),
    dqChipVocab: document.getElementById("dq-chip-vocab"),
    dqChipGrammar: document.getElementById("dq-chip-grammar"),
    dqProgressText: document.getElementById("dq-progress-text"),
    dqProgressBar: document.getElementById("dq-progress-bar"),
    dqCompleteBanner: document.getElementById("dq-complete-banner"),

    smartReviewWrap: document.getElementById("smart-review-wrap"),
    btnOpenSmartReview: document.getElementById("btn-open-smart-review"),
    smartReviewDueCount: document.getElementById("smart-review-due-count"),
    smartReviewDoneBanner: document.getElementById("smart-review-done-banner"),
    modalSmartReview: document.getElementById("modal-smart-review"),
    btnCloseSmartReview: document.getElementById("btn-close-smart-review"),
    srGradeSubtitle: document.getElementById("sr-grade-subtitle"),
    srVocabDueBadge: document.getElementById("sr-vocab-due-badge"),
    btnSrVocab: document.getElementById("btn-sr-vocab"),
    btnSrGrammar: document.getElementById("btn-sr-grammar"),
    srGrammarCount: document.getElementById("sr-grammar-count"),
    btnSrSentence: document.getElementById("btn-sr-sentence"),
    srSentenceCount: document.getElementById("sr-sentence-count"),
    btnSrGrammarPro: document.getElementById("btn-sr-grammar-pro"),
    srGpCount: document.getElementById("sr-gp-count"),

    unitProgressCard: document.getElementById("unit-progress-card"),
    unitProgressDivider: document.getElementById("unit-progress-divider"),
    unitMasteryWrap: document.getElementById("unit-mastery-wrap"),
    unitMasteryText: document.getElementById("unit-mastery-text"),
    unitMasteryBarLearning: document.getElementById("unit-mastery-bar-learning"),
    unitMasteryBarMastered: document.getElementById("unit-mastery-bar-mastered"),
    unitPathWrap: document.getElementById("unit-path-wrap"),
    unitPathSummary: document.getElementById("unit-path-summary"),
    unitPathTrack: document.getElementById("unit-path-track"),
    listeningCtaWrap: document.getElementById("listening-cta-wrap"),
    btnStartListening: document.getElementById("btn-start-listening"),
    listeningCtaTitle: document.getElementById("listening-cta-title"),
    readingCtaWrap: document.getElementById("reading-cta-wrap"),
    btnStartReading: document.getElementById("btn-start-reading"),
    readingCtaTitle: document.getElementById("reading-cta-title"),
    grammarProCtaWrap: document.getElementById("grammar-pro-cta-wrap"),
    btnStartGrammarPro: document.getElementById("btn-start-grammar-pro"),
    grammarProCtaTitle: document.getElementById("grammar-pro-cta-title"),
    mixedLessonCtaWrap: document.getElementById("mixed-lesson-cta-wrap"),
    btnStartMixedLesson: document.getElementById("btn-start-mixed-lesson"),
    mixedLessonTitle: document.getElementById("mixed-lesson-title"),
    campaignBanner: document.getElementById("campaign-banner"),
    campaignBannerTitle: document.getElementById("campaign-banner-title"),
    btnCampaignStart: document.getElementById("btn-campaign-start"),

    step1Card: document.getElementById("step-1-card"),
    step1Header: document.getElementById("step-1-header"),
    soloAvatarWrap: document.getElementById("solo-avatar-wrap"),
    soloNameLockedCard: document.getElementById("solo-name-locked-card"),
    soloLockedAvatar: document.getElementById("solo-locked-avatar"),
    soloLockedName: document.getElementById("solo-locked-name"),
    btnChangePlayerName: document.getElementById("btn-change-player-name"),
    soloNameEditWrap: document.getElementById("solo-name-edit-wrap"),
    rosterSyncBadge: document.getElementById("roster-sync-badge"),
    rosterPickerWrap: document.getElementById("roster-picker-wrap"),
    rosterSearchInput: document.getElementById("roster-search-input"),
    rosterSearchResults: document.getElementById("roster-search-results"),
    rosterClassSelect: document.getElementById("roster-class-select"),
    rosterStudentSelect: document.getElementById("roster-student-select"),
    manualNameWrap: document.getElementById("manual-name-wrap"),
    btnToggleManualName: document.getElementById("btn-toggle-manual-name"),
    inputPlayerName: document.getElementById("input-player-name"),
    btnSavePlayerName: document.getElementById("btn-save-player-name"),
    avatarSelector: document.getElementById("avatar-selector"),
    avatarCategoryTabs: document.getElementById("avatar-category-tabs"),
    btnRandomAvatar: document.getElementById("btn-random-avatar"),
    selectedAvatarPreview: document.getElementById("selected-avatar-preview"),
    nameError: document.getElementById("name-error"),
    gradeSelector: document.getElementById("grade-selector"),
    selectUnit: document.getElementById("select-unit"),
    step3Card: document.getElementById("step-3-card"),
    btnOpenFlashcards: document.getElementById("btn-open-flashcards"),
    modeSelector: document.getElementById("mode-selector"),
    modeCards: document.querySelectorAll(".mode-card"),
    btnLobbyLeaderboard: document.getElementById("btn-lobby-leaderboard"),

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
    resTotalScore: document.getElementById("res-total-score"),
    resAccuracy: document.getElementById("res-accuracy"),
    resCorrectCount: document.getElementById("res-correct-count"),
    resMaxStreak: document.getElementById("res-max-streak"),
    resWrongBadge: document.getElementById("res-wrong-badge"),
    resultWrongList: document.getElementById("result-wrong-list"),
    resLbTitle: document.getElementById("res-lb-title"),
    resLbScope: document.getElementById("res-lb-scope"),
    resLbTotalCount: document.getElementById("res-lb-total-count"),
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
    btnLbTabScore: document.getElementById("btn-lb-tab-score"),
    btnLbTabStreak: document.getElementById("btn-lb-tab-streak"),
    lbScoreFilters: document.getElementById("lb-score-filters"),
    btnLbPeriodWeek: document.getElementById("btn-lb-period-week"),
    btnLbPeriodAll: document.getElementById("btn-lb-period-all"),
    lbPeriodHint: document.getElementById("lb-period-hint"),
    lbTotalCount: document.getElementById("lb-total-count"),
    lbGradeTabs: document.getElementById("lb-grade-tabs"),
    lbFilterClass: document.getElementById("lb-filter-class"),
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
    btnTcTabOral: document.getElementById("btn-tc-tab-oral"),
    btnTcTabRoster: document.getElementById("btn-tc-tab-roster"),
    btnTcTabLb: document.getElementById("btn-tc-tab-lb"),
    tcTabLbBadge: document.getElementById("tc-tab-lb-badge"),
    tcPanelOral: document.getElementById("tc-panel-oral"),
    tcPanelRoster: document.getElementById("tc-panel-roster"),
    tcPanelLb: document.getElementById("tc-panel-lb"),
    tcOralUnpracticedBox: document.getElementById("tc-oral-unpracticed-box"),
    tcOralUnpracticedTitle: document.getElementById("tc-oral-unpracticed-title"),
    btnTcOralSpinStudent: document.getElementById("btn-tc-oral-spin-student"),
    btnTcOralClearPool: document.getElementById("btn-tc-oral-clear-pool"),
    tcOralPickedStudent: document.getElementById("tc-oral-picked-student"),
    tcRosterClass: document.getElementById("tc-roster-class"),
    btnTcRosterToday: document.getElementById("btn-tc-roster-today"),
    btnTcRosterWeek: document.getElementById("btn-tc-roster-week"),
    btnTcRosterRefresh: document.getElementById("btn-tc-roster-refresh"),
    tcRosterSummary: document.getElementById("tc-roster-summary"),
    tcRosterOverviewGrid: document.getElementById("tc-roster-overview-grid"),
    btnTcRosterCopyZalo: document.getElementById("btn-tc-roster-copy-zalo"),
    btnTcRosterOralPick: document.getElementById("btn-tc-roster-oral-pick"),
    tcRosterMissingTitle: document.getElementById("tc-roster-missing-title"),
    tcRosterMissingList: document.getElementById("tc-roster-missing-list"),
    tcRosterDoneTitle: document.getElementById("tc-roster-done-title"),
    tcRosterDoneList: document.getElementById("tc-roster-done-list"),
    tcOralGradeSelector: document.getElementById("tc-oral-grade-selector"),
    tcOralUnit: document.getElementById("tc-oral-unit"),
    tcOralTypeSelector: document.getElementById("tc-oral-type-selector"),
    tcOralCountSelector: document.getElementById("tc-oral-count-selector"),
    tcOralTimerSelector: document.getElementById("tc-oral-timer-selector"),
    btnTcStartOral: document.getElementById("btn-tc-start-oral"),
    tcLbFilterGrade: document.getElementById("tc-lb-filter-grade"),
    tcLbFilterClass: document.getElementById("tc-lb-filter-class"),
    tcLbFilterUnit: document.getElementById("tc-lb-filter-unit"),
    tcLbFilterMode: document.getElementById("tc-lb-filter-mode"),
    tcLbSearch: document.getElementById("tc-lb-search"),
    btnTcLbRefresh: document.getElementById("btn-tc-lb-refresh"),
    btnTcSyncSheets: document.getElementById("btn-tc-sync-sheets"),
    btnTcExportCsv: document.getElementById("btn-tc-export-csv"),
    btnTcCopyZalo: document.getElementById("btn-tc-copy-zalo"),
    btnTcPeriodWeek: document.getElementById("btn-tc-period-week"),
    btnTcPeriodAll: document.getElementById("btn-tc-period-all"),
    tcPeriodHint: document.getElementById("tc-period-hint"),
    tcLbSummary: document.getElementById("tc-lb-summary"),
    tcLbCloudStatus: document.getElementById("tc-lb-cloud-status"),
    btnTcDedupeLb: document.getElementById("btn-tc-dedupe-lb"),
    btnTcDedupeLabel: document.getElementById("btn-tc-dedupe-label"),
    tcLbList: document.getElementById("tc-lb-list"),
    tcLbClearGrade: document.getElementById("tc-lb-clear-grade"),
    btnTcClearLeaderboard: document.getElementById("btn-tc-clear-leaderboard"),

    modalZaloCopy: document.getElementById("modal-zalo-copy"),
    zaloCopyTextarea: document.getElementById("zalo-copy-textarea"),
    btnZaloCopyAgain: document.getElementById("btn-zalo-copy-again"),
    btnCloseZaloCopy: document.getElementById("btn-close-zalo-copy"),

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

  /* --- Nhận diện trình duyệt nhúng (Zalo / Messenger / Instagram / Line) & Cứu âm thanh --- */
  function detectInAppBrowser() {
    const ua = String(navigator.userAgent || "");
    const params = (() => {
      try {
        return new URLSearchParams(window.location.search);
      } catch {
        return null;
      }
    })();
    const testMode = params ? String(params.get("test_webview") || "").toLowerCase() : "";

    const isZalo = /Zalo/i.test(ua);
    const isMessengerOrFB = /FBAN|FBAV|FB_IAB|FB4A|Messenger/i.test(ua);
    const isInstaOrLine = /Instagram|Line\//i.test(ua);
    const detectedInApp = isZalo || isMessengerOrFB || isInstaOrLine;

    const isIOS =
      testMode === "ios" ||
      (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
    const isAndroid = testMode === "android" || /Android/i.test(ua);

    return {
      isInApp: Boolean(testMode === "android" || testMode === "ios" || detectedInApp),
      isSimulated: Boolean(testMode === "android" || testMode === "ios"),
      platform: isIOS ? "ios" : isAndroid ? "android" : "other"
    };
  }

  function buildAndroidChromeIntentUrl(customHref = null) {
    const href = String(customHref || window.location.href || "");
    const scheme = /^http:\/\//i.test(href) ? "http" : "https";
    const stripped = href.replace(/^https?:\/\//i, "");
    const fallback = encodeURIComponent(href);
    return `intent://${stripped}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${fallback};end`;
  }

  function copyTextToClipboard(text) {
    const str = String(text ?? "");
    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = str;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, str.length);
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
      return ok;
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard
        .writeText(str)
        .then(() => true)
        .catch(() => fallbackCopy());
    }
    return Promise.resolve(fallbackCopy());
  }

  function copyCurrentLinkToClipboard() {
    return copyTextToClipboard(String(window.location.href || ""));
  }

  function initInAppBrowserRescue() {
    const info = detectInAppBrowser();
    if (!info.isInApp) return;

    const showExternalBrowserOverlay = ({ isAndroidFallback = false, intentUrl = "" } = {}) => {
      const closeModal = () => {
        if (dom.webviewIosModal) dom.webviewIosModal.classList.add("hidden");
      };
      if (dom.webviewGuideTitle) {
        dom.webviewGuideTitle.textContent = isAndroidFallback
          ? "Mở bằng Chrome để bật âm thanh"
          : "Mở bằng Safari để bật âm thanh";
      }
      if (dom.webviewGuideDesc) {
        dom.webviewGuideDesc.innerHTML = isAndroidFallback
          ? `Trình duyệt trong Zalo / Messenger đang chặn âm thanh tiếng Anh. Con hãy chạm nút <strong>Mở ngay bằng Chrome</strong> bên dưới hoặc làm theo 2 bước:`
          : `Trình duyệt trong Zalo / Messenger không phát được tiếng Anh. Con làm theo 2 bước sau để mở bằng <strong>Safari</strong>:`;
      }
      if (dom.webviewGuideStep2) {
        dom.webviewGuideStep2.innerHTML = isAndroidFallback
          ? `<span class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">2</span><span>Chọn <strong>Mở bằng trình duyệt</strong> (hoặc Mở bằng Chrome)</span>`
          : `<span class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">2</span><span>Chọn <strong>Mở bằng Safari</strong> (hoặc Mở bằng trình duyệt)</span>`;
      }
      if (dom.btnWebviewGuideChrome) {
        if (isAndroidFallback && intentUrl) {
          dom.btnWebviewGuideChrome.setAttribute("href", intentUrl);
          dom.btnWebviewGuideChrome.classList.remove("hidden");
        } else {
          dom.btnWebviewGuideChrome.classList.add("hidden");
        }
      }
      if (dom.webviewIosModal) {
        dom.webviewIosModal.classList.remove("hidden");
        renderIcons(dom.webviewIosModal);
      }
      if (dom.btnWebviewIosX) dom.btnWebviewIosX.addEventListener("click", closeModal);
      if (dom.btnWebviewIosClose) dom.btnWebviewIosClose.addEventListener("click", closeModal);
      if (dom.webviewIosModal) {
        dom.webviewIosModal.addEventListener("click", (e) => {
          if (e.target === dom.webviewIosModal) closeModal();
        });
      }
      if (dom.btnWebviewIosCopy) {
        dom.btnWebviewIosCopy.addEventListener("click", async () => {
          const ok = await copyCurrentLinkToClipboard();
          showGlobalToast(
            ok
              ? `Đã sao chép đường dẫn! Hãy dán vào ${isAndroidFallback ? "Chrome" : "Safari"} để học nhé.`
              : `Không tự sao chép được, hãy chọn nút ⋯ và Mở bằng ${isAndroidFallback ? "trình duyệt" : "Safari"}.`
          );
        });
      }
    };

    if (info.platform === "android") {
      const intentUrl = buildAndroidChromeIntentUrl();
      if (dom.btnWebviewOpenChrome) {
        dom.btnWebviewOpenChrome.setAttribute("href", intentUrl);
      }
      if (dom.webviewAndroidBanner) {
        dom.webviewAndroidBanner.classList.remove("hidden");
        renderIcons(dom.webviewAndroidBanner);
      }
      if (dom.btnWebviewAndroidClose) {
        dom.btnWebviewAndroidClose.addEventListener("click", () => {
          dom.webviewAndroidBanner.classList.add("hidden");
        });
      }
      let alreadyTried = false;
      try {
        alreadyTried = Boolean(sessionStorage.getItem("vga_chrome_intent_tried"));
      } catch {
        alreadyTried = false;
      }
      // Tự động chuyển hướng ngay sang Chrome 1 lần duy nhất mỗi phiên nếu không phải đang mô phỏng ?test_webview
      if (!info.isSimulated && !alreadyTried) {
        try {
          sessionStorage.setItem("vga_chrome_intent_tried", "1");
          window.location.replace(intentUrl);
        } catch {
          // Ignore storage/intent restriction
        }
      }
      // Nếu vẫn đang trong WebView (máy không cài Chrome hoặc ?test_webview=android) -> hiện lớp phủ hướng dẫn thân thiện
      showExternalBrowserOverlay({ isAndroidFallback: true, intentUrl });
    } else {
      showExternalBrowserOverlay({ isAndroidFallback: false });
    }
  }

  function isRunningStandalone() {
    try {
      if (window.navigator && window.navigator.standalone === true) return true;
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    } catch {
      // ignore
    }
    return false;
  }

  function updateInstallAppButtonVisibility() {
    if (!dom.btnInstallApp) return;
    const hide = isRunningStandalone() || state.screen !== "lobby";
    dom.btnInstallApp.classList.toggle("hidden", hide);
  }

  function openInstallGuideModal() {
    if (!dom.modalInstallGuide) return;
    dom.modalInstallGuide.classList.remove("hidden");
    renderIcons(dom.modalInstallGuide);
  }

  function closeInstallGuideModal() {
    if (dom.modalInstallGuide) dom.modalInstallGuide.classList.add("hidden");
  }

  /* --- Hiệu ứng phản hồi Mặt vui / Mặt buồn & câu Trendy đồng bộ toàn bộ trò chơi --- */
  const TRENDY_CORRECT_MESSAGES = [
    "Đỉnh nóc! 🔥",
    "Out trình! ⚡",
    "Quá cháy! 🚀",
    "10 điểm không có nhưng! 💯",
    "Chuẩn đét! ✨",
    "Mượt quá luôn! 😎"
  ];
  const TRENDY_WRONG_MESSAGES = [
    "Hơi xu rồi 😅",
    "Suýt nữa trúng! 👀",
    "Bị lừa rồi nha 🤭",
    "Ối dồi ôi, câu sau gỡ! 💪",
    "Chưa chuẩn lắm nè"
  ];

  function pickTrendyReactionMessage(type = "happy") {
    const pool = type === "happy" ? TRENDY_CORRECT_MESSAGES : TRENDY_WRONG_MESSAGES;
    const prev = showAnswerReaction._lastMsgByType?.[type] || "";
    const filtered = pool.length > 1 ? pool.filter((m) => m !== prev) : pool;
    const chosen = filtered[Math.floor(Math.random() * filtered.length)] || pool[0];
    if (!showAnswerReaction._lastMsgByType) showAnswerReaction._lastMsgByType = {};
    showAnswerReaction._lastMsgByType[type] = chosen;
    return chosen;
  }

  function showAnswerReaction(type = "happy", messageOverride = "") {
    const overlay = dom.answerReactionOverlay;
    const isHappy = type === "happy";
    const phrase = messageOverride || pickTrendyReactionMessage(isHappy ? "happy" : "sad");
    if (!overlay) return phrase;

    clearTimeout(showAnswerReaction._tid);
    const durationMs = isHappy ? 800 : 1150;

    const svgFace = isHappy
      ? `<svg class="w-11 h-11 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
           <circle cx="32" cy="32" r="28" fill="#10B981" stroke="#047857" stroke-width="4"/>
           <path d="M20 26C21.2 22.5 24.8 22.5 26 26" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
           <path d="M38 26C39.2 22.5 42.8 22.5 44 26" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
           <path d="M20 37C23.5 44 40.5 44 44 37" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
         </svg>`
      : `<svg class="w-11 h-11 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
           <circle cx="32" cy="32" r="28" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
           <circle cx="22.5" cy="25.5" r="3.2" fill="#FFFFFF"/>
           <circle cx="41.5" cy="25.5" r="3.2" fill="#FFFFFF"/>
           <path d="M22 43C25.5 36.5 38.5 36.5 42 43" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
         </svg>`;

    overlay.dataset.reaction = isHappy ? "happy" : "sad";
    state.lastReactionText = phrase;
    overlay.innerHTML = `
      <div class="${isHappy ? "reaction-happy-anim reaction-badge-happy" : "reaction-sad-anim reaction-badge-sad"} inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-xl border-2 ${
        isHappy
          ? "bg-emerald-50/95 border-emerald-400 text-emerald-900"
          : "bg-rose-50/95 border-rose-300 text-rose-900"
      }">
        ${svgFace}
        <span class="font-black text-base sm:text-lg whitespace-nowrap">
          ${escapeHtml(phrase)}
        </span>
      </div>
    `;
    overlay.classList.remove("hidden");

    showAnswerReaction._tid = setTimeout(() => {
      overlay.classList.add("hidden");
      delete overlay.dataset.reaction;
      overlay.innerHTML = "";
    }, durationMs);
    return phrase;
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
      !dom.modalConfirm.classList.contains("hidden") ||
      Boolean(dom.modalZaloCopy && !dom.modalZaloCopy.classList.contains("hidden")) ||
      Boolean(dom.modalInstallGuide && !dom.modalInstallGuide.classList.contains("hidden")) ||
      Boolean(dom.modalSmartReview && !dom.modalSmartReview.classList.contains("hidden")) ||
      Boolean(window.VGAFlashcards && window.VGAFlashcards.isOpen()) ||
      Boolean(window.VGAGrammarGuide && window.VGAGrammarGuide.isOpen())
    );
  }

  function switchScreen(target) {
    if (state.screen === "oral-check" && target !== "oral-check") {
      if (typeof stopOralCheckTimer === "function") stopOralCheckTimer();
      speech.stop();
    }
    if (state.screen === "listening" && target !== "listening") {
      if (window.VGAListening && typeof window.VGAListening.stopAudio === "function") {
        window.VGAListening.stopAudio();
      }
    }
    if (state.screen === "mock-exam" && target !== "mock-exam") {
      if (window.VGAMockExam && typeof window.VGAMockExam.stopAudio === "function") {
        window.VGAMockExam.stopAudio();
      }
    }
    state.screen = target;
    dom.screenLobby.classList.toggle("hidden", target !== "lobby");
    dom.screenArena.classList.toggle("hidden", target !== "arena");
    dom.screenResult.classList.toggle("hidden", target !== "result");
    if (dom.screenOralCheck) {
      dom.screenOralCheck.classList.toggle("hidden", target !== "oral-check");
    }
    if (dom.screenListening) {
      dom.screenListening.classList.toggle("hidden", target !== "listening");
    }
    if (dom.screenReading) {
      dom.screenReading.classList.toggle("hidden", target !== "reading");
    }
    if (dom.screenGrammarPro) {
      dom.screenGrammarPro.classList.toggle("hidden", target !== "grammar-pro");
    }
    if (dom.screenMockExam) {
      dom.screenMockExam.classList.toggle("hidden", target !== "mock-exam");
    }
    if (target === "lobby") {
      renderDailyQuestAndStreak();
      studyTimeTracker.renderUI();
      syncPushButtonUI();
      renderSmartReviewCard();
      renderUnitMasteryBar();
      renderUnitPathBar();
      renderActivityCompletionBadges();
      renderCampaignBanner();
      renderPlayerNameUI();
      refreshHeroRankNudge();
    }
    if (window.VGAQuickDict && typeof window.VGAQuickDict.closePopup === "function") {
      window.VGAQuickDict.closePopup();
    }
    updateInstallAppButtonVisibility();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getComprehensiveReviewListForGrade(grade) {
    const gStr = String(grade || "");
    return COMPREHENSIVE_REVIEW_SPECS.map((spec) => ({
      id: `g${gStr}-${spec.suffix}`,
      title: spec.title,
      unitNums: spec.unitNums,
      reviewNums: spec.reviewNums || []
    }));
  }

  function mapLegacyReviewIdToComprehensive(grade, unitId) {
    const gStr = String(grade || "");
    const raw = String(unitId || "").trim();
    const spec = COMPREHENSIVE_REVIEW_SPECS.find((s) => `g${gStr}-${s.replacesReview}` === raw);
    return spec ? `g${gStr}-${spec.suffix}` : raw;
  }

  function getDisplayUnitEntriesForGrade(grade) {
    const gStr = String(grade || "");
    const units = window.APP_DATA?.grades?.[gStr]?.units || [];
    const entries = [];
    const seenIds = new Set();

    units.forEach((u) => {
      const uid = String(u.id || "");
      const matchedSpec = COMPREHENSIVE_REVIEW_SPECS.find((s) => `g${gStr}-${s.replacesReview}` === uid);
      if (matchedSpec) {
        const compId = `g${gStr}-${matchedSpec.suffix}`;
        if (!seenIds.has(compId)) {
          seenIds.add(compId);
          entries.push({
            id: compId,
            title: matchedSpec.title,
            isComprehensiveReview: true,
            ready: true
          });
        }
        return;
      }
      if (!seenIds.has(uid)) {
        seenIds.add(uid);
        const vocabLen = Array.isArray(u.vocab) ? u.vocab.length : 0;
        const gramLen = Array.isArray(u.grammar) ? u.grammar.length : 0;
        entries.push({
          id: uid,
          title: u.title,
          isComprehensiveReview: false,
          ready: vocabLen > 0 || gramLen > 0
        });
      }
    });

    return entries;
  }

  function buildComprehensiveReviewUnit(grade, reviewId) {
    const gStr = String(grade || "");
    const mappedId = mapLegacyReviewIdToComprehensive(gStr, reviewId);
    const spec = COMPREHENSIVE_REVIEW_SPECS.find((s) => `g${gStr}-${s.suffix}` === mappedId);
    if (!spec) return null;
    const units = window.APP_DATA?.grades?.[gStr]?.units || [];
    const targetIds = new Set([
      ...spec.unitNums.map((n) => `g${gStr}-u${n}`),
      ...(spec.reviewNums || []).map((r) => `g${gStr}-r${r}`)
    ]);

    const vocab = [];
    const grammar = [];
    const sentences = [];
    const seenV = new Set();
    const seenG = new Set();
    const seenS = new Set();

    units.forEach((u) => {
      if (!targetIds.has(String(u.id))) return;
      (u.vocab || []).forEach((v) => {
        const k = String(v.word || "").trim().toLowerCase();
        if (!k || seenV.has(k)) return;
        seenV.add(k);
        vocab.push({ ...v, _srcUnitId: u.id });
      });
      (u.grammar || []).forEach((gq) => {
        const k = String(gq.question || "").trim().toLowerCase();
        if (!k || seenG.has(k)) return;
        seenG.add(k);
        grammar.push({ ...gq, _srcUnitId: u.id });
      });
      (u.sentences || []).forEach((s) => {
        const k = String(s.sentence || "").trim().toLowerCase();
        if (!k || seenS.has(k)) return;
        seenS.add(k);
        sentences.push({ ...s, _srcUnitId: u.id });
      });
    });

    return {
      id: `g${gStr}-${spec.suffix}`,
      title: spec.title,
      topic: spec.title,
      isComprehensiveReview: true,
      vocab,
      grammar,
      sentences
    };
  }

  function sampleBalancedItems(items, limit) {
    const list = Array.isArray(items) ? items : [];
    if (list.length <= limit) return shuffleArray(list);

    const groups = new Map();
    list.forEach((item) => {
      const k = item._srcUnitId || "__all__";
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(item);
    });
    if (groups.size <= 1) {
      return shuffleArray(list).slice(0, limit);
    }

    const buckets = shuffleArray(Array.from(groups.values())).map((arr) => shuffleArray(arr));
    const picked = [];
    let cursor = 0;
    while (picked.length < limit) {
      let addedInPass = false;
      for (let i = 0; i < buckets.length && picked.length < limit; i += 1) {
        if (cursor < buckets[i].length) {
          picked.push(buckets[i][cursor]);
          addedInPass = true;
        }
      }
      if (!addedInPass) break;
      cursor += 1;
    }
    return shuffleArray(picked);
  }

  function getSelectedUnit() {
    const gradeData = window.APP_DATA.grades[state.selectedGrade];
    if (!gradeData) return null;
    const compUnit = buildComprehensiveReviewUnit(state.selectedGrade, state.selectedUnitId);
    if (compUnit) return compUnit;
    return gradeData.units.find((u) => u.id === state.selectedUnitId) || gradeData.units[0] || null;
  }

  function isUnitPlayableForMode(unit, mode) {
    if (!unit) return false;
    if (mode === "mixed-lesson") {
      return (
        (Array.isArray(unit.vocab) ? unit.vocab.length : 0) +
          (Array.isArray(unit.grammar) ? unit.grammar.length : 0) +
          (Array.isArray(unit.sentences) ? unit.sentences.length : 0) >
        0
      );
    }
    if (mode === "audio-spelling") return Array.isArray(unit.vocab) && unit.vocab.length >= 1;
    if (mode === "speed-match") return Array.isArray(unit.vocab) && unit.vocab.length >= 2;
    if (mode === "grammar-ninja") return Array.isArray(unit.grammar) && unit.grammar.length >= 1;
    if (mode === "sentence-builder") return Array.isArray(unit.sentences) && unit.sentences.length >= 1;
    return false;
  }

  /* --------------------------------------------------------------------------
   * 5B. RENDER MÀN HÌNH 1: SẢNH CHỜ (LOBBY)
   * -------------------------------------------------------------------------- */
  function triggerConfettiBurst() {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    try {
      const canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText =
        "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:90;";
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth || 390;
      const h = window.innerHeight || 844;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      document.body.appendChild(canvas);

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        canvas.remove();
        return;
      }
      ctx.scale(dpr, dpr);

      const colors = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899", "#06b6d4", "#f97316", "#8b5cf6"];
      const particles = Array.from({ length: 72 }, () => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
        const speed = 5 + Math.random() * 8;
        return {
          x: w * (0.2 + Math.random() * 0.6),
          y: h * 0.28 + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 5 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          color: colors[Math.floor(Math.random() * colors.length)]
        };
      });

      const start = performance.now();
      const durationMs = 2500;

      function frame(now) {
        const elapsed = now - start;
        if (elapsed >= durationMs) {
          canvas.remove();
          return;
        }
        const alpha = elapsed > 1800 ? Math.max(0, 1 - (elapsed - 1800) / 700) : 1;
        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = alpha;
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.24;
          p.vx *= 0.99;
          p.rot += p.vrot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
          ctx.restore();
        });
        requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
      setTimeout(() => {
        if (canvas.parentNode) canvas.remove();
      }, durationMs + 150);
    } catch {
      // ignore
    }
  }

  function readActivityDoneMap() {
    try {
      const parsed = JSON.parse(safeStorageGet(STORAGE_KEYS.ACTIVITY_DONE) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function markActivityDone(unitId, activityKey) {
    const uid = String(unitId || "").trim();
    const key = String(activityKey || "").trim();
    if (!uid || !key) return;
    const all = readActivityDoneMap();
    if (!all[uid] || typeof all[uid] !== "object") all[uid] = {};
    all[uid][key] = true;
    safeStorageSet(STORAGE_KEYS.ACTIVITY_DONE, JSON.stringify(all));
    renderActivityCompletionBadges();
  }

  function isActivityDone(unitId, activityKey) {
    const uid = String(unitId || "").trim();
    const key = String(activityKey || "").trim();
    if (!uid || !key) return false;
    const all = readActivityDoneMap();
    if (all[uid] && all[uid][key]) return true;
    // Kế thừa tiến độ cũ từ unitPath (v6.4–v6.8)
    const legacy = unitPath.getUnitProgress(uid);
    if (key === "flashcards" && legacy.vocab) return true;
    if (key === "audio-spelling" && legacy.spelling) return true;
    if (key === "mixed-lesson" && legacy.mixed) return true;
    return false;
  }

  function renderActivityCompletionBadges() {
    const unit = getSelectedUnit();
    const uid = unit ? unit.id : "";
    document.querySelectorAll("[data-done-badge]").forEach((badge) => {
      const key = badge.getAttribute("data-done-badge");
      const done = Boolean(uid && key && isActivityDone(uid, key));
      badge.classList.toggle("hidden", !done);
    });
  }

  function getCampaignUnitIdForGrade(grade) {
    if (!ACTIVE_CAMPAIGN || !ACTIVE_CAMPAIGN.enabled || !ACTIVE_CAMPAIGN.unitSuffix) return null;
    const gStr = String(grade || "").trim();
    if (!gStr) return null;
    return `g${gStr}-${ACTIVE_CAMPAIGN.unitSuffix}`;
  }

  function renderCampaignBanner() {
    if (!dom.campaignBanner) return;
    const enabled = Boolean(ACTIVE_CAMPAIGN && ACTIVE_CAMPAIGN.enabled);
    dom.campaignBanner.classList.toggle("hidden", !enabled);
    if (!enabled) return;
    const gStr = String(state.selectedGrade || "8");
    if (dom.campaignBannerTitle) {
      dom.campaignBannerTitle.textContent = `${ACTIVE_CAMPAIGN.badge} • Tổng ôn Khối ${gStr} (${ACTIVE_CAMPAIGN.subtitle})`;
    }
  }

  let gradeSwitchSeq = 0;
  async function selectGrade(grade, { applyCampaign = true } = {}) {
    const gStr = String(grade || "").trim();
    if (!/^[6-9]$/.test(gStr)) return;
    const mySeq = ++gradeSwitchSeq;
    if (!window.APP_DATA?.grades?.[gStr] && window.VGADataLoader?.ensureGrade) {
      if (dom.selectUnit) {
        dom.selectUnit.innerHTML = `<option value="">Đang tải dữ liệu Khối ${gStr}...</option>`;
      }
      await window.VGADataLoader.ensureGrade(gStr);
      if (mySeq !== gradeSwitchSeq) return;
      normalizeBuiltinAppData();
    }
    if (mySeq !== gradeSwitchSeq) return;
    if (!window.APP_DATA?.grades?.[gStr]) return;
    state.selectedGrade = gStr;
    const campaignUnitId = getCampaignUnitIdForGrade(gStr);
    if (applyCampaign && campaignUnitId && !state.campaignAppliedGrades.has(gStr)) {
      state.campaignAppliedGrades.add(gStr);
      state.selectedUnitId = campaignUnitId;
    } else {
      const units = window.APP_DATA.grades[gStr].units;
      const firstReady = units.find(
        (u) => (Array.isArray(u.vocab) && u.vocab.length > 0) || (Array.isArray(u.grammar) && u.grammar.length > 0)
      );
      state.selectedUnitId = (firstReady || units[0])?.id || "";
    }
    renderGradeSelector();
    renderUnitSelector();
    renderModeCards();
    renderSmartReviewCard();
    renderUnitMasteryBar();
    renderCampaignBanner();
    syncStreakFromCloud();
  }

  function renderGradeSelector() {
    const grades = ["6", "7", "8", "9"];
    dom.gradeSelector.innerHTML = grades
      .map((g) => {
        const active = g === state.selectedGrade;
        return `
          <button type="button" data-grade="${g}"
            class="grade-btn btn-game relative py-2 px-1.5 sm:py-2.5 sm:px-2 rounded-2xl border-2 border-b-4 active:translate-y-0.5 font-black text-center transition-all ${
              active
                ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
                : "bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200"
            }">
            <div class="text-[10px] sm:text-xs font-extrabold leading-none ${active ? "text-indigo-200" : "text-slate-400"}">Khối</div>
            <div class="text-lg sm:text-xl leading-tight mt-0.5">${g}</div>
          </button>
        `;
      })
      .join("");

    dom.gradeSelector.querySelectorAll(".grade-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        sound.playClick();
        selectGrade(btn.dataset.grade, { applyCampaign: true });
      });
    });
  }

  function getVietnamDateKey(date = new Date()) {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(date);
      const get = (t) => parts.find((x) => x.type === t)?.value || "00";
      return `${get("year")}-${get("month")}-${get("day")}`;
    } catch {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }
  }

  function addDaysToDateKey(dateKey, days) {
    const [y, m, d] = String(dateKey || "").split("-").map(Number);
    if (!y || !m || !d) return dateKey;
    const dt = new Date(Date.UTC(y, m - 1, d + Number(days || 0)));
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
  }

  function diffDateKeys(fromKey, toKey) {
    if (!fromKey || !toKey) return null;
    const [fy, fm, fd] = fromKey.split("-").map(Number);
    const [ty, tm, td] = toKey.split("-").map(Number);
    if (!fy || !fm || !fd || !ty || !tm || !td) return null;
    const fromUtc = Date.UTC(fy, fm - 1, fd);
    const toUtc = Date.UTC(ty, tm - 1, td);
    return Math.round((toUtc - fromUtc) / 86400000);
  }

  function getVietnamWeekKey(dateKey) {
    const [y, m, d] = String(dateKey || "").split("-").map(Number);
    if (!y || !m || !d) return dateKey;
    const dt = new Date(Date.UTC(y, m - 1, d));
    const day = dt.getUTCDay();
    const diffToMon = (day + 6) % 7;
    dt.setUTCDate(dt.getUTCDate() - diffToMon);
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
  }

  function getVietnamWeekStartIso(date = new Date()) {
    const todayKey = getVietnamDateKey(date);
    const mondayKey = getVietnamWeekKey(todayKey);
    const iso = `${mondayKey}T00:00:00+07:00`;
    const ms = Date.parse(iso);
    const label = `${mondayKey.slice(8, 10)}/${mondayKey.slice(5, 7)}`;
    return { mondayKey, iso, ms: Number.isFinite(ms) ? ms : 0, label };
  }

  function mergeCloudStreakIntoLocal(local, cloud, todayKey = getVietnamDateKey()) {
    if (!cloud || typeof cloud !== "object") return { changed: false, state: local };
    const safeLocal = local || {
      current_streak: 0,
      best_streak: 0,
      last_active_date: "",
      shields: 0,
      weekly_days: [],
      week_key: getVietnamWeekKey(todayKey),
      shield_earned_for_week: false
    };

    const nextBest = Math.max(Number(safeLocal.best_streak || 0), Number(cloud.best_streak || 0));
    let changed = nextBest > Number(safeLocal.best_streak || 0);
    const merged = {
      ...safeLocal,
      best_streak: nextBest,
      weekly_days: Array.isArray(safeLocal.weekly_days) ? [...safeLocal.weekly_days] : []
    };

    const cloudDate = String(cloud.last_active_date || "");
    const cloudGap = cloudDate ? diffDateKeys(cloudDate, todayKey) : null;
    const cloudAlive =
      cloudGap !== null &&
      cloudGap >= 0 &&
      (cloudGap <= 1 || (cloudGap === 2 && Number(safeLocal.shields || 0) > 0));

    if (cloudAlive) {
      const localDate = String(safeLocal.last_active_date || "");
      const cloudNewerDate = Boolean(cloudDate && (!localDate || cloudDate > localDate));
      const cloudHigherStreak = Number(cloud.current_streak || 0) > Number(safeLocal.current_streak || 0);

      if (cloudNewerDate || cloudHigherStreak) {
        merged.current_streak = Math.max(
          Number(safeLocal.current_streak || 0),
          Number(cloud.current_streak || 0)
        );
        if (cloudNewerDate) {
          merged.last_active_date = cloudDate;
        }
        if (
          merged.last_active_date &&
          getVietnamWeekKey(merged.last_active_date) === merged.week_key &&
          !merged.weekly_days.includes(merged.last_active_date)
        ) {
          merged.weekly_days.push(merged.last_active_date);
        }
        changed = true;
      }
    }

    return { changed, state: merged };
  }

  async function syncStreakFromCloud({ silent = false } = {}) {
    const cleanName = normalizeStudentName(state.playerName);
    const grade = String(state.selectedGrade || "").trim();
    const sb = window.VGASupabase;
    if (!cleanName || !grade || !sb || typeof sb.fetchStudentStreakSingle !== "function") {
      return { ok: false, skipped: true };
    }

    const seq = ++state.streakSyncSeq;
    const res = await sb.fetchStudentStreakSingle({
      student_name: cleanName,
      grade,
      class_name: normalizeClassNameDisplay(state.playerClass) || null
    });
    if (seq !== state.streakSyncSeq || !res || !res.ok || !res.entry) {
      return res;
    }

    const todayKey = getVietnamDateKey();
    const local = loadStreakState();
    const prevStreak = Number(local.current_streak || 0);
    if (
      res.entry.name &&
      normalizeVietnameseKey(res.entry.name) === normalizeVietnameseKey(cleanName) &&
      res.entry.name !== state.playerName
    ) {
      state.playerName = res.entry.name;
      safeStorageSet(STORAGE_KEYS.PLAYER_NAME, res.entry.name);
      if (dom.inputPlayerName) dom.inputPlayerName.value = res.entry.name;
      renderPlayerNameUI();
    }
    if (res.entry.class_name && !state.playerClass) {
      state.playerClass = res.entry.class_name;
      safeStorageSet(STORAGE_KEYS.PLAYER_CLASS, res.entry.class_name);
      renderPlayerNameUI();
    }
    const { changed, state: merged } = mergeCloudStreakIntoLocal(local, res.entry, todayKey);
    if (changed) {
      saveStreakState(merged);
      renderDailyQuestAndStreak();
      if (!silent && merged.current_streak > prevStreak && merged.current_streak > 0) {
        showGlobalToast(`🔥 Đã đồng bộ chuỗi ${merged.current_streak} ngày từ đám mây!`);
      }
    }
    return { ok: true, changed, state: merged };
  }

  function buildZaloAttendanceMessage(
    entries,
    { grade = "all", className = "all", todayKey = getVietnamDateKey() } = {}
  ) {
    const isAllGrade = !grade || grade === "all";
    const hasSpecificClass = Boolean(className && className !== "all");
    const ddmm = `${todayKey.slice(8, 10)}/${todayKey.slice(5, 7)}`;
    const scopeLabel = hasSpecificClass
      ? `LỚP ${String(className).toUpperCase()}`
      : isAllGrade
      ? "TẤT CẢ CÁC KHỐI"
      : `KHỐI ${grade}`;

    const filtered = (Array.isArray(entries) ? entries : [])
      .filter((e) => {
        if (!e || String(e.last_active_date || "") !== todayKey) return false;
        if (hasSpecificClass) {
          return entryMatchesClass(e, className);
        }
        return true;
      })
      .sort((a, b) => {
        const sDiff = Number(b.current_streak || 0) - Number(a.current_streak || 0);
        if (sDiff !== 0) return sDiff;
        const bDiff = Number(b.best_streak || 0) - Number(a.best_streak || 0);
        if (bDiff !== 0) return bDiff;
        return String(a.name || "").localeCompare(String(b.name || ""), "vi");
      });

    const lines = [`📌 ĐIỂM DANH HỌC TẬP — ${scopeLabel} (Ngày ${ddmm}):`];
    if (filtered.length === 0) {
      lines.push("(Chưa có học sinh nào hoàn thành luyện tập hôm nay)");
      lines.push("⏰ Các bạn tranh thủ vào làm bài luyện tập hôm nay để giữ chuỗi nhé!");
    } else {
      filtered.forEach((e, idx) => {
        const suffix = !hasSpecificClass && e.class_name
          ? ` (${e.class_name})`
          : isAllGrade && e.grade
          ? ` (K${e.grade})`
          : "";
        const avatar = e.avatar || "🦁";
        lines.push(`${idx + 1}. ${avatar} ${e.name}${suffix} — ${Number(e.current_streak || 0)} ngày liên tiếp`);
      });
      lines.push("⏰ Các bạn chưa hoàn thành bài luyện tập hôm nay tranh thủ vào làm để giữ chuỗi nhé!");
    }

    return { text: lines.join("\n"), count: filtered.length };
  }

  function loadDailyQuest() {
    const todayKey = getVietnamDateKey();
    try {
      const parsed = JSON.parse(safeStorageGet(STORAGE_KEYS.DAILY_QUEST) || "{}");
      if (parsed && parsed.date === todayKey) {
        return {
          date: todayKey,
          vocabDone: Boolean(parsed.vocabDone),
          grammarDone: Boolean(parsed.grammarDone)
        };
      }
    } catch {
      // ignore
    }
    return { date: todayKey, vocabDone: false, grammarDone: false };
  }

  function saveDailyQuest(dq) {
    safeStorageSet(STORAGE_KEYS.DAILY_QUEST, JSON.stringify(dq));
  }

  function loadStreakState() {
    const todayKey = getVietnamDateKey();
    const curWeekKey = getVietnamWeekKey(todayKey);
    try {
      const parsed = JSON.parse(safeStorageGet(STORAGE_KEYS.STREAK) || "{}");
      const weekKey = parsed.week_key || curWeekKey;
      const sameWeek = weekKey === curWeekKey;
      return {
        current_streak: Number.isFinite(Number(parsed.current_streak)) ? Math.max(0, Number(parsed.current_streak)) : 0,
        best_streak: Number.isFinite(Number(parsed.best_streak)) ? Math.max(0, Number(parsed.best_streak)) : 0,
        last_active_date: String(parsed.last_active_date || ""),
        shields: Number.isFinite(Number(parsed.shields)) ? Math.max(0, Math.min(2, Number(parsed.shields))) : 0,
        weekly_days: sameWeek && Array.isArray(parsed.weekly_days) ? parsed.weekly_days : [],
        week_key: curWeekKey,
        shield_earned_for_week: sameWeek ? Boolean(parsed.shield_earned_for_week) : false
      };
    } catch {
      return {
        current_streak: 0,
        best_streak: 0,
        last_active_date: "",
        shields: 0,
        weekly_days: [],
        week_key: curWeekKey,
        shield_earned_for_week: false
      };
    }
  }

  function saveStreakState(st) {
    safeStorageSet(STORAGE_KEYS.STREAK, JSON.stringify(st));
  }

  function renderDailyQuestAndStreak() {
    const dq = loadDailyQuest();
    const st = loadStreakState();
    const doneCount = (dq.vocabDone ? 1 : 0) + (dq.grammarDone ? 1 : 0);

    if (dom.dqStreakBadge) dom.dqStreakBadge.textContent = `🔥 ${st.current_streak} ngày`;
    if (dom.dqShieldBadge) dom.dqShieldBadge.textContent = `🛡️ ${st.shields}/2`;
    if (dom.dqProgressText) dom.dqProgressText.textContent = `${doneCount}/2`;
    if (dom.dqProgressBar) {
      dom.dqProgressBar.style.width = `${doneCount * 50}%`;
      dom.dqProgressBar.className =
        doneCount >= 2
          ? "h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-300"
          : "h-full bg-gradient-to-r from-amber-400 to-indigo-500 rounded-full transition-all duration-300";
    }

    if (dom.dqChipVocab) {
      dom.dqChipVocab.textContent = dq.vocabDone ? "✓ Từ vựng / Nghe (1/1)" : "Từ vựng / Nghe (0/1)";
      dom.dqChipVocab.className = dq.vocabDone
        ? "px-2 py-0.5 sm:px-2.5 text-[11px] sm:text-xs rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300"
        : "px-2 py-0.5 sm:px-2.5 text-[11px] sm:text-xs rounded-full bg-slate-100 text-slate-600 border border-slate-200";
    }
    if (dom.dqChipGrammar) {
      dom.dqChipGrammar.textContent = dq.grammarDone ? "✓ Ngữ pháp/Câu (1/1)" : "Ngữ pháp/Câu (0/1)";
      dom.dqChipGrammar.className = dq.grammarDone
        ? "px-2 py-0.5 sm:px-2.5 text-[11px] sm:text-xs rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300"
        : "px-2 py-0.5 sm:px-2.5 text-[11px] sm:text-xs rounded-full bg-slate-100 text-slate-600 border border-slate-200";
    }
    if (dom.dqCompleteBanner) {
      const stToday = studyTimeTracker ? studyTimeTracker.getTodayState() : { seconds: 0 };
      dom.dqCompleteBanner.classList.toggle("hidden", (stToday.seconds || 0) < STUDY_GOAL_MIN * 60);
    }
  }

  function recordGameCompletionProgress({ mode, grade }) {
    const todayKey = getVietnamDateKey();
    const dq = loadDailyQuest();
    const wasAllDone = dq.vocabDone && dq.grammarDone;

    if (mode === "mixed-lesson" || mode === "mock-exam") {
      dq.vocabDone = true;
      dq.grammarDone = true;
    } else if (mode === "speed-match" || mode === "audio-spelling" || mode === "listening") {
      dq.vocabDone = true;
    } else if (
      mode === "grammar-ninja" ||
      mode === "sentence-builder" ||
      mode === "reading" ||
      mode === "grammar-pro"
    ) {
      dq.grammarDone = true;
    }
    saveDailyQuest(dq);

    const isNowAllDone = dq.vocabDone && dq.grammarDone;
    if (!wasAllDone && isNowAllDone) {
      setTimeout(() => showGlobalToast("Hoàn thành mục tiêu hôm nay! 🔥"), 500);
      triggerConfettiBurst();
    }

    const st = loadStreakState();
    const curWeekKey = getVietnamWeekKey(todayKey);
    if (st.week_key !== curWeekKey) {
      st.week_key = curWeekKey;
      st.weekly_days = [];
      st.shield_earned_for_week = false;
    }

    if (st.last_active_date !== todayKey) {
      const gap = st.last_active_date ? diffDateKeys(st.last_active_date, todayKey) : null;
      if (gap === 1) {
        st.current_streak += 1;
      } else if (gap === 2 && st.shields > 0) {
        st.shields -= 1;
        st.current_streak += 1;
        setTimeout(
          () => showGlobalToast(`🛡️ Đã tự dùng 1 Khiên bảo vệ để giữ chuỗi ${st.current_streak} ngày!`),
          700
        );
      } else {
        st.current_streak = 1;
      }
      st.best_streak = Math.max(st.best_streak, st.current_streak);
      st.last_active_date = todayKey;
    }

    if (!st.weekly_days.includes(todayKey)) {
      st.weekly_days.push(todayKey);
    }
    if (st.weekly_days.length >= 5 && !st.shield_earned_for_week) {
      st.shield_earned_for_week = true;
      if (st.shields < 2) {
        st.shields += 1;
        setTimeout(() => showGlobalToast("🛡️ Học đủ 5 ngày trong tuần! Nhận +1 Khiên bảo vệ!"), 950);
      }
    }

    saveStreakState(st);
    renderDailyQuestAndStreak();

    const cleanName = normalizeStudentName(state.playerName);
    if (cleanName && window.VGASupabase && typeof window.VGASupabase.upsertStudentStreak === "function") {
      const streakPayload = {
        student_name: cleanName,
        grade: String(grade || state.selectedGrade),
        class_name: state.playerClass || null,
        avatar: state.playerAvatar,
        current_streak: st.current_streak,
        best_streak: st.best_streak,
        last_active_date: todayKey
      };
      window.VGASupabase
        .upsertStudentStreak(streakPayload)
        .then((res) => {
          if (!res || res.ok === false) enqueueOfflineSync("streak", streakPayload);
        })
        .catch(() => enqueueOfflineSync("streak", streakPayload));
    }
  }

  function loadRosterFromCache() {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.SHEET_ROSTER);
      if (!raw) return [];
      const parsed = parseRosterPayload(JSON.parse(raw));
      state.rosterStudents = parsed;
      return parsed;
    } catch {
      return [];
    }
  }

  function reconcileSavedStudentWithRoster(rosterList) {
    if (!state.studentId || !Array.isArray(rosterList) || rosterList.length === 0) return;
    const found = rosterList.find((s) => s.id === state.studentId);
    if (!found) return;
    let changed = false;
    if (found.name && found.name !== state.playerName) {
      state.playerName = found.name;
      safeStorageSet(STORAGE_KEYS.PLAYER_NAME, found.name);
      changed = true;
    }
    if (found.className && found.className !== state.playerClass) {
      state.playerClass = found.className;
      safeStorageSet(STORAGE_KEYS.PLAYER_CLASS, found.className);
      changed = true;
    }
    const g = found.grade || getGradeFromClassName(found.className);
    if (g && window.APP_DATA?.grades?.[g] && g !== state.selectedGrade && !state.urlExplicitUnit) {
      selectGrade(g, { applyCampaign: true });
    }
    if (changed) renderPlayerNameUI();
  }

  async function fetchRosterFromSheet() {
    if (!isValidRosterApiUrl(ROSTER_SHEET_API_URL)) {
      renderRosterPickerUI();
      return;
    }
    try {
      const res = await fetch(ROSTER_SHEET_API_URL, { method: "GET" });
      if (!res.ok) return;
      const text = await res.text();
      const json = JSON.parse(text);
      const parsed = parseRosterPayload(json);
      if (parsed.length > 0) {
        state.rosterStudents = parsed;
        safeStorageSet(STORAGE_KEYS.SHEET_ROSTER, JSON.stringify(parsed));
        reconcileSavedStudentWithRoster(parsed);
        renderRosterPickerUI();
      }
    } catch {
      // Giữ cache localStorage hoặc nhập tay nếu URL chưa trả JSON
    }
  }

  function renderRosterStudentSelectForClass(className, selectedId = "") {
    if (!dom.rosterStudentSelect) return;
    const clsKey = normalizeClassKey(className);
    const students = (state.rosterStudents || []).filter(
      (s) => !clsKey || normalizeClassKey(s.className) === clsKey
    );
    const opts = [`<option value="">2. Chọn Tên học sinh (${students.length} em)...</option>`].concat(
      students.map((s) => {
        const label = `${s.name}${s.note ? ` (${s.note})` : ""} — ${s.id}`;
        return `<option value="${escapeHtml(s.id)}">${escapeHtml(label)}</option>`;
      })
    );
    dom.rosterStudentSelect.innerHTML = opts.join("");
    if (selectedId && students.some((s) => s.id === selectedId)) {
      dom.rosterStudentSelect.value = selectedId;
    }
  }

  function renderRosterPickerUI() {
    const hasRoster = Array.isArray(state.rosterStudents) && state.rosterStudents.length > 0;
    const useManual = state.rosterManualMode || !hasRoster;

    if (dom.rosterPickerWrap) dom.rosterPickerWrap.classList.toggle("hidden", useManual);
    if (dom.manualNameWrap) dom.manualNameWrap.classList.toggle("hidden", !useManual);
    if (dom.rosterSyncBadge) {
      dom.rosterSyncBadge.textContent = hasRoster
        ? `DS Học Sinh (${state.rosterStudents.length})`
        : "Nhập tay";
    }
    if (dom.btnToggleManualName) {
      dom.btnToggleManualName.classList.toggle("hidden", !hasRoster);
      dom.btnToggleManualName.textContent = useManual
        ? "← Chọn lại từ Danh sách lớp"
        : "Không thấy tên? Nhập tay";
    }

    if (hasRoster && dom.rosterClassSelect) {
      const classes = getRosterClassList(state.rosterStudents);
      const currentCls =
        (state.pendingRosterPick && state.pendingRosterPick.className) ||
        state.playerClass ||
        dom.rosterClassSelect.value ||
        "";
      dom.rosterClassSelect.innerHTML = [`<option value="">1. Chọn Lớp...</option>`]
        .concat(classes.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`))
        .join("");
      if (currentCls && classes.includes(currentCls)) {
        dom.rosterClassSelect.value = currentCls;
        renderRosterStudentSelectForClass(
          currentCls,
          (state.pendingRosterPick && state.pendingRosterPick.id) || state.studentId
        );
      } else {
        renderRosterStudentSelectForClass("", "");
      }
    }
  }

  function renderPlayerNameUI() {
    const hasLocked = Boolean(state.playerName) && !state.isEditingName;
    if (dom.soloNameLockedCard) dom.soloNameLockedCard.classList.toggle("hidden", !hasLocked);
    if (dom.soloNameEditWrap) dom.soloNameEditWrap.classList.toggle("hidden", hasLocked);
    if (dom.soloAvatarWrap) dom.soloAvatarWrap.classList.toggle("hidden", hasLocked);
    if (hasLocked) {
      const stHero = loadStreakState();
      const maxSt = Math.max(Number(stHero.current_streak || 0), Number(stHero.best_streak || 0));
      if (dom.soloLockedAvatar) {
        dom.soloLockedAvatar.textContent = state.playerAvatar;
        dom.soloLockedAvatar.className = `w-12 h-12 rounded-2xl text-2xl flex items-center justify-center shrink-0 shadow-xs ${
          maxSt >= 7
            ? "bg-amber-50 ring-2 ring-amber-400"
            : "bg-indigo-50 ring-2 ring-indigo-100"
        }`;
      }
      if (dom.soloLockedName) {
        const clsPart = state.playerClass ? ` • ${state.playerClass}` : "";
        const idPart = state.studentId ? ` (${state.studentId})` : "";
        dom.soloLockedName.textContent = `${state.playerName}${clsPart}${idPart}`;
      }
      if (dom.heroBadge8Plus) {
        dom.heroBadge8Plus.classList.toggle("hidden", !hasMock8PlusBadge());
      }
      if (dom.nameError) dom.nameError.classList.add("hidden");
    } else {
      if (dom.inputPlayerName && dom.inputPlayerName.value !== state.playerName && !dom.inputPlayerName.value) {
        dom.inputPlayerName.value = state.playerName;
      }
      renderRosterPickerUI();
    }
  }

  function renderQuickDailyCta() {
    if (!dom.btnQuickDailyQuest) return;
    const stData = studyTimeTracker.getTodayState();
    const mins = Math.floor((stData.seconds || 0) / 60);
    const remainMins = Math.max(0, 30 - mins);
    const is30Done = mins >= 30;
    const ov = srs.getGradeOverview(state.selectedGrade);

    if (is30Done) {
      dom.btnQuickDailyQuest.className =
        "btn-game w-full text-left py-3.5 px-4 sm:p-4 min-h-[56px] rounded-2xl border-2 border-b-4 active:translate-y-0.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 border-emerald-700 text-white shadow-md transition-all flex items-center justify-between gap-3";
      if (dom.quickDailyCtaTitle) {
        dom.quickDailyCtaTitle.textContent = "✅ Đã hoàn thành 30 phút hôm nay — Luyện thêm 1 bài?";
      }
      if (dom.quickDailyCtaSub) {
        dom.quickDailyCtaSub.textContent =
          ov.totalDue > 0
            ? `Còn ${ov.totalDue} mục đến hạn trong Ôn tập thông minh`
            : "Chạm để luyện tiếp bài học của Unit đang chọn";
      }
    } else {
      dom.btnQuickDailyQuest.className =
        "btn-game w-full text-left py-3.5 px-4 sm:p-4 min-h-[56px] rounded-2xl border-2 border-b-4 active:translate-y-0.5 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 border-indigo-800 text-white shadow-md transition-all flex items-center justify-between gap-3";
      if (dom.quickDailyCtaTitle) {
        dom.quickDailyCtaTitle.textContent = `⚡ Tiếp tục mục tiêu 30 phút hôm nay (còn ${remainMins}p)`;
      }
      if (dom.quickDailyCtaSub) {
        dom.quickDailyCtaSub.textContent =
          ov.totalDue > 0
            ? `Ưu tiên ôn ${ov.totalDue} mục đến hạn (SRS) để nhớ sâu hơn`
            : mins < 15
            ? `Còn ${15 - mins} phút để chạm mốc giữ chuỗi 🔥 hôm nay`
            : "Đã giữ chuỗi 🔥! Cố thêm chút nữa để đạt 100% mục tiêu 🏆";
      }
    }
  }

  /* --------------------------------------------------------------------------
   * STUDY TIME TRACKER (30 PHÚT THỰC TẾ — v8.2.0)
   * -------------------------------------------------------------------------- */
  const STUDY_GOAL_MIN = 30;
  const STUDY_STREAK_MIN = 15;
  const STUDY_IDLE_TIMEOUT_MS = 60 * 1000;

  const studyTimeTracker = (() => {
    let lastActivityMs = Date.now();
    let tickCount = 0;
    let intervalId = null;

    function getTodayState() {
      const todayKey = getVietnamDateKey();
      try {
        const raw = safeStorageGet(STORAGE_KEYS.STUDY_TIME);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && parsed.date === todayKey) {
          return {
            date: todayKey,
            seconds: Math.max(0, Number(parsed.seconds) || 0),
            streak15Awarded: Boolean(parsed.streak15Awarded),
            goal30Celebrated: Boolean(parsed.goal30Celebrated)
          };
        }
      } catch {
        // ignore
      }
      return { date: todayKey, seconds: 0, streak15Awarded: false, goal30Celebrated: false };
    }

    function saveTodayState(st) {
      safeStorageSet(STORAGE_KEYS.STUDY_TIME, JSON.stringify(st));
    }

    function isLearningActiveNow() {
      if (typeof document !== "undefined" && document.hidden) return false;
      if (Date.now() - lastActivityMs > STUDY_IDLE_TIMEOUT_MS) return false;
      const activeScreens = new Set(["arena", "listening", "reading", "grammar-pro", "mock-exam"]);
      if (activeScreens.has(state.screen)) return true;
      const fcModal = typeof document !== "undefined" ? document.getElementById("modal-flashcards") : null;
      if (fcModal && !fcModal.classList.contains("hidden")) return true;
      return false;
    }

    function renderUI() {
      const st = getTodayState();
      const mins = Math.floor(st.seconds / 60);
      const pct = Math.min(100, Math.round((st.seconds / (STUDY_GOAL_MIN * 60)) * 100));
      const reached15 = st.seconds >= STUDY_STREAK_MIN * 60;
      const reached30 = st.seconds >= STUDY_GOAL_MIN * 60;

      if (dom.stMinutesText) dom.stMinutesText.textContent = `${mins} / ${STUDY_GOAL_MIN} phút`;
      if (dom.stPercentText) dom.stPercentText.textContent = `${pct}%`;
      if (dom.stProgressBar) dom.stProgressBar.style.width = `${pct}%`;
      if (dom.stMilestone15) {
        dom.stMilestone15.className = reached15
          ? "px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-300 font-black"
          : "px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200";
        dom.stMilestone15.textContent = reached15 ? "✓ 15p: Đã giữ chuỗi 🔥" : "15p: Giữ chuỗi 🔥";
      }
      if (dom.stMilestone30) {
        dom.stMilestone30.className = reached30
          ? "px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-black"
          : "px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200";
        dom.stMilestone30.textContent = reached30 ? "✓ 30p: Hoàn thành 🏆" : "30p: Hoàn thành 🏆";
      }
      if (dom.dqCompleteBanner) {
        dom.dqCompleteBanner.classList.toggle("hidden", !reached30);
      }
      renderQuickDailyCta();
    }

    function touchActivity() {
      lastActivityMs = Date.now();
    }

    function start() {
      if (intervalId || typeof document === "undefined") return;
      ["pointerdown", "keydown", "input"].forEach((ev) => {
        document.addEventListener(ev, touchActivity, { passive: true });
      });
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) touchActivity();
        renderUI();
      });

      let cached = getTodayState();
      renderUI();

      intervalId = setInterval(() => {
        const todayKey = getVietnamDateKey();
        if (cached.date !== todayKey) {
          cached = getTodayState();
          renderUI();
        }
        if (!isLearningActiveNow()) return;

        cached.seconds += 1;
        tickCount += 1;

        let changedMilestone = false;
        if (!cached.streak15Awarded && cached.seconds >= STUDY_STREAK_MIN * 60) {
          cached.streak15Awarded = true;
          changedMilestone = true;
          saveTodayState(cached);
          recordGameCompletionProgress({ mode: "study-15m", grade: state.selectedGrade });
          showGlobalToast("🔥 Đạt mốc 15 phút học thực tế! Chuỗi ngày học hôm nay đã được giữ!");
        }
        if (!cached.goal30Celebrated && cached.seconds >= STUDY_GOAL_MIN * 60) {
          cached.goal30Celebrated = true;
          changedMilestone = true;
          saveTodayState(cached);
          triggerConfettiBurst();
          showGlobalToast("🏆 Xuất sắc! Con đã hoàn thành 30 phút học hôm nay!");
        }

        if (changedMilestone || tickCount % 5 === 0) {
          saveTodayState(cached);
        }
        if (changedMilestone || cached.seconds % 15 === 0) {
          renderUI();
        }
      }, 1000);
    }

    return { getTodayState, saveTodayState, renderUI, start, touchActivity };
  })();

  /* --------------------------------------------------------------------------
   * PWA WEB PUSH NOTIFICATIONS (v8.2.0)
   * -------------------------------------------------------------------------- */
  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  function isIosSafariNotStandalone() {
    if (typeof navigator === "undefined") return false;
    const ua = String(navigator.userAgent || "");
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const standalone =
      window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true;
    return isIOS && !standalone;
  }

  function syncPushButtonUI() {
    if (!dom.btnEnablePush) return;
    if (isIosSafariNotStandalone()) {
      dom.btnEnablePush.classList.remove("hidden");
      dom.btnEnablePush.textContent = "🔔 Bật nhắc học";
      return;
    }
    const supported = typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator;
    if (!supported) {
      dom.btnEnablePush.classList.add("hidden");
      return;
    }
    const alreadyGranted = Notification.permission === "granted" && safeStorageGet(STORAGE_KEYS.PUSH_ENABLED) === "1";
    dom.btnEnablePush.classList.toggle("hidden", alreadyGranted);
  }

  async function handleEnablePushNotifications() {
    if (isIosSafariNotStandalone()) {
      showGlobalToast("📲 Cài app ra màn hình chính (Chia sẻ → Thêm vào MH chính) để bật thông báo nhắc học nhé!");
      return;
    }
    if (!("Notification" in window)) {
      showGlobalToast("Trình duyệt này chưa hỗ trợ thông báo nhắc học.");
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        showGlobalToast("Bạn đã tắt quyền thông báo. Có thể bật lại trong Cài đặt trình duyệt nhé!");
        return;
      }

      const reg = ("serviceWorker" in navigator) ? await navigator.serviceWorker.ready.catch(() => null) : null;
      if (VAPID_PUBLIC_KEY && reg && reg.pushManager) {
        let sub = await reg.pushManager.getSubscription();
        if (!sub) {
          sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
          });
        }
        if (sub && window.VGASupabase && typeof window.VGASupabase.savePushSubscription === "function") {
          await window.VGASupabase.savePushSubscription({
            student_id: state.studentId,
            student_name: state.playerName,
            grade: state.selectedGrade,
            class_name: state.playerClass,
            subscription: sub
          });
        }
      }

      safeStorageSet(STORAGE_KEYS.PUSH_ENABLED, "1");
      syncPushButtonUI();
      showGlobalToast("🔔 Đã bật thông báo nhắc học hàng ngày!");

      // Bắn 1 thông báo test ngay qua Service Worker để xác nhận hoạt động
      const title = "Anh Ngữ Thanh Bình 🔔";
      const options = {
        body: "Đã bật nhắc học thành công! Cùng giữ vững 30 phút Tiếng Anh mỗi ngày nhé 🔥",
        icon: "assets/icon-192.png",
        badge: "assets/icon-192.png",
        data: { url: "./index.html" }
      };
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(title, options);
      } else {
        new Notification(title, options);
      }
    } catch {
      showGlobalToast("Không thể bật thông báo lúc này. Vui lòng thử lại!");
    }
  }

  function startQuickDailyQuest() {
    if (!state.playerName) {
      if (dom.soloNameWrap) dom.soloNameWrap.scrollIntoView({ behavior: "smooth", block: "center" });
      showGlobalToast("Chọn tên của con trước khi bắt đầu nhé!");
      return;
    }
    const gStr = String(state.selectedGrade);
    const ov = srs.getGradeOverview(gStr);
    // Ưu tiên 1: Có mục đến hạn trong SRS
    if (ov.totalDue > 0) {
      if (ov.vocabDue > 0) {
        startSmartReviewMode("audio-spelling");
        return;
      }
      if (ov.grammarDue > 0) {
        startSmartReviewMode("grammar-ninja");
        return;
      }
      if (ov.sentencesDue > 0) {
        startSmartReviewMode("sentence-builder");
        return;
      }
      if ((ov.gpDue || 0) > 0 && dom.btnSrGrammarPro) {
        dom.btnSrGrammarPro.click();
        return;
      }
    }
    // Ưu tiên 2: Hoạt động ngắn tiếp theo chưa hoàn thành của Unit đang chọn
    const unit = getSelectedUnit();
    const doneMap = unit ? getUnitActivityDoneMap(unit.id) : {};
    if (unit && Array.isArray(unit.vocab) && unit.vocab.length > 0 && !doneMap.flashcards && dom.btnOpenFlashcards) {
      dom.btnOpenFlashcards.click();
      return;
    }
    if (unit && Array.isArray(unit.vocab) && unit.vocab.length > 0 && !doneMap["audio-spelling"]) {
      startGame({ grade: gStr, mode: "audio-spelling", unit });
      return;
    }
    if (unit && Array.isArray(unit.grammar) && unit.grammar.length > 0 && !doneMap["grammar-ninja"]) {
      startGame({ grade: gStr, mode: "grammar-ninja", unit });
      return;
    }
    if (unit && getReadingLessonForUnit(unit) && !doneMap.reading && dom.btnStartReading) {
      dom.btnStartReading.click();
      return;
    }
    if (dom.btnStartMixedLesson) {
      dom.btnStartMixedLesson.click();
    }
  }

  async function refreshHeroRankNudge() {
    if (!dom.heroRankNudge) return;
    if (!state.playerName || !window.VGASupabase || typeof window.VGASupabase.fetchLeaderboard !== "function") {
      dom.heroRankNudge.classList.add("hidden");
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      dom.heroRankNudge.classList.add("hidden");
      return;
    }
    try {
      const gStr = String(state.selectedGrade || "6");
      const res = await window.VGASupabase.fetchLeaderboard({
        grade: gStr,
        unit: "all",
        mode: "all",
        sinceIso: getVietnamWeekStartIso().iso
      });
      if (!res || !res.ok || !Array.isArray(res.entries) || res.entries.length === 0) {
        dom.heroRankNudge.classList.add("hidden");
        return;
      }
      const clsKey = normalizeClassKey(state.playerClass);
      const scoped = clsKey
        ? res.entries.filter((e) => {
            const c = normalizeClassKey(e.class_name || parseNameAndClass(e.name || e.student_name).className);
            return c === clsKey;
          })
        : res.entries;
      const ranked = scoped
        .slice()
        .sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
      const myKey = normalizeVietnameseKey(stripClassSuffixFromName(state.playerName));
      const myIdx = ranked.findIndex(
        (e) => normalizeVietnameseKey(stripClassSuffixFromName(e.name || e.student_name || "")) === myKey
      );
      if (myIdx === -1) {
        dom.heroRankNudge.classList.add("hidden");
        return;
      }
      const label = state.playerClass ? `lớp ${state.playerClass}` : `Khối ${gStr}`;
      if (myIdx === 0) {
        dom.heroRankNudge.textContent = `👑 Đang giữ Hạng #1 ${label} tuần này! Tiếp tục giữ vững nhé!`;
      } else {
        const above = ranked[myIdx - 1];
        const diff = Math.max(1, Math.round((Number(above.score) || 0) - (Number(ranked[myIdx].score) || 0) + 1));
        const aboveName = stripClassSuffixFromName(above.name || above.student_name || "bạn trên");
        dom.heroRankNudge.textContent = `🏆 Hạng #${myIdx + 1} ${label} tuần này — thêm ${diff}đ để vượt ${aboveName} (#${myIdx})!`;
      }
      dom.heroRankNudge.classList.remove("hidden");
    } catch {
      dom.heroRankNudge.classList.add("hidden");
    }
  }

  function renderSmartReviewCard() {
    const ov = srs.getGradeOverview(state.selectedGrade);
    if (!dom.smartReviewWrap) return;

    if (ov.totalTracked === 0) {
      dom.smartReviewWrap.classList.add("hidden");
      return;
    }
    dom.smartReviewWrap.classList.remove("hidden");

    const hasDue = ov.totalDue > 0;
    if (dom.btnOpenSmartReview) dom.btnOpenSmartReview.classList.toggle("hidden", !hasDue);
    if (dom.smartReviewDoneBanner) dom.smartReviewDoneBanner.classList.toggle("hidden", hasDue);
    if (dom.smartReviewDueCount) dom.smartReviewDueCount.textContent = String(ov.totalDue);
  }

  function syncUnitProgressCardVisibility() {
    const masteryHidden = !dom.unitMasteryWrap || dom.unitMasteryWrap.classList.contains("hidden");
    const pathHidden = !dom.unitPathWrap || dom.unitPathWrap.classList.contains("hidden");
    if (dom.unitProgressCard) {
      dom.unitProgressCard.classList.toggle("hidden", masteryHidden && pathHidden);
    }
    if (dom.unitProgressDivider) {
      dom.unitProgressDivider.classList.toggle("hidden", masteryHidden || pathHidden);
    }
  }

  function renderUnitMasteryBar() {
    if (!dom.unitMasteryWrap) return;
    const unit = getSelectedUnit();
    if (!unit || unit.isComprehensiveReview || !Array.isArray(unit.vocab) || unit.vocab.length === 0) {
      dom.unitMasteryWrap.classList.add("hidden");
      syncUnitProgressCardVisibility();
      return;
    }
    const m = srs.getUnitVocabMastery(state.selectedGrade, unit);
    dom.unitMasteryWrap.classList.remove("hidden");
    if (dom.unitMasteryText) {
      dom.unitMasteryText.textContent = `Độ thuộc: ${m.learningCount}/${m.total} từ (${m.pct}%) • Thành thạo: ${m.masteredCount}`;
    }
    if (dom.unitMasteryBarLearning) dom.unitMasteryBarLearning.style.width = `${m.pct}%`;
    if (dom.unitMasteryBarMastered) dom.unitMasteryBarMastered.style.width = `${m.masteredPct}%`;
    syncUnitProgressCardVisibility();
  }

  function renderUnitPathBar() {
    if (!dom.unitPathWrap || !dom.unitPathTrack) return;
    const unit = getSelectedUnit();
    if (!unit || unit.isComprehensiveReview) {
      dom.unitPathWrap.classList.add("hidden");
      syncUnitProgressCardVisibility();
      return;
    }

    const progress = unitPath.getUnitProgress(unit.id);
    const stages = [
      { key: "vocab", num: 1, mobileLabel: "Nạp từ", desktopLabel: "Nạp từ", done: progress.vocab },
      { key: "spelling", num: 2, mobileLabel: "Nghe-Viết", desktopLabel: "Nghe & Viết", done: progress.spelling },
      { key: "grammar", num: 3, mobileLabel: "Ngữ pháp", desktopLabel: "Ngữ pháp", done: progress.grammar },
      { key: "mixed", num: 4, mobileLabel: "KT Unit", desktopLabel: "Kiểm tra Unit", done: progress.mixed }
    ];
    const doneCount = stages.filter((s) => s.done).length;
    dom.unitPathWrap.classList.remove("hidden");
    if (dom.unitPathSummary) {
      dom.unitPathSummary.textContent = `${doneCount}/4 chặng`;
    }
    syncUnitProgressCardVisibility();

    dom.unitPathTrack.innerHTML = stages
      .map((st, idx) => {
        const nextDone = idx < stages.length - 1 ? stages[idx + 1].done : false;
        const lineDone = st.done && nextDone;
        const circleCls = st.done
          ? "bg-emerald-500 text-white border-emerald-600 shadow-sm"
          : "bg-slate-200 text-slate-600 border-slate-300";
        const labelCls = st.done ? "text-emerald-700 font-black" : "text-slate-600 font-extrabold";
        return `
          <button type="button" data-path-stage="${st.key}"
            class="unit-path-node relative flex flex-col items-center text-center group focus:outline-none py-0.5 rounded-xl hover:bg-white/80 transition">
            ${
              idx < stages.length - 1
                ? `<span aria-hidden="true" class="absolute top-4 left-1/2 w-full h-1 ${
                    lineDone ? "bg-emerald-400" : "bg-slate-200"
                  } -z-0"></span>`
                : ""
            }
            <span class="relative z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-black transition ${circleCls}">
              ${st.done ? "✓" : st.num}
            </span>
            <span class="mt-1 text-[11px] sm:text-xs leading-tight whitespace-nowrap ${labelCls}">
              <span class="unit-path-label-mobile">${st.mobileLabel}</span>
              <span class="unit-path-label-desktop">${st.desktopLabel}</span>
            </span>
          </button>
        `;
      })
      .join("");

    dom.unitPathTrack.querySelectorAll(".unit-path-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stage = btn.dataset.pathStage;
        const curUnit = getSelectedUnit();
        if (!curUnit) return;
        if (stage === "vocab") {
          if (dom.btnOpenFlashcards) dom.btnOpenFlashcards.click();
          return;
        }
        if (stage === "spelling") {
          if (!isUnitPlayableForMode(curUnit, "audio-spelling")) {
            showGlobalToast("Bài học này chưa có từ vựng cho Nghe & Ghép từ!");
            return;
          }
          state.selectedMode = "audio-spelling";
          renderModeCards();
          startGame();
          return;
        }
        if (stage === "grammar") {
          const targetMode = isUnitPlayableForMode(curUnit, "grammar-ninja")
            ? "grammar-ninja"
            : "sentence-builder";
          if (!isUnitPlayableForMode(curUnit, targetMode)) {
            showGlobalToast("Bài học này chưa có câu hỏi ngữ pháp!");
            return;
          }
          state.selectedMode = targetMode;
          renderModeCards();
          startGame();
          return;
        }
        if (stage === "mixed") {
          state.selectedMode = "mixed-lesson";
          renderModeCards();
          startGame();
        }
      });
    });
  }

  function openSmartReviewModal() {
    const ov = srs.getGradeOverview(state.selectedGrade);
    if (ov.totalDue === 0) {
      showGlobalToast("Hôm nay đã ôn xong hết! 🎉");
      renderSmartReviewCard();
      return;
    }
    sound.playClick();
    const vocabCap = Math.min(MAX_SMART_REVIEW_ITEMS, ov.vocabDue);
    const grammarCap = Math.min(MAX_SMART_REVIEW_ITEMS, ov.grammarDue);
    const sentenceCap = Math.min(MAX_SMART_REVIEW_ITEMS, ov.sentencesDue);
    const gpCap = Math.min(MAX_SMART_REVIEW_ITEMS, ov.gpDue || 0);

    if (dom.srGradeSubtitle) {
      dom.srGradeSubtitle.textContent = `Khối ${state.selectedGrade} • Tối đa ${MAX_SMART_REVIEW_ITEMS} mục ưu tiên/phiên`;
    }
    if (dom.srVocabDueBadge) {
      dom.srVocabDueBadge.textContent = ov.vocabDue > vocabCap ? `${vocabCap}/${ov.vocabDue} từ` : `${vocabCap} từ`;
    }
    if (dom.srGrammarCount) dom.srGrammarCount.textContent = String(grammarCap);
    if (dom.srSentenceCount) dom.srSentenceCount.textContent = String(sentenceCap);
    if (dom.srGpCount) dom.srGpCount.textContent = String(gpCap);

    if (dom.btnSrVocab) dom.btnSrVocab.disabled = ov.vocabDue < 1;
    if (dom.btnSrGrammar) dom.btnSrGrammar.disabled = ov.grammarDue < 1;
    if (dom.btnSrSentence) dom.btnSrSentence.disabled = ov.sentencesDue < 1;
    if (dom.btnSrGrammarPro) dom.btnSrGrammarPro.disabled = (ov.gpDue || 0) < 1;

    if (dom.modalSmartReview) {
      dom.modalSmartReview.classList.remove("hidden");
      renderIcons(dom.modalSmartReview);
    }
  }

  function closeSmartReviewModal() {
    if (dom.modalSmartReview) dom.modalSmartReview.classList.add("hidden");
  }

  function startSmartReviewMode(mode) {
    const gStr = String(state.selectedGrade);
    const bucket = mode === "audio-spelling" ? "vocab" : mode === "grammar-ninja" ? "grammar" : "sentences";
    const { items } = srs.getDueItems(gStr, bucket, MAX_SMART_REVIEW_ITEMS);
    if (!items.length) {
      showGlobalToast("Không còn mục nào đến hạn cho chế độ này!");
      renderSmartReviewCard();
      return;
    }
    const unit = {
      id: `g${gStr}-smart-review`,
      title: `Ôn tập thông minh (Khối ${gStr})`,
      topic: "Spaced Repetition (Leitner 5 bậc)",
      vocab: bucket === "vocab" ? items : [],
      grammar: bucket === "grammar" ? items : [],
      sentences: bucket === "sentences" ? items : []
    };
    closeSmartReviewModal();
    startGame({
      grade: gStr,
      mode,
      unit,
      isSmartReview: true
    });
  }

  function renderAvatarSelector({ scrollToActive = false } = {}) {
    if (!dom.avatarSelector) return;

    if (dom.avatarCategoryTabs) {
      const tabs = [
        { id: "all", label: `Tất cả (${AVATAR_CHOICES.length})` },
        ...AVATAR_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))
      ];
      dom.avatarCategoryTabs.innerHTML = tabs
        .map((t) => {
          const isCur = state.avatarCategory === t.id;
          return `
            <button type="button" data-avatar-cat="${t.id}" role="tab" aria-selected="${isCur ? "true" : "false"}"
              class="avatar-cat-btn shrink-0 px-2.5 py-1 rounded-full text-xs font-black border transition whitespace-nowrap ${
                isCur
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-white hover:bg-slate-100 text-slate-600 border-slate-200"
              }">
              ${t.label}
            </button>
          `;
        })
        .join("");

      dom.avatarCategoryTabs.querySelectorAll(".avatar-cat-btn").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          const catId = tabBtn.dataset.avatarCat || "all";
          if (state.avatarCategory === catId) return;
          sound.playClick();
          state.avatarCategory = catId;
          renderAvatarSelector({ scrollToActive: false });
        });
      });
    }

    const activeCategory = AVATAR_CATEGORIES.find((c) => c.id === state.avatarCategory);
    const visibleIcons = activeCategory ? activeCategory.icons : AVATAR_CHOICES;
    const stNow = loadStreakState();

    dom.avatarSelector.innerHTML = visibleIcons
      .map((emoji) => {
        const active = emoji === state.playerAvatar;
        const unlocked = isAvatarUnlocked(emoji, stNow, state.playerAvatar);
        const reqDays = getAvatarUnlockRequirement(emoji);
        return `
          <button type="button" data-avatar="${emoji}" data-locked="${unlocked ? "0" : "1"}" data-req-days="${reqDays}"
            role="radio" aria-checked="${active ? "true" : "false"}"
            title="${unlocked ? `Chọn avatar ${emoji}` : `Giữ chuỗi ${reqDays} ngày để mở khóa!`}"
            aria-label="${unlocked ? `Chọn avatar ${emoji}` : `Avatar ${emoji} khóa (${reqDays} ngày)`}"
            class="avatar-btn btn-game relative min-h-[40px] rounded-xl border-2 text-xl sm:text-2xl flex items-center justify-center transition ${
              active
                ? "ring-2 ring-indigo-500 bg-indigo-50 border-indigo-500 scale-105 shadow-sm"
                : unlocked
                ? "bg-white hover:bg-indigo-50/70 border-slate-200"
                : "bg-slate-100 border-slate-200 opacity-45"
            }">
            ${emoji}
            ${
              unlocked
                ? ""
                : `<span class="absolute -top-1 -right-1 text-[10px] leading-none bg-white rounded-full px-0.5 shadow-xs" aria-hidden="true">🔒</span>`
            }
          </button>
        `;
      })
      .join("");

    if (dom.selectedAvatarPreview) {
      dom.selectedAvatarPreview.textContent = `${state.playerAvatar} Đang chọn`;
    }

    dom.avatarSelector.querySelectorAll(".avatar-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.dataset.avatar;
        if (!picked || !AVATAR_CHOICES.includes(picked)) return;
        if (btn.dataset.locked === "1") {
          sound.playWrong();
          showGlobalToast(`🔒 Giữ chuỗi ${btn.dataset.reqDays || 3} ngày để mở khóa avatar này!`);
          return;
        }
        sound.playClick();
        state.playerAvatar = picked;
        safeStorageSet(STORAGE_KEYS.PLAYER_AVATAR, picked);
        renderAvatarSelector({ scrollToActive: false });
        renderPlayerNameUI();
      });
    });

    if (scrollToActive) {
      const activeBtn = dom.avatarSelector.querySelector('.avatar-btn[aria-checked="true"]');
      if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
        setTimeout(() => {
          activeBtn.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }, 20);
      }
    }
  }

  function renderUnitSelector() {
    const entries = getDisplayUnitEntriesForGrade(state.selectedGrade);
    state.selectedUnitId = mapLegacyReviewIdToComprehensive(state.selectedGrade, state.selectedUnitId);
    if (!entries.some((e) => e.id === state.selectedUnitId) && entries[0]) {
      state.selectedUnitId = entries[0].id;
    }

    dom.selectUnit.innerHTML = entries
      .map((entry) => {
        const suffix = entry.ready ? "" : " (Đang cập nhật)";
        return `<option value="${escapeHtml(entry.id)}" ${entry.id === state.selectedUnitId ? "selected" : ""}>${escapeHtml(entry.title + suffix)}</option>`;
      })
      .join("");

    syncLobbyActionAvailability();
  }

  function getComprehensiveSpecForUnitId(unitId) {
    const m = String(unitId || "").match(/^g([6-9])-(mid1|fin1|mid2|fin2)$/);
    if (!m) return null;
    const spec = COMPREHENSIVE_REVIEW_SPECS.find((s) => s.suffix === m[2]);
    return spec ? { grade: m[1], spec } : null;
  }

  function getListeningLessonForUnit(unit) {
    if (!unit || !window.LISTENING_DATA) return null;
    if (Object.prototype.hasOwnProperty.call(window.LISTENING_DATA, unit.id)) {
      return window.LISTENING_DATA[unit.id];
    }
    const comp = getComprehensiveSpecForUnitId(unit.id);
    if (!comp) return null;
    const pool = comp.spec.unitNums
      .map((n) => window.LISTENING_DATA[`g${comp.grade}-u${n}`])
      .filter((ls) => ls && Array.isArray(ls.mcq) && ls.mcq.length > 0 && Array.isArray(ls.gapfill));
    if (!pool.length) return null;

    const p1 = pool[Math.floor(Math.random() * pool.length)];
    const p2Pool = pool.filter((ls) => ls !== p1 && ls.part2 && Array.isArray(ls.part2.mcq) && ls.part2.mcq.length > 0);
    const p2Source = p2Pool.length
      ? p2Pool[Math.floor(Math.random() * p2Pool.length)]
      : pool.find((ls) => ls.part2 && Array.isArray(ls.part2.mcq) && ls.part2.mcq.length > 0);

    return {
      unitId: unit.id,
      title: unit.title || `Tổng ôn Nghe hiểu Khối ${comp.grade}`,
      subtitle: p2Source
        ? "Tổng ôn Nghe hiểu (2 phần • 14 câu)"
        : "Tổng ôn Nghe hiểu (8 câu)",
      audioUrl: p1.audioUrl,
      transcript: p1.transcript || [],
      mcq: p1.mcq || [],
      gapfill: p1.gapfill || [],
      part2: p2Source ? p2Source.part2 : undefined
    };
  }

  function getReadingLessonForUnit(unit) {
    if (!unit || !window.READING_DATA) return null;
    if (Object.prototype.hasOwnProperty.call(window.READING_DATA, unit.id)) {
      return window.READING_DATA[unit.id];
    }
    const comp = getComprehensiveSpecForUnitId(unit.id);
    if (!comp) return null;
    const pool = comp.spec.unitNums
      .map((n) => window.READING_DATA[`g${comp.grade}-u${n}`])
      .filter((rd) => rd && rd.cloze?.questions?.length > 0 && rd.comprehension?.questions?.length > 0);
    if (!pool.length) return null;

    const clozeSrc = pool[Math.floor(Math.random() * pool.length)];
    const compPool = pool.filter((rd) => rd !== clozeSrc);
    const compSrc = compPool.length
      ? compPool[Math.floor(Math.random() * compPool.length)]
      : clozeSrc;

    return {
      unitId: unit.id,
      title: unit.title || `Tổng ôn Đọc hiểu Khối ${comp.grade}`,
      subtitle: "Tổng ôn Cloze Test & Đọc hiểu • 10 câu",
      cloze: clozeSrc.cloze,
      comprehension: compSrc.comprehension
    };
  }

  function getGrammarProLessonForUnit(unit) {
    if (!unit || !window.GRAMMAR_PRO_DATA) return null;
    if (Object.prototype.hasOwnProperty.call(window.GRAMMAR_PRO_DATA, unit.id)) {
      return window.GRAMMAR_PRO_DATA[unit.id];
    }
    const comp = getComprehensiveSpecForUnitId(unit.id);
    if (!comp) return null;
    const byType = { verb_form: [], word_form: [], error_fix: [], rewrite: [] };
    comp.spec.unitNums.forEach((n) => {
      const gp = window.GRAMMAR_PRO_DATA[`g${comp.grade}-u${n}`];
      if (!gp || !Array.isArray(gp.items)) return;
      gp.items.forEach((it) => {
        if (byType[it.type]) byType[it.type].push(it);
      });
    });
    const combined = [
      ...shuffleArray([...byType.verb_form]).slice(0, 6),
      ...shuffleArray([...byType.word_form]).slice(0, 5),
      ...shuffleArray([...byType.error_fix]).slice(0, 3),
      ...shuffleArray([...byType.rewrite]).slice(0, 6)
    ];
    if (!combined.length) return null;

    return {
      unitId: unit.id,
      title: unit.title || `Tổng ôn Tự luận Khối ${comp.grade}`,
      subtitle: `Tổng ôn 4 dạng tự luận • ${combined.length} câu`,
      items: combined
    };
  }

  function advanceToNextRegularUnit(currentUnit) {
    if (!currentUnit) return null;
    if (getComprehensiveSpecForUnitId(currentUnit.id)) {
      return currentUnit;
    }
    const m = String(currentUnit.id || "").match(/^g([6-9])-u(\d+)$/);
    if (!m) return currentUnit;
    const gStr = m[1];
    const nextNum = (Number(m[2]) % 12) + 1;
    const nextId = `g${gStr}-u${nextNum}`;
    const entries = getDisplayUnitEntriesForGrade(gStr);
    if (entries.some((e) => e.id === nextId)) {
      state.selectedUnitId = nextId;
      if (dom.selectUnit) dom.selectUnit.value = nextId;
      syncLobbyActionAvailability();
      renderUnitMasteryBar();
      renderUnitPathBar();
      renderActivityCompletionBadges();
    }
    return getSelectedUnit();
  }

  function syncLobbyActionAvailability() {
    const unit = getSelectedUnit();
    const vLen = unit && Array.isArray(unit.vocab) ? unit.vocab.length : 0;
    if (dom.btnOpenFlashcards) {
      dom.btnOpenFlashcards.disabled = vLen === 0;
    }
    const hasListening = Boolean(getListeningLessonForUnit(unit));
    const hasReading = Boolean(getReadingLessonForUnit(unit));
    const hasGrammarPro = Boolean(getGrammarProLessonForUnit(unit));

    if (dom.skillsTierWrap) {
      dom.skillsTierWrap.classList.toggle("hidden", !hasListening && !hasReading && !hasGrammarPro);
    }
    if (dom.mockExamCtaTitle) {
      dom.mockExamCtaTitle.textContent =
        String(state.selectedGrade) === "9"
          ? "Đề Thi Thử Vào 10 (30 câu)"
          : `Đề Thi Thử Tổng Hợp Khối ${state.selectedGrade} (30 câu)`;
    }
    let nextNum = 6;
    if (dom.listeningCtaWrap) {
      dom.listeningCtaWrap.classList.toggle("hidden", !hasListening);
      if (hasListening) {
        if (dom.listeningCtaTitle) dom.listeningCtaTitle.textContent = `${nextNum}. Luyện nghe hiểu`;
        nextNum += 1;
      }
    }
    if (dom.readingCtaWrap) {
      dom.readingCtaWrap.classList.toggle("hidden", !hasReading);
      if (hasReading) {
        if (dom.readingCtaTitle) dom.readingCtaTitle.textContent = `${nextNum}. Luyện đọc hiểu`;
        nextNum += 1;
      }
    }
    if (dom.grammarProCtaWrap) {
      dom.grammarProCtaWrap.classList.toggle("hidden", !hasGrammarPro);
      if (hasGrammarPro) {
        if (dom.grammarProCtaTitle) dom.grammarProCtaTitle.textContent = `${nextNum}. Tự luận Ngữ pháp`;
        nextNum += 1;
      }
    }
    if (dom.mixedLessonTitle) {
      dom.mixedLessonTitle.textContent = `${nextNum}. Kiểm tra Unit (Trộn 12 câu)`;
    }
  }

  function renderModeCards() {
    const unit = getSelectedUnit();
    const styleMap = {
      "speed-match": "bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-200",
      "audio-spelling": "bg-fuchsia-50/90 border-fuchsia-500 ring-2 ring-fuchsia-200",
      "grammar-ninja": "bg-indigo-50/90 border-indigo-500 ring-2 ring-indigo-200",
      "sentence-builder": "bg-amber-50/90 border-amber-500 ring-2 ring-amber-200"
    };

    dom.modeCards.forEach((card) => {
      const mode = card.dataset.mode;
      const active = mode === state.selectedMode;
      const playable = isUnitPlayableForMode(unit, mode);
      card.disabled = !playable;
      card.className = `mode-card btn-game relative text-left py-3 px-3.5 sm:p-4 min-h-[54px] sm:min-h-[60px] rounded-2xl border-2 border-b-4 active:translate-y-0.5 transition-all flex items-center gap-3 shadow-xs ${
        !playable
          ? "bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed"
          : active
          ? styleMap[mode]
          : "bg-white hover:bg-slate-50 border-slate-200"
      }`;
    });
    renderActivityCompletionBadges();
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
      if (state.game.feedbackLockInterval) {
        clearInterval(state.game.feedbackLockInterval);
        state.game.feedbackLockInterval = null;
      }
      state.game.feedbackLocked = false;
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

  function getActivePowerupCount() {
    const g = state.game;
    return g ? g.powerup5050 : 0;
  }

  function consumePowerup5050() {
    const g = state.game;
    if (!g || g.powerup5050 <= 0) return false;
    g.powerup5050 -= 1;
    updateHUD();
    return true;
  }

  function startGame(practiceConfig = null, { skipGrammarGuide = false } = {}) {
    const isMistakeLoop = Boolean(practiceConfig);
    const isSmartReview = Boolean(practiceConfig?.isSmartReview);

    const grade = isMistakeLoop ? practiceConfig.grade : state.selectedGrade;
    const mode = isMistakeLoop ? practiceConfig.mode : state.selectedMode;
    const unit = isMistakeLoop ? practiceConfig.unit : getSelectedUnit();
    const pace = isMistakeLoop ? "practice" : "timed";

    if (!isMistakeLoop && !mode) return;

    let playerLabel = state.playerName;
    if (!isMistakeLoop) {
      const rawInput = state.isEditingName ? dom.inputPlayerName.value : (state.playerName || dom.inputPlayerName.value);
      const name = normalizeStudentName(rawInput);
      if (!name) {
        state.isEditingName = true;
        renderPlayerNameUI();
        dom.nameError.classList.remove("hidden");
        dom.inputPlayerName.classList.add("animate-shake", "border-rose-500", "ring-4", "ring-rose-100");
        dom.inputPlayerName.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => dom.inputPlayerName.focus(), 180);
        setTimeout(() => dom.inputPlayerName.classList.remove("animate-shake"), 450);
        showGlobalToast("Con nhập Họ tên & Lớp ở Bước 1 trước nhé!");
        sound.playWrong();
        return;
      }
      dom.nameError.classList.add("hidden");
      dom.inputPlayerName.classList.remove("border-rose-500", "ring-4", "ring-rose-100");
      dom.inputPlayerName.value = name;
      state.playerName = name;
      state.playerClass = parseNameAndClass(name).className || "";
      state.isEditingName = false;
      safeStorageSet(STORAGE_KEYS.PLAYER_NAME, name);
      renderPlayerNameUI();
      syncStreakFromCloud();
      playerLabel = name;
    }

    if (!isUnitPlayableForMode(unit, mode)) return;

    // Pop-up tự động 'Bí kíp Ngữ pháp Siêu tốc' trước khi bắt đầu đếm giờ Grammar Ninja
    if (
      !isMistakeLoop &&
      !unit.isComprehensiveReview &&
      mode === "grammar-ninja" &&
      !skipGrammarGuide &&
      window.VGAGrammarGuide &&
      typeof window.VGAGrammarGuide.open === "function"
    ) {
      sound.playClick();
      window.VGAGrammarGuide.open({
        unit,
        grade,
        inGame: false,
        preStart: true,
        isTimedPenalty: false
      });
      return;
    }

    abortCurrentGame();
    sound.playClick();
    speech.unlock();

    const audioSpellingSelection =
      mode === "audio-spelling" ? selectAudioSpellingVocab(unit, isMistakeLoop) : null;
    const speedMatchSelection =
      mode === "speed-match" ? selectSpeedMatchVocab(unit, isMistakeLoop) : null;
    const grammarSelection =
      mode === "grammar-ninja" ? selectGrammarNinjaItems(unit, isMistakeLoop) : null;
    const sentenceSelection =
      mode === "sentence-builder" ? selectSentenceBuilderItems(unit, isMistakeLoop) : null;
    const mixedSelection =
      mode === "mixed-lesson" ? buildMixedLessonQueue(unit, grade) : null;

    const totalTarget =
      mode === "mixed-lesson"
        ? mixedSelection.length
        : mode === "audio-spelling"
        ? audioSpellingSelection.length
        : mode === "speed-match"
        ? speedMatchSelection.length
        : mode === "grammar-ninja"
        ? grammarSelection.length
        : sentenceSelection.length;

    state.game = {
      isMistakeLoop,
      isSmartReview,
      sessionMissedKeys: new Set(),
      isPractice: isMistakeLoop,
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
      feedbackLocked: false,
      feedbackLockInterval: null,
      currentFeedbackSpeakText: "",
      currentFeedbackSpeakAudio: "",
      score: 0,
      streak: 0,
      maxStreak: 0,
      powerup5050: 0,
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

    dom.hudModeTitle.textContent = `${MODE_META[mode].name} — ${MODE_META[mode].shortName}${
      tagParts.length ? ` [${tagParts.join(" • ")}]` : ""
    }`;
    dom.hudUnitSubtitle.textContent = `${playerLabel} • Khối ${grade} • ${unit.title}`;

    hideFeedback();
    switchScreen("arena");

    if (mode === "mixed-lesson") {
      initMixedLesson(mixedSelection);
    } else if (mode === "audio-spelling") {
      initAudioSpelling(audioSpellingSelection);
    } else if (mode === "speed-match") {
      initSpeedMatch(speedMatchSelection);
    } else if (mode === "grammar-ninja") {
      initGrammarNinja(grammarSelection);
    } else if (mode === "sentence-builder") {
      initSentenceBuilder(sentenceSelection);
    }

    updateHUD();
    startTimer();
  }

  function startTimer() {
    stopActiveTimer();
    const g = state.game;
    if (!g || g.isMistakeLoop) return;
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

  function registerCorrect({ isRetry = false, countAsCompleted = true } = {}) {
    const g = state.game;

    if (isRetry) {
      if (countAsCompleted) {
        g.completedCount += 1;
      }
      sound.playCorrect(1);
      showScorePopup("✓ Đã sửa (+0đ)");
      showAnswerReaction("happy");
      updateHUD();
      return;
    }

    const basePoints = TIMED_BASE_POINTS;
    g.streak += 1;
    if (g.streak > g.maxStreak) g.maxStreak = g.streak;
    const currentStreak = g.streak;

    const mult = getMultiplier(currentStreak);
    const gained = basePoints * mult;
    g.score += gained;
    g.correctCount += 1;
    if (countAsCompleted) g.completedCount += 1;

    if (currentStreak > 0 && currentStreak % 5 === 0) {
      g.powerup5050 += 1;
      showGlobalToast(`⚡ Combo x${currentStreak}! Tự động nhận quyền trợ giúp 50/50 cho câu tiếp theo!`);
    }

    sound.playCorrect(currentStreak);
    showScorePopup(`+${gained}${mult > 1 ? ` (x${mult}!)` : ""}`);

    showAnswerReaction("happy");
    updateHUD();
  }

  function applyHintPenalty(points = HINT_WORD_COST) {
    const g = state.game;
    if (!g) return;
    g.score = Math.max(0, g.score - points);
    showScorePopup(`-${points}đ`, true);
    updateHUD();
  }

  function registerWrong(wrongRecord, sourceBucket = null, sourceObj = null, { countAsCompleted = true } = {}) {
    const g = state.game;
    g.streak = 0;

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

    if (sourceBucket && sourceObj) {
      const srsKey = srs._entityKey(sourceBucket, sourceObj);
      if (srsKey) g.sessionMissedKeys.add(srsKey);
      srs.recordWrong(g.grade, sourceBucket, sourceObj);
    }

    sound.playWrong();
    showAnswerReaction("sad");
    updateHUD();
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

  function updateHUD() {
    const g = state.game;
    if (!g) return;

    const displayScore = g.score;
    const displayStreak = g.streak;
    dom.hudScore.textContent = displayScore.toLocaleString("vi-VN");

    const pwr = getActivePowerupCount();
    dom.hudPowerupBadge.classList.toggle("hidden", pwr <= 0);
    if (pwr > 0) {
      dom.hudPowerupText.textContent = `50/50 x${pwr}`;
    }

    const mult = getMultiplier(displayStreak);
    if (mult === 3) {
      dom.hudStreakBox.className =
        "inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] rounded-xl sm:rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white border-2 border-rose-600 font-black text-sm sm:text-base whitespace-nowrap tabular-nums shadow-md animate-pop";
      dom.hudStreakText.textContent = `Streak x3 (${displayStreak})`;
    } else if (mult === 2) {
      dom.hudStreakBox.className =
        "inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] rounded-xl sm:rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white border-2 border-amber-500 font-black text-sm sm:text-base whitespace-nowrap tabular-nums shadow-sm animate-pop";
      dom.hudStreakText.textContent = `Streak x2 (${displayStreak})`;
    } else {
      dom.hudStreakBox.className =
        "inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] rounded-xl sm:rounded-2xl bg-slate-100 text-slate-700 border-2 border-slate-200 font-black text-sm sm:text-base whitespace-nowrap tabular-nums transition-all";
      dom.hudStreakText.textContent = displayStreak > 0 ? `Chuỗi ${displayStreak}` : "x1";
    }

    if (g.isMistakeLoop) {
      dom.hudTimerText.textContent = "∞ Ôn 100%";
      dom.hudTimeBar.style.width = "100%";
      dom.hudTimeBar.className = "h-full bg-sky-500 rounded-full transition-all duration-200";
      dom.hudTimerBox.className =
        "inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-xl sm:rounded-2xl bg-sky-50 text-sky-700 border-2 border-sky-200 font-black text-sm sm:text-base whitespace-nowrap justify-center";
      dom.hudTimerPausedTag.classList.add("hidden");
    } else {
      dom.hudTimerText.textContent = formatStopwatch(g.elapsedSec);
      dom.hudTimeBar.style.width = "100%";
      dom.hudTimerPausedTag.classList.toggle("hidden", !g.paused);
      dom.hudTimerBox.className =
        "inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-xl sm:rounded-2xl bg-emerald-50 text-emerald-700 border-2 border-emerald-200 font-black text-sm sm:text-lg min-w-[78px] sm:min-w-[88px] whitespace-nowrap tabular-nums justify-center transition-colors";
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
    speakAudio = "",
    extraExample,
    maskBoard = false,
    continueLabel = "Tiếp tục (Enter)",
    onContinue
  }) {
    const g = state.game;
    if (!g) return;
    if (dom.toastGlobal) {
      clearTimeout(showGlobalToast._tid);
      dom.toastGlobal.classList.add("hidden");
    }
    setGamePaused(true);
    g.locked = true;
    g.currentFeedbackSpeakText = speakText || "";
    g.currentFeedbackSpeakAudio = speakAudio || "";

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

    if (g.feedbackLockInterval) {
      clearInterval(g.feedbackLockInterval);
      g.feedbackLockInterval = null;
    }
    const lockSeconds = status === "wrong" ? 2 : 0;
    g.feedbackLocked = lockSeconds > 0;
    const initialBtnText = lockSeconds > 0 ? `Câu tiếp theo (${lockSeconds}s...)` : continueLabel;

    dom.feedbackDrawerContent.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5">
        <div class="space-y-1.5 flex-1 min-w-0">
          <div class="flex items-center gap-2 font-black text-base sm:text-xl ${
            isCorrect ? "text-emerald-700" : "text-rose-700"
          }">
            <i data-lucide="${isCorrect ? "check-circle-2" : "alert-circle"}" class="w-6 h-6 shrink-0"></i>
            <span>${escapeHtml(title)}</span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            ${
              correctAnswer
                ? `<span class="drawer-answer-pill px-3 py-1 rounded-xl bg-white/90 text-slate-900 border border-black/10 font-black text-xs sm:text-sm shadow-sm break-words max-w-full">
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

        <button type="button" id="btn-feedback-continue" ${lockSeconds > 0 ? "disabled" : ""}
          class="btn-game w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl border-2 border-b-4 font-black text-sm sm:text-base shadow-md ${btnClass}">
          <span id="btn-feedback-continue-label">${escapeHtml(initialBtnText)}</span>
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
      speakBtn.addEventListener("click", () =>
        speech.speak(speakText, { audioUrl: speakAudio || "", userInitiated: true, immediate: true })
      );
    }

    const continueBtn = document.getElementById("btn-feedback-continue");
    const continueLabelEl = document.getElementById("btn-feedback-continue-label");

    if (lockSeconds > 0 && continueBtn) {
      let rem = lockSeconds;
      g.feedbackLockInterval = setInterval(() => {
        if (!state.game || state.game !== g || g.finished) {
          clearInterval(g.feedbackLockInterval);
          g.feedbackLockInterval = null;
          return;
        }
        rem -= 1;
        if (rem <= 0) {
          clearInterval(g.feedbackLockInterval);
          g.feedbackLockInterval = null;
          g.feedbackLocked = false;
          continueBtn.disabled = false;
          if (continueLabelEl) continueLabelEl.textContent = continueLabel;
        } else if (continueLabelEl) {
          continueLabelEl.textContent = `Câu tiếp theo (${rem}s...)`;
        }
      }, 1000);
    }

    const proceed = () => {
      if (!state.game || state.game !== g || g.finished || g.feedbackLocked) return;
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
      if (state.game.feedbackLockInterval) {
        clearInterval(state.game.feedbackLockInterval);
        state.game.feedbackLockInterval = null;
      }
      state.game.feedbackLocked = false;
      state.game.pendingContinue = null;
      state.game.currentFeedbackSpeakText = "";
      state.game.currentFeedbackSpeakAudio = "";
    }
  }

  /* --------------------------------------------------------------------------
   * 6A-0. CHẾ ĐỘ v6.0: NGHE & GHÉP TỪ (AUDIO SPELLING • 15 TỪ/VÁN)
   * -------------------------------------------------------------------------- */
  const AUDIO_SPELLING_ROUND_LIMIT = 15;
  const AS_HINT_COST = 10;

  function selectAudioSpellingVocab(unit, isMistakeLoop = false) {
    const allVocab = Array.isArray(unit?.vocab) ? unit.vocab : [];
    if (isMistakeLoop) return shuffleArray(allVocab);
    const limit = unit?.isComprehensiveReview ? COMPREHENSIVE_ROUND_LIMIT : AUDIO_SPELLING_ROUND_LIMIT;
    if (allVocab.length <= limit) return shuffleArray(allVocab);
    return unit?.isComprehensiveReview ? sampleBalancedItems(allVocab, limit) : shuffleArray(allVocab).slice(0, limit);
  }

  function normalizeSpellingChar(ch) {
    return String(ch || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function normalizeSpellingPhrase(str, looseSeparators = false) {
    let out = String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'");
    if (looseSeparators) {
      out = out.replace(/[-']/g, " ");
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function isSpellingTokenMatch(builtToken, targetWordText) {
    const attempt = String(builtToken || "").trim();
    const target = String(targetWordText || "").trim();
    if (!attempt || !target) return false;
    return (
      normalizeSpellingPhrase(attempt, false) === normalizeSpellingPhrase(target, false) ||
      normalizeSpellingPhrase(attempt, true) === normalizeSpellingPhrase(target, true)
    );
  }

  function isSpellingPhraseMatch(attempt, targetPhrase) {
    const raw = String(attempt || "").trim();
    const target = String(targetPhrase || "").trim();
    if (!raw || !target) return false;
    return (
      normalizeSpellingPhrase(raw, false) === normalizeSpellingPhrase(target, false) ||
      normalizeSpellingPhrase(raw, true) === normalizeSpellingPhrase(target, true)
    );
  }

  function isFillableSpellingChar(ch) {
    return /[\p{L}\p{N}]/u.test(String(ch || ""));
  }

  function buildClozeExample(example, word) {
    const cleanEx = String(example || "").trim();
    const cleanWord = String(word || "").trim();
    if (!cleanEx || !cleanWord) return { matched: false, html: "" };

    const escaped = escapeRegExp(cleanWord);
    const re = new RegExp(`(^|[^A-Za-z0-9])(${escaped})(?=$|[^A-Za-z0-9])`, "i");
    if (!re.test(cleanEx)) return { matched: false, html: "" };

    const m = re.exec(cleanEx);
    const prefix = m ? m[1] : "";
    const before = cleanEx.slice(0, m.index) + prefix;
    const after = cleanEx.slice(m.index + m[0].length);
    return {
      matched: true,
      html: `${escapeHtml(before)}<span class="inline-block px-2.5 py-0.5 mx-0.5 rounded-lg bg-indigo-100 text-indigo-800 border border-indigo-300 font-black tracking-wider">_______</span>${escapeHtml(after)}`
    };
  }

  function buildWordLengthPattern(word) {
    return String(word || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((tok) =>
        Array.from(tok)
          .map((ch) => (isFillableSpellingChar(ch) ? "_" : ch))
          .join(" ")
      )
      .join("   ");
  }

  function buildAudioSpellingModel(item, idSuffix = "", isRetry = false) {
    const rawWord = String(item?.word || "").trim();
    const rawTokens = rawWord.split(/\s+/).filter(Boolean);
    const tokens = rawTokens.map((wordText, tokenIdx) => {
      const chars = Array.from(wordText).map((ch, charIdx) => {
        const fillable = isFillableSpellingChar(ch);
        return {
          char: ch,
          norm: normalizeSpellingChar(ch),
          fixed: !fillable,
          charIdx
        };
      });
      const fillableList = chars
        .filter((c) => !c.fixed)
        .map((c, idx) => ({
          id: `as-t${tokenIdx}-c${idx}${idSuffix}`,
          char: c.char,
          norm: c.norm
        }));
      return {
        wordText,
        chars,
        bank: shuffleArray(fillableList)
      };
    });

    const tokenStates = tokens.map((t) => ({
      slots: t.chars.map((c) => (c.fixed ? "__FIXED__" : null)),
      hintedPositions: new Set()
    }));

    return {
      raw: item,
      id: item?.id || "",
      word: rawWord,
      phonetic: item?.phonetic || "",
      meaning: item?.meaning || "",
      example: item?.example || "",
      audio: item?.audio || "",
      tokens,
      tokenStates,
      srsBox: Number.isFinite(Number(item?.srsBox)) ? Number(item.srsBox) : 0,
      isRetry: Boolean(isRetry || item?.isRetry)
    };
  }

  function initAudioSpelling(vocabOverride = null) {
    const g = state.game;
    const sourceList = Array.isArray(vocabOverride)
      ? vocabOverride
      : selectAudioSpellingVocab(g.unit, g.isMistakeLoop);
    const items = sourceList.map((v, idx) =>
      buildAudioSpellingModel(v, `-i${idx}`, Boolean(v?.isRetry))
    );
    const firstBox = items[0]?.srsBox || 0;

    g.modeData = {
      items,
      currentIndex: 0,
      inputMode: g.isSmartReview && firstBox >= 2 ? "type" : "tap", // Progressive Recall
      activeTokenIndex: 0,
      typedValue: "",
      solvedCorrectly: false,
      usedHintCount: 0
    };

    renderAudioSpelling({ autoSpeak: true });
  }

  function setAudioSpellingSpeakerState(isSpeaking) {
    const btn = document.getElementById("btn-as-speak");
    const badge = document.getElementById("as-speaking-badge");
    if (btn) btn.classList.toggle("speaking-pulse", Boolean(isSpeaking));
    if (badge) badge.classList.toggle("hidden", !isSpeaking);
  }

  function playCurrentAudioSpelling({ userInitiated = false } = {}) {
    const g = state.game;
    if (!g || g.mode !== "audio-spelling") return;
    const md = g.modeData;
    const item = md?.items?.[md.currentIndex];
    if (!item) return;

    speech.speak(item.word, {
      audioUrl: item.audio || "",
      userInitiated,
      immediate: true,
      onStart: () => setAudioSpellingSpeakerState(true),
      onEnd: () => setAudioSpellingSpeakerState(false)
    });
  }

  function renderAudioSpelling({ autoSpeak = false } = {}) {
    const g = state.game;
    const md = g.modeData;
    const item = md.items[md.currentIndex];
    if (!item) return;

    const activeToken = item.tokens[md.activeTokenIndex] || item.tokens[0];
    const activeState = item.tokenStates[md.activeTokenIndex] || item.tokenStates[0];
    const usedIdsInActive = new Set(
      (activeState?.slots || []).filter((v) => v && v !== "__FIXED__")
    );
    const hasTypedOrPlaced =
      md.inputMode === "type"
        ? md.typedValue.trim().length > 0
        : (activeState?.slots || []).some((v) => v && v !== "__FIXED__");

    const phraseSlotsHtml = item.tokens
      .map((tok, tIdx) => {
        const st = item.tokenStates[tIdx];
        const isCurrent = tIdx === md.activeTokenIndex;
        const isDone = tIdx < md.activeTokenIndex || md.solvedCorrectly;
        const charBoxes = tok.chars
          .map((c, cIdx) => {
            if (c.fixed) {
              return `<span class="inline-flex items-center justify-center px-1 text-lg sm:text-xl font-black text-slate-400 select-none">${escapeHtml(c.char)}</span>`;
            }
            const tileId = st.slots[cIdx];
            const tileObj = tileId ? tok.bank.find((b) => b.id === tileId) : null;
            const isHinted = st.hintedPositions.has(cIdx);
            const slotStyle = isDone
              ? "as-slot-locked !bg-emerald-50 !border-emerald-500 !text-emerald-800"
              : tileObj
              ? isHinted
                ? "as-slot-locked !bg-emerald-50 !border-emerald-500 !text-emerald-800"
                : "as-slot-filled !bg-indigo-50 !border-indigo-500 !text-indigo-900 cursor-pointer"
              : isCurrent
              ? "border-indigo-300 text-slate-400"
              : "border-slate-300 text-slate-400";
            return `
              <button type="button"
                data-as-slot-token="${tIdx}"
                data-as-slot-idx="${cIdx}"
                ${!isCurrent || !tileObj || isHinted || g.locked ? "disabled" : ""}
                class="as-slot btn-game min-w-[34px] sm:min-w-[44px] h-10 sm:h-12 px-1.5 sm:px-2 rounded-xl bg-slate-50 border-2 border-b-4 font-black text-base sm:text-xl flex items-center justify-center transition ${slotStyle}">
                ${tileObj ? escapeHtml(tileObj.char.toUpperCase()) : "_"}
              </button>
            `;
          })
          .join("");

        return `
          <div class="max-w-full inline-flex flex-wrap items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl ${
            isCurrent && item.tokens.length > 1
              ? "bg-indigo-50 ring-2 ring-indigo-400"
              : isDone && item.tokens.length > 1
              ? "bg-emerald-50/80"
              : ""
          }">
            ${charBoxes}
          </div>
        `;
      })
      .join("");

    const bankHtml = (activeToken?.bank || [])
      .map((tile) => {
        const used = usedIdsInActive.has(tile.id);
        return `
          <button type="button"
            data-as-tile-id="${escapeHtml(tile.id)}"
            ${used || g.locked ? "disabled" : ""}
            class="as-tile btn-game min-w-[40px] sm:min-w-[48px] h-11 sm:h-12 px-2 sm:px-2.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-900 border-2 border-b-4 border-slate-300 font-black text-lg sm:text-xl flex items-center justify-center shadow-sm transition ${
              used ? "opacity-25 pointer-events-none scale-95" : "cursor-pointer"
            }">
            ${escapeHtml(tile.char.toUpperCase())}
          </button>
        `;
      })
      .join("");

    dom.arenaStage.innerHTML = `
      <div class="as-stage rounded-3xl bg-gradient-to-br from-fuchsia-50/80 via-white to-indigo-50/80 border-2 border-fuchsia-200/80 p-3 sm:p-6 space-y-3 sm:space-y-5 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200 font-extrabold text-xs sm:text-sm">
              <i data-lucide="headphones" class="w-4 h-4"></i>
              <span>Từ ${md.currentIndex + 1} / ${md.items.length}</span>
            </span>
            ${
              item.isRetry
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 font-black text-xs sm:text-sm">
                    🔁 Làm lại câu vừa sai
                  </span>`
                : ""
            }
            ${
              g.isSmartReview
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-violet-100 text-violet-800 border border-violet-200 font-black text-xs">
                    🧠 Box ${item.srsBox}${item.srsBox >= 2 ? " • Active Recall" : ""}
                  </span>`
                : ""
            }
          </div>

          <button type="button" id="btn-as-mode-toggle"
            class="btn-game inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 border-b-4 font-bold text-xs sm:text-sm">
            <i data-lucide="${md.inputMode === "tap" ? "keyboard" : "pointer"}" class="w-4 h-4 text-fuchsia-600"></i>
            <span>${md.inputMode === "tap" ? "Tự gõ phím" : "Chạm ghép chữ"}</span>
          </button>
        </div>

        <!-- Vùng nghe phát âm + nghĩa tiếng Việt -->
        <div class="flex flex-col items-center text-center gap-3 py-2">
          <div class="flex flex-col items-center gap-2">
            <button type="button" id="btn-as-speak" aria-label="Nghe lại từ vựng"
              class="btn-game w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white border-2 border-fuchsia-700 border-b-4 flex items-center justify-center shadow-lg">
              <i data-lucide="volume-2" class="w-8 h-8 sm:w-9 sm:h-9"></i>
            </button>
            <div class="min-h-[20px] flex flex-wrap items-center justify-center gap-2">
              <span id="as-speaking-badge" class="hidden inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200 text-xs font-extrabold">
                🔊 Đang đọc...
              </span>
              <span class="text-xs font-bold text-slate-500">Bấm loa hoặc phím <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-700">R</kbd> để nghe lại</span>
            </div>
          </div>

          <div class="px-4 py-2.5 rounded-2xl bg-white border-2 border-indigo-100 max-w-xl shadow-sm">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 mb-0.5">Nghĩa tiếng Việt</div>
            <div class="text-lg sm:text-xl font-black text-slate-900 leading-snug">${escapeHtml(item.meaning)}</div>
          </div>
        </div>

        ${
          md.inputMode === "tap"
            ? `
          <!-- Ô chữ cái toàn cụm -->
          <div class="space-y-3">
            ${
              item.tokens.length > 1
                ? `<div class="text-center text-xs font-extrabold text-indigo-700">
                    Cụm ${item.tokens.length} từ — Đang ghép từ ${md.activeTokenIndex + 1}/${item.tokens.length}
                  </div>`
                : ""
            }
            <div id="as-slots-container" class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 p-3 sm:p-4 rounded-2xl bg-white/90 border-2 border-indigo-100">
              ${phraseSlotsHtml}
            </div>

            <!-- Ngân hàng chữ cái (chỉ cho từ đang active) -->
            <div id="as-bank-container" class="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-1">
              ${bankHtml}
            </div>

            <!-- Thanh công cụ Tap -->
            <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
              <button type="button" id="btn-as-hint" ${g.locked || md.solvedCorrectly ? "disabled" : ""}
                class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-300 border-b-4 font-black text-xs sm:text-sm disabled:opacity-40">
                <i data-lucide="lightbulb" class="w-4 h-4"></i>
                <span>Gợi ý 1 chữ (-${AS_HINT_COST}đ)</span>
              </button>
              <button type="button" id="btn-as-clear" ${!hasTypedOrPlaced || g.locked ? "disabled" : ""}
                class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-300 border-b-4 font-bold text-xs sm:text-sm disabled:opacity-40">
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                <span>Xóa từ</span>
              </button>
              <button type="button" id="btn-as-skip" ${g.locked || md.solvedCorrectly ? "disabled" : ""}
                class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-rose-300 border-b-4 font-bold text-xs sm:text-sm disabled:opacity-40">
                <i data-lucide="skip-forward" class="w-4 h-4"></i>
                <span>Bỏ qua</span>
              </button>
            </div>
          </div>
        `
            : `
          <!-- Chế độ tự gõ phím (hỗ trợ Cloze khi ôn Box >= 2) -->
          ${(() => {
            if (!g.isSmartReview || item.srsBox < 2) return "";
            const cloze = buildClozeExample(item.example, item.word);
            if (cloze.matched) {
              return `
                <div class="p-3.5 rounded-2xl bg-white/95 border-2 border-indigo-200 text-center max-w-xl mx-auto space-y-1">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Điền từ vào câu ví dụ</div>
                  <div class="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">${cloze.html}</div>
                </div>
              `;
            }
            return `
              <div class="text-center font-mono text-base sm:text-lg font-black tracking-wider text-indigo-700 bg-white/90 px-4 py-2 rounded-xl border border-indigo-200 max-w-md mx-auto">
                ${escapeHtml(buildWordLengthPattern(item.word))}
              </div>
            `;
          })()}
          <form id="as-type-form" class="space-y-3 max-w-md mx-auto">
            <input id="as-input" type="text"
              value="${escapeHtml(md.typedValue)}"
              placeholder="Gõ từ hoặc cụm từ bạn nghe được..."
              autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
              ${g.locked || md.solvedCorrectly ? "disabled" : ""}
              class="w-full px-4 py-3.5 rounded-2xl bg-white text-slate-900 placeholder-slate-400 border-2 border-indigo-300 focus:border-indigo-600 focus:outline-none text-center text-lg sm:text-xl font-black tracking-wide" />
            <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button type="submit" id="btn-as-submit" ${g.locked || md.solvedCorrectly ? "disabled" : ""}
                class="btn-game inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-emerald-600 border-b-4 font-black text-sm shadow disabled:opacity-40">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                <span>Kiểm tra (Enter)</span>
              </button>
              <button type="button" id="btn-as-skip" ${g.locked || md.solvedCorrectly ? "disabled" : ""}
                class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-rose-300 border-b-4 font-bold text-sm disabled:opacity-40">
                <i data-lucide="skip-forward" class="w-4 h-4"></i>
                <span>Bỏ qua</span>
              </button>
            </div>
          </form>
        `
        }
      </div>
    `;
    renderIcons(dom.arenaStage);

    const btnSpeak = document.getElementById("btn-as-speak");
    if (btnSpeak) {
      btnSpeak.addEventListener("click", () => {
        sound.playClick();
        playCurrentAudioSpelling({ userInitiated: true });
      });
    }

    const btnToggle = document.getElementById("btn-as-mode-toggle");
    if (btnToggle) {
      btnToggle.addEventListener("click", () => {
        if (g.locked) return;
        sound.playClick();
        md.inputMode = md.inputMode === "tap" ? "type" : "tap";
        renderAudioSpelling({ autoSpeak: false });
      });
    }

    if (md.inputMode === "tap") {
      dom.arenaStage.querySelectorAll("[data-as-tile-id]").forEach((btn) => {
        btn.addEventListener("click", () => handleAudioSpellingTapTile(btn.dataset.asTileId));
      });
      dom.arenaStage.querySelectorAll("[data-as-slot-idx]").forEach((btn) => {
        btn.addEventListener("click", () =>
          handleAudioSpellingRemoveSlot(Number(btn.dataset.asSlotToken), Number(btn.dataset.asSlotIdx))
        );
      });
      const btnHint = document.getElementById("btn-as-hint");
      if (btnHint) btnHint.addEventListener("click", handleAudioSpellingHint);

      const btnClear = document.getElementById("btn-as-clear");
      if (btnClear) {
        btnClear.addEventListener("click", () => {
          if (g.locked) return;
          sound.playClick();
          const st = item.tokenStates[md.activeTokenIndex];
          item.tokens[md.activeTokenIndex].chars.forEach((c, idx) => {
            if (!c.fixed && !st.hintedPositions.has(idx)) {
              st.slots[idx] = null;
            }
          });
          renderAudioSpelling({ autoSpeak: false });
        });
      }
    } else {
      const inputEl = document.getElementById("as-input");
      if (inputEl) {
        inputEl.addEventListener("input", () => {
          md.typedValue = inputEl.value;
        });
        if (!g.locked && !md.solvedCorrectly) {
          setTimeout(() => inputEl.focus(), 40);
        }
      }
      const formEl = document.getElementById("as-type-form");
      if (formEl) {
        formEl.addEventListener("submit", (e) => {
          e.preventDefault();
          handleAudioSpellingTypeSubmit();
        });
      }
    }

    const btnSkip = document.getElementById("btn-as-skip");
    if (btnSkip) {
      btnSkip.addEventListener("click", handleAudioSpellingSkip);
    }

    if (autoSpeak) {
      scheduleGameTimeout(() => {
        if (state.game === g && !g.finished && !g.locked) {
          playCurrentAudioSpelling({ userInitiated: false });
        }
      }, 120);
    }
  }

  function advanceAudioSpellingToNext() {
    const g = state.game;
    const md = g.modeData;
    md.currentIndex += 1;
    md.activeTokenIndex = 0;
    md.typedValue = "";
    md.solvedCorrectly = false;
    md.usedHintCount = 0;
    if (md.currentIndex < md.items.length) {
      if (g.isSmartReview) {
        const nextBox = md.items[md.currentIndex]?.srsBox || 0;
        md.inputMode = nextBox >= 2 ? "type" : "tap";
      }
      renderAudioSpelling({ autoSpeak: true });
    } else {
      finishGame(true);
    }
  }

  function completeAudioSpellingSuccess(item) {
    const g = state.game;
    const md = g.modeData;
    md.solvedCorrectly = true;
    g.locked = true;
    registerCorrect({ isRetry: Boolean(item.isRetry) });
    if (item.raw) {
      const k = srs._entityKey("vocab", item.raw);
      srs.recordCorrect(g.grade, "vocab", item.raw, {
        isRetry: Boolean(item.isRetry),
        isSmartReview: g.isSmartReview,
        wasMissedInSession: g.sessionMissedKeys.has(k)
      });
    }

    const winTitle = state.lastReactionText || pickTrendyReactionMessage("happy");

    showFeedbackDrawer({
      status: "correct",
      title: winTitle,
      correctAnswer: formatWordWithPhonetic(item.word, item.phonetic),
      explanation: `Nghĩa tiếng Việt: ${item.meaning}`,
      extraExample: item.example ? `Ví dụ: "${item.example}"` : "",
      speakText: item.word,
      speakAudio: item.audio || "",
      onContinue: advanceAudioSpellingToNext
    });
  }

  function revealAudioSpellingWrongAndShowDrawer(item, attemptText, customTitle = null) {
    const g = state.game;
    const md = g.modeData;

    showFeedbackDrawer({
      status: "wrong",
      title: customTitle || `${state.lastReactionText || pickTrendyReactionMessage("sad")} — Xem đáp án chuẩn nhé:`,
      correctAnswer: formatWordWithPhonetic(item.word, item.phonetic),
      explanation: `Nghĩa tiếng Việt: ${item.meaning}${attemptText ? ` (Bạn vừa ghép: "${attemptText}")` : ""}`,
      extraExample: item.example ? `Ví dụ: "${item.example}"` : "",
      speakText: item.word,
      speakAudio: item.audio || "",
      onContinue: () => {
        md.items.push(buildAudioSpellingModel(item.raw, `-r${Date.now()}`, true));
        updateHUD();
        advanceAudioSpellingToNext();
      }
    });
  }

  function handleAudioSpellingTapTile(tileId) {
    const g = state.game;
    if (!g || g.mode !== "audio-spelling" || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.solvedCorrectly) return;
    const item = md.items[md.currentIndex];
    const tok = item?.tokens?.[md.activeTokenIndex];
    const st = item?.tokenStates?.[md.activeTokenIndex];
    if (!tok || !st) return;

    const emptyIdx = st.slots.findIndex((v) => v === null);
    if (emptyIdx === -1) return;

    sound.playClick();
    st.slots[emptyIdx] = tileId;

    const stillEmpty = st.slots.some((v) => v === null);
    if (stillEmpty) {
      renderAudioSpelling({ autoSpeak: false });
      return;
    }

    // Đã điền đủ tất cả ô của từ hiện tại -> kiểm tra chính tả của từ này
    const builtWord = tok.chars
      .map((c, idx) => {
        if (c.fixed) return c.char;
        const tObj = tok.bank.find((b) => b.id === st.slots[idx]);
        return tObj ? tObj.char : "";
      })
      .join("");

    const isTokenMatch = isSpellingTokenMatch(builtWord, tok.wordText);

    if (isTokenMatch) {
      if (md.activeTokenIndex + 1 < item.tokens.length) {
        md.activeTokenIndex += 1;
        renderAudioSpelling({ autoSpeak: false });
      } else {
        renderAudioSpelling({ autoSpeak: false });
        completeAudioSpellingSuccess(item);
      }
      return;
    }

    // Sai chính tả trên từ hiện tại
    const fullAttempt = item.tokens
      .map((t, tIdx) => {
        if (tIdx < md.activeTokenIndex) return t.wordText;
        if (tIdx === md.activeTokenIndex) return builtWord;
        return "...";
      })
      .join(" ");

    g.locked = true;
    registerWrong(
      {
        key: `as-${item.id}`,
        prompt: `Nghe & ghép từ: ${item.meaning}`,
        yourAnswer: fullAttempt,
        correctAnswer: formatWordWithPhonetic(item.word, item.phonetic),
        explanation: item.example ? `Ví dụ: "${item.example}"` : `Nghĩa tiếng Việt: ${item.meaning}`,
        speakText: item.word,
        speakAudio: item.audio || ""
      },
      "vocab",
      item.raw
    );
    renderAudioSpelling({ autoSpeak: false });
    revealAudioSpellingWrongAndShowDrawer(item, fullAttempt);
  }

  function handleAudioSpellingRemoveSlot(tokenIdx, slotIdx) {
    const g = state.game;
    if (!g || g.mode !== "audio-spelling" || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.solvedCorrectly) return;
    if (tokenIdx !== md.activeTokenIndex) return;
    const item = md.items[md.currentIndex];
    const st = item?.tokenStates?.[tokenIdx];
    if (!st || st.hintedPositions.has(slotIdx)) return;
    const val = st.slots[slotIdx];
    if (!val || val === "__FIXED__") return;

    sound.playClick();
    st.slots[slotIdx] = null;
    renderAudioSpelling({ autoSpeak: false });
  }

  function handleAudioSpellingHint() {
    const g = state.game;
    if (!g || g.mode !== "audio-spelling" || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.solvedCorrectly || md.inputMode !== "tap") return;
    const item = md.items[md.currentIndex];
    const tok = item?.tokens?.[md.activeTokenIndex];
    const st = item?.tokenStates?.[md.activeTokenIndex];
    if (!tok || !st) return;

    // Tìm vị trí đầu tiên còn trống hoặc đặt sai chữ cái
    let targetPos = -1;
    for (let i = 0; i < tok.chars.length; i += 1) {
      const c = tok.chars[i];
      if (c.fixed) continue;
      const curTileId = st.slots[i];
      const curTile = curTileId ? tok.bank.find((b) => b.id === curTileId) : null;
      if (!curTile || curTile.norm !== c.norm) {
        targetPos = i;
        break;
      }
    }
    if (targetPos === -1) return;

    const neededNorm = tok.chars[targetPos].norm;
    const usedElsewhere = new Set();
    st.slots.forEach((tid, idx) => {
      if (idx !== targetPos && tid && tid !== "__FIXED__") {
        usedElsewhere.add(tid);
      }
    });

    let chosenTile = tok.bank.find((b) => b.norm === neededNorm && !usedElsewhere.has(b.id));
    if (!chosenTile) {
      // Nếu chữ cái cần dùng đang bị đặt nhầm ở ô khác thì thu hồi về đúng vị trí
      chosenTile = tok.bank.find((b) => b.norm === neededNorm);
      if (chosenTile) {
        const oldIdx = st.slots.indexOf(chosenTile.id);
        if (oldIdx !== -1 && !st.hintedPositions.has(oldIdx)) {
          st.slots[oldIdx] = null;
        }
      }
    }
    if (!chosenTile) return;

    st.slots[targetPos] = chosenTile.id;
    st.hintedPositions.add(targetPos);
    md.usedHintCount += 1;
    sound.playClick();
    applyHintPenalty(AS_HINT_COST);

    const stillEmpty = st.slots.some((v) => v === null);
    if (!stillEmpty) {
      const builtWord = tok.chars
        .map((c, idx) => {
          if (c.fixed) return c.char;
          const tObj = tok.bank.find((b) => b.id === st.slots[idx]);
          return tObj ? tObj.char : "";
        })
        .join("");
      if (isSpellingTokenMatch(builtWord, tok.wordText)) {
        if (md.activeTokenIndex + 1 < item.tokens.length) {
          md.activeTokenIndex += 1;
          renderAudioSpelling({ autoSpeak: false });
          return;
        }
        renderAudioSpelling({ autoSpeak: false });
        completeAudioSpellingSuccess(item);
        return;
      }
    }

    renderAudioSpelling({ autoSpeak: false });
  }

  function handleAudioSpellingTypeSubmit() {
    const g = state.game;
    if (!g || g.mode !== "audio-spelling" || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.solvedCorrectly) return;
    const item = md.items[md.currentIndex];
    if (!item) return;

    const rawAttempt = String(md.typedValue || "").trim();
    if (!rawAttempt) {
      showGlobalToast("Hãy gõ từ bạn nghe được trước khi kiểm tra nhé!");
      return;
    }

    const isExact = isSpellingPhraseMatch(rawAttempt, item.word);

    if (isExact) {
      completeAudioSpellingSuccess(item);
      return;
    }

    g.locked = true;
    registerWrong(
      {
        key: `as-${item.id}`,
        prompt: `Nghe & ghép từ: ${item.meaning}`,
        yourAnswer: rawAttempt,
        correctAnswer: formatWordWithPhonetic(item.word, item.phonetic),
        explanation: item.example ? `Ví dụ: "${item.example}"` : `Nghĩa tiếng Việt: ${item.meaning}`,
        speakText: item.word,
        speakAudio: item.audio || ""
      },
      "vocab",
      item.raw
    );
    revealAudioSpellingWrongAndShowDrawer(item, rawAttempt);
  }

  function handleAudioSpellingSkip() {
    const g = state.game;
    if (!g || g.mode !== "audio-spelling" || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.solvedCorrectly) return;
    const item = md.items[md.currentIndex];
    if (!item) return;

    g.locked = true;
    registerWrong(
      {
        key: `as-${item.id}`,
        prompt: `Nghe & ghép từ: ${item.meaning}`,
        yourAnswer: "(Bỏ qua)",
        correctAnswer: formatWordWithPhonetic(item.word, item.phonetic),
        explanation: item.example ? `Ví dụ: "${item.example}"` : `Nghĩa tiếng Việt: ${item.meaning}`,
        speakText: item.word,
        speakAudio: item.audio || ""
      },
      "vocab",
      item.raw
    );
    revealAudioSpellingWrongAndShowDrawer(
      item,
      "(Bỏ qua)",
      "Đã bỏ qua — ghi nhớ đáp án chuẩn rồi làm lại ở cuối ván nhé:"
    );
  }

  /* --------------------------------------------------------------------------
   * 6A. CHẾ ĐỘ 1: SPEED MATCH (NỐI TỪ SIÊU TỐC)
   * -------------------------------------------------------------------------- */
  const SPEED_MATCH_ROUND_LIMIT = 15;

  function selectSpeedMatchVocab(unit, isMistakeLoop = false) {
    const allVocab = Array.isArray(unit?.vocab) ? unit.vocab : [];
    if (isMistakeLoop) return shuffleArray(allVocab);
    const limit = unit?.isComprehensiveReview ? COMPREHENSIVE_ROUND_LIMIT : SPEED_MATCH_ROUND_LIMIT;
    if (allVocab.length <= limit) return shuffleArray(allVocab);
    return unit?.isComprehensiveReview ? sampleBalancedItems(allVocab, limit) : shuffleArray(allVocab).slice(0, limit);
  }

  function initSpeedMatch(
    vocabOverride = null,
    { isRetryPhase = false, missedIds = null, masteredIds = null, fillerId = null } = {}
  ) {
    const g = state.game;
    const sourceList = Array.isArray(vocabOverride)
      ? vocabOverride
      : selectSpeedMatchVocab(g.unit, g.isMistakeLoop);
    const shuffled = shuffleArray(sourceList);
    const batches = createBalancedBatches(shuffled, 5);

    state.game.modeData = {
      batches,
      batchIndex: 0,
      leftItems: [],
      rightItems: [],
      matchedIds: new Set(),
      roundMistakes: new Map(),
      missedIds: missedIds instanceof Set ? missedIds : new Set(),
      masteredIds: masteredIds instanceof Set ? masteredIds : new Set(),
      isRetryPhase: Boolean(isRetryPhase),
      fillerId: fillerId || null,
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
    const hideCardSpeaker = !g.isMistakeLoop;

    dom.arenaStage.innerHTML = `
      <div class="space-y-2.5 sm:space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <div class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-extrabold text-xs sm:text-sm">
              <i data-lucide="zap" class="w-4 h-4 text-emerald-600 shrink-0"></i>
              <span>Đợt ${md.batchIndex + 1} / ${totalBatches}: Chạm 1 từ Anh &amp; 1 nghĩa Việt</span>
            </div>
            ${
              md.isRetryPhase
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 font-black text-xs sm:text-sm">
                    🔁 Làm lại câu vừa sai
                  </span>`
                : ""
            }
          </div>
          <div class="hidden sm:block text-xs font-bold text-slate-500">
            ${hideCardSpeaker ? "Loa tự động đọc tiếng Anh khi nối đúng cặp từ" : "Vòng sửa lỗi: Bấm loa để nghe phát âm"}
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
                    class="sm-card btn-game w-full p-3 sm:p-4 rounded-2xl border-2 border-b-4 min-h-[60px] sm:min-h-[76px] flex items-center justify-between gap-1.5 sm:gap-2 select-none transition ${
                      matched
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600 opacity-30 pointer-events-none cursor-default"
                        : selected
                        ? "bg-indigo-600 text-white border-indigo-700 shadow-md scale-[1.01] cursor-pointer"
                        : "bg-white hover:bg-indigo-50/70 text-slate-800 border-slate-200 cursor-pointer"
                    }">
                    <div class="min-w-0 flex-1">
                      <div class="sm-word-text font-black text-base sm:text-lg leading-snug break-words">${escapeHtml(item.word)}</div>
                      ${
                        item.phonetic
                          ? `<div class="text-xs sm:text-sm font-bold ${selected ? "text-indigo-200" : "text-slate-500"} leading-tight break-words mt-0.5">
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
                    class="sm-card btn-game w-full p-3 sm:p-4 rounded-2xl border-2 border-b-4 min-h-[60px] sm:min-h-[76px] flex items-center justify-between gap-2 select-none transition ${
                      matched
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600 opacity-30 pointer-events-none cursor-default"
                        : selected
                        ? "bg-emerald-600 text-white border-emerald-700 shadow-md scale-[1.01] cursor-pointer"
                        : "bg-white hover:bg-emerald-50/70 text-slate-800 border-slate-200 cursor-pointer"
                    }">
                    <div class="sm-meaning-text font-extrabold text-base sm:text-lg leading-snug break-words flex-1">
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
        // Tự động phát MP3 chuẩn phòng thu khi nối đúng
        speech.speak(matchedItem.word, {
          audioUrl: matchedItem.audio || "",
          userInitiated: true,
          immediate: true
        });
      }

      const isFiller = md.fillerId && leftId === md.fillerId;
      const isRetryWord = md.isRetryPhase || md.missedIds.has(leftId);
      registerCorrect({ isRetry: isRetryWord || isFiller, countAsCompleted: false });
      if (!isFiller && !md.roundMistakes.has(leftId)) {
        md.masteredIds.add(leftId);
        g.completedCount = Math.min(g.totalTarget, md.masteredIds.size);
        updateHUD();
      }
      if (matchedItem) {
        const k = srs._entityKey("vocab", matchedItem);
        if (!isFiller) {
          srs.recordCorrect(g.grade, "vocab", matchedItem, {
            isRetry: Boolean(isRetryWord),
            isSmartReview: g.isSmartReview,
            wasMissedInSession: g.sessionMissedKeys.has(k)
          });
        }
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
          } else if (md.roundMistakes.size > 0) {
            // Bắt buộc sửa lỗi ngay trong ván cho đến khi nối đúng 100%
            const retryList = Array.from(md.roundMistakes.values());
            let nextFillerId = null;
            if (retryList.length === 1) {
              const extra = g.unit.vocab.find((v) => v.id !== retryList[0].id);
              if (extra) {
                retryList.push(extra);
                nextFillerId = extra.id;
              }
            }
            showGlobalToast("🔁 Làm lại các từ vừa nối nhầm (0đ sửa lỗi) đến khi đúng 100%!");
            setGamePaused(false);
            initSpeedMatch(retryList, {
              isRetryPhase: true,
              missedIds: md.missedIds,
              masteredIds: md.masteredIds,
              fillerId: nextFillerId
            });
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

      md.missedIds.add(engWord.id);
      md.roundMistakes.set(engWord.id, engWord);

      const maskNoticeEl = document.getElementById("sm-mask-notice");
      if (maskNoticeEl) {
        maskNoticeEl.innerHTML = `
          <div class="space-y-1">
            <div class="text-[11px] uppercase tracking-wider text-amber-700 font-black">Đang khóa đọc đáp án đúng (2 giây)</div>
            <div class="text-sm sm:text-base font-black text-slate-900">
              ${escapeHtml(engWord.word)}
              ${engWord.phonetic ? `<span class="text-slate-500 font-bold text-xs sm:text-sm">${escapeHtml(engWord.phonetic)}</span>` : ""}
              = <span class="text-emerald-700">${escapeHtml(engWord.meaning)}</span>
            </div>
          </div>
        `;
      }

      registerWrong(
        {
          key: `vocab-${engWord.id}`,
          prompt: wordLabel,
          yourAnswer: chosenVie ? chosenVie.meaning : "",
          correctAnswer: engWord.meaning,
          explanation: expText,
          speakText: engWord.word,
          speakAudio: engWord.audio || ""
        },
        "vocab",
        engWord
      );

      showFeedbackDrawer({
        status: "wrong",
        title: `${state.lastReactionText || pickTrendyReactionMessage("sad")} — Ghi nhớ từ "${engWord.word}" nhé:`,
        correctAnswer: `${wordLabel} = ${engWord.meaning}`,
        explanation: `Bạn vừa nối nhầm với "${chosenVie?.meaning || ""}". Bấm Space để nghe phát âm chuẩn!`,
        extraExample: engWord.example ? `Ví dụ: "${engWord.example}"` : "",
        speakText: engWord.word,
        speakAudio: engWord.audio || "",
        maskBoard: true,
        onContinue: () => {
          md.selectedLeftId = null;
          md.selectedRightId = null;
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

  function selectGrammarNinjaItems(unit, isMistakeLoop = false) {
    const allGrammar = Array.isArray(unit?.grammar) ? unit.grammar : [];
    if (isMistakeLoop) return shuffleArray(allGrammar);
    const limit = unit?.isComprehensiveReview ? COMPREHENSIVE_ROUND_LIMIT : GRAMMAR_NINJA_ROUND_LIMIT;
    if (allGrammar.length <= limit) return shuffleArray(allGrammar);
    return unit?.isComprehensiveReview ? sampleBalancedItems(allGrammar, limit) : shuffleArray(allGrammar).slice(0, limit);
  }

  function initGrammarNinja(grammarOverride = null) {
    const source = Array.isArray(grammarOverride) ? grammarOverride : selectGrammarNinjaItems(state.game.unit, state.game.isMistakeLoop);
    const questions = source.map(buildShuffledGrammarQuestion);
    state.game.modeData = {
      questions,
      currentIndex: 0,
      used5050OnCurrent: false,
      eliminatedIndices: new Set()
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
  }

  function activatePowerup5050() {
    const g = state.game;
    if (!g || g.mode !== "grammar-ninja" || g.locked || g.finished) return;
    const md = g.modeData;
    if (!md || md.used5050OnCurrent) return;
    if (getActivePowerupCount() <= 0) return;

    const q = md.questions[md.currentIndex];
    if (!q) return;

    const wrongIndices = q.shuffledOptions
      .map((_, idx) => idx)
      .filter((idx) => idx !== q.correctIdx);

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
    const canShow5050 = avail5050 > 0 && !md.used5050OnCurrent;
    const isTimedPenalty = !g.isMistakeLoop;

    dom.arenaStage.innerHTML = `
      <div class="space-y-4 sm:space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold text-xs sm:text-sm">
              <i data-lucide="brain" class="w-4 h-4"></i>
              <span>Câu hỏi ${md.currentIndex + 1} / ${md.questions.length}</span>
            </span>
            ${
              q.isRetry
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 font-black text-xs sm:text-sm">
                    🔁 Làm lại câu vừa sai
                  </span>`
                : ""
            }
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
            Phím 1–4 hoặc A–D chọn đáp án
          </span>
        </div>

        <!-- Câu hỏi đục lỗ + Nút phao cứu sinh Xem công thức ở góc phải -->
        <div class="p-4 sm:p-7 rounded-3xl bg-slate-50 border-2 border-slate-200/80 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div class="gn-question-text text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 leading-snug text-balance flex-1">
            ${highlightedQuestion}
          </div>
          <button type="button" id="btn-gn-formula"
            title="${isTimedPenalty ? "Mở Bí kíp Ngữ pháp (+5 giây phạt thời gian)" : "Mở Bí kíp Ngữ pháp (Miễn phí)"}"
            class="btn-game shrink-0 self-end sm:self-start min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-900 border-2 border-violet-300 border-b-4 font-black text-xs sm:text-sm whitespace-nowrap shadow-sm disabled:opacity-40">
            <i data-lucide="book-open-check" class="w-4 h-4 text-violet-700 shrink-0"></i>
            <span>Xem công thức</span>
            <span class="px-1.5 py-0.5 rounded-md text-[11px] font-black ${
              isTimedPenalty ? "bg-amber-300 text-amber-950" : "bg-emerald-200 text-emerald-950"
            }">${isTimedPenalty ? "+5s" : "Miễn phí"}</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          ${q.shuffledOptions
            .map((opt, idx) => {
              const isEliminated = md.eliminatedIndices.has(idx);
              const disabled = isEliminated;
              const cls = isEliminated
                ? "bg-slate-100 text-slate-400 border-slate-200 opacity-30 line-through cursor-not-allowed"
                : btnThemes[idx];
              const badgeCls = badgeThemes[idx];

              return `
                <button type="button" data-idx="${idx}" ${disabled ? "disabled" : ""}
                  class="gn-option btn-game w-full min-h-[52px] p-3.5 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 sm:gap-3.5 transition ${cls}">
                  <span class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${badgeCls} font-black text-base sm:text-lg flex items-center justify-center shrink-0 shadow-sm">
                    ${letters[idx]}
                  </span>
                  <span class="gn-option-text font-extrabold text-base sm:text-xl leading-snug flex-1 min-w-0 break-words">${escapeHtml(opt.text)}</span>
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
        if (!state.game || state.game !== g || g.locked || g.finished) return;
        sound.playClick();
        const applyPenalty = !g.isMistakeLoop;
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
              if (state.game === g && !g.finished && !g.pendingContinue) {
                setGamePaused(false);
              }
            }
          });
        }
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

    showFeedbackDrawer({
      status: "wrong",
      title: customTitle || `${state.lastReactionText || pickTrendyReactionMessage("sad")} — Xem giải thích ngữ pháp nhé:`,
      correctAnswer: correctText,
      explanation: q.explanation,
      extraExample: `Câu hoàn chỉnh: "${fullCorrectSentence}"`,
      onContinue: () => {
        // Đẩy xuống cuối hàng đợi để ép làm lại đến khi đúng 100%
        md.questions.push({ ...buildShuffledGrammarQuestion(q), isRetry: true });
        updateHUD();
        advanceGrammarToNext();
      }
    });
  }

  function handleGrammarAnswer(chosenIdx) {
    const g = state.game;
    if (!g || g.locked || g.finished) return;
    const md = g.modeData;
    if (md.eliminatedIndices.has(chosenIdx)) return;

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

      registerCorrect({ isRetry: Boolean(q.isRetry) });
      const k = srs._entityKey("grammar", q);
      srs.recordCorrect(g.grade, "grammar", q, {
        isRetry: Boolean(q.isRetry),
        isSmartReview: g.isSmartReview,
        wasMissedInSession: g.sessionMissedKeys.has(k)
      });
      const winTitle = state.lastReactionText || pickTrendyReactionMessage("happy");

      showFeedbackDrawer({
        status: "correct",
        title: winTitle,
        correctAnswer: correctText,
        explanation: q.explanation,
        extraExample: `Câu hoàn chỉnh: "${fullCorrectSentence}"`,
        onContinue: advanceGrammarToNext
      });
    } else {
      g.locked = true;

      registerWrong(
        {
          key: `grammar-${q.id}`,
          prompt: q.question,
          yourAnswer: chosenText,
          correctAnswer: correctText,
          explanation: q.explanation
        },
        "grammar",
        q
      );

      revealGrammarWrongAndShowDrawer(q, chosenIdx, null);
    }
  }

  /* --------------------------------------------------------------------------
   * 6C. CHẾ ĐỘ 3: SENTENCE BUILDER (CỤM 1-2 TỪ + GỢI Ý -20 ĐIỂM + STEAL)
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

  function selectSentenceBuilderItems(unit, isMistakeLoop = false) {
    const allSentences = Array.isArray(unit?.sentences) ? unit.sentences : [];
    if (isMistakeLoop) return shuffleArray(allSentences);
    const limit = unit?.isComprehensiveReview ? COMPREHENSIVE_ROUND_LIMIT : SENTENCE_BUILDER_ROUND_LIMIT;
    if (allSentences.length <= limit) return shuffleArray(allSentences);
    return unit?.isComprehensiveReview ? sampleBalancedItems(allSentences, limit) : shuffleArray(allSentences).slice(0, limit);
  }

  function initSentenceBuilder(sentenceOverride = null) {
    const source = Array.isArray(sentenceOverride) ? sentenceOverride : selectSentenceBuilderItems(state.game.unit, state.game.isMistakeLoop);
    const items = source.map((s) => buildSentenceItem(s));
    state.game.modeData = {
      items,
      currentIndex: 0,
      selectedChunkIds: [],
      hintedChunkIds: new Set()
    };
    renderSentenceBuilder();
  }

  function resetSentenceQuestionTransient(md) {
    md.selectedChunkIds = [];
    md.hintedChunkIds = new Set();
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

    dom.arenaStage.innerHTML = `
      <div class="space-y-4 sm:space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-extrabold text-xs sm:text-sm">
              <i data-lucide="puzzle" class="w-4 h-4 text-amber-600"></i>
              <span>Câu ${md.currentIndex + 1} / ${md.items.length}: Sắp xếp các cụm ngắn (1–2 từ) theo đúng thứ tự</span>
            </span>
            ${
              item.isRetry
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 font-black text-xs sm:text-sm">
                    🔁 Làm lại câu vừa sai
                  </span>`
                : ""
            }
          </div>
          <button type="button" id="btn-sb-hint-word" ${allPlaced ? "disabled" : ""}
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
                        <button type="button" data-chunk-id="${escapeHtml(c.id)}"
                          class="sb-selected-chunk btn-game max-w-full min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-lg whitespace-normal text-center break-words animate-pop ${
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
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Ngân hàng cụm ngắn (1–2 từ)</div>
          <div class="flex flex-wrap gap-2 sm:gap-2.5">
            ${item.bank
              .map((c) => {
                const used = md.selectedChunkIds.includes(c.id);
                return `
                  <button type="button" data-chunk-id="${escapeHtml(c.id)}" ${used ? "disabled" : ""}
                    class="sb-bank-chunk btn-game max-w-full min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-lg whitespace-normal text-center break-words transition ${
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

        <div class="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div class="flex items-center gap-2">
            <button type="button" id="btn-sb-undo" ${selectedChunks.length === 0 ? "disabled" : ""}
              class="btn-game flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm disabled:opacity-40">
              <i data-lucide="undo-2" class="w-4 h-4"></i>
              <span>Hoàn tác</span>
            </button>
            <button type="button" id="btn-sb-reset" ${selectedChunks.length === 0 ? "disabled" : ""}
              class="btn-game flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm disabled:opacity-40">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Xếp lại</span>
            </button>
          </div>

          <button type="button" id="btn-sb-check" ${selectedChunks.length === 0 ? "disabled" : ""}
            class="btn-game w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-2xl font-black text-base sm:text-lg border-2 border-b-4 transition disabled:opacity-40 ${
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

    dom.arenaStage.querySelectorAll(".sb-bank-chunk").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.game.locked) return;
        sound.playClick();
        md.selectedChunkIds.push(btn.dataset.chunkId);
        renderSentenceBuilder();
      });
    });

    dom.arenaStage.querySelectorAll(".sb-selected-chunk").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.game.locked) return;
        sound.playClick();
        md.selectedChunkIds = md.selectedChunkIds.filter((id) => id !== btn.dataset.chunkId);
        renderSentenceBuilder();
      });
    });

    document.getElementById("btn-sb-undo").addEventListener("click", () => {
      if (state.game.locked || md.selectedChunkIds.length === 0) return;
      sound.playClick();
      md.selectedChunkIds.pop();
      renderSentenceBuilder();
    });

    document.getElementById("btn-sb-reset").addEventListener("click", () => {
      if (state.game.locked || md.selectedChunkIds.length === 0) return;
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
    if (!md) return;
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
    if (md.currentIndex < md.items.length) {
      renderSentenceBuilder();
    } else {
      finishGame(true);
    }
  }

  function revealSentenceWrongAndShowDrawer(item, builtSentence, customTitle = null) {
    const g = state.game;
    const md = g.modeData;

    showFeedbackDrawer({
      status: "wrong",
      title: customTitle || `${state.lastReactionText || pickTrendyReactionMessage("sad")} — Xem câu chuẩn nhé:`,
      correctAnswer: item.sentence,
      explanation: item.note || `Nghĩa: ${item.meaning}`,
      extraExample: `Câu bạn vừa ghép: ${builtSentence}`,
      onContinue: () => {
        md.items.push({ ...buildSentenceItem(item, `-r${Date.now()}`), isRetry: true });
        updateHUD();
        advanceSentenceToNext();
      }
    });
  }

  function checkSentenceBuilderAnswer() {
    const g = state.game;
    if (!g || g.locked || g.finished) return;
    const md = g.modeData;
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
      registerCorrect({ isRetry: Boolean(item.isRetry) });
      const k = srs._entityKey("sentences", item);
      srs.recordCorrect(g.grade, "sentences", item, {
        isRetry: Boolean(item.isRetry),
        isSmartReview: g.isSmartReview,
        wasMissedInSession: g.sessionMissedKeys.has(k)
      });

      const winTitle = state.lastReactionText || pickTrendyReactionMessage("happy");

      showFeedbackDrawer({
        status: "correct",
        title: winTitle,
        correctAnswer: item.sentence,
        explanation: item.note || `Nghĩa tiếng Việt: ${item.meaning}`,
        onContinue: advanceSentenceToNext
      });
    } else {
      if (zone) {
        zone.classList.add("!bg-rose-50", "!border-rose-400", "animate-shake");
      }

      g.locked = true;

      registerWrong(
        {
          key: `sentence-${item.id}`,
          prompt: item.meaning,
          yourAnswer: builtSentence,
          correctAnswer: item.sentence,
          explanation: item.note
        },
        "sentences",
        item
      );

      revealSentenceWrongAndShowDrawer(item, builtSentence, null);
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

  /* --------------------------------------------------------------------------
   * 6E. CHẾ ĐỘ MỚI: BÀI HỌC 5 PHÚT (MIXED-LESSON 12 CÂU)
   * -------------------------------------------------------------------------- */
  function prioritizeItemsWithSrs(grade, bucket, pool, count, excludeKeys = null) {
    const list = Array.isArray(pool) ? pool : [];
    if (!list.length || count <= 0) return [];

    const todayKey = getVietnamDateKey();
    const srsData = srs._readAll();
    const recMap = srsData.grades?.[String(grade)]?.[bucket] || {};

    const partition = (items) => {
      const due = [];
      const fresh = [];
      items.forEach((obj) => {
        const key = srs._entityKey(bucket, obj);
        const rec = key ? recMap[key] : null;
        if (rec && rec.nextReview && rec.nextReview <= todayKey) {
          due.push({
            obj,
            box: Number(rec.box || 0),
            lapses: Number(rec.lapses || 0),
            tie: Math.random()
          });
        } else {
          fresh.push(obj);
        }
      });
      due.sort((a, b) => {
        if (a.box !== b.box) return a.box - b.box;
        if (b.lapses !== a.lapses) return b.lapses - a.lapses;
        return a.tie - b.tie;
      });
      return [...due.map((d) => d.obj), ...shuffleArray(fresh)];
    };

    if (!excludeKeys || excludeKeys.size === 0) {
      return partition(list).slice(0, count);
    }

    const primary = [];
    const fallback = [];
    list.forEach((obj) => {
      const key = srs._entityKey(bucket, obj);
      if (key && excludeKeys.has(key)) fallback.push(obj);
      else primary.push(obj);
    });

    const picked = partition(primary);
    if (picked.length >= count) return picked.slice(0, count);
    return [...picked, ...partition(fallback)].slice(0, count);
  }

  function buildMixedVocabDistractors(unit, grade, correctObj) {
    const correctMeaning = String(correctObj?.meaning || "").trim();
    const seen = new Set([correctMeaning.toLowerCase()]);
    const distractors = [];

    const collectFrom = (arr) => {
      shuffleArray(arr || []).forEach((v) => {
        if (distractors.length >= 3) return;
        const m = String(v?.meaning || "").trim();
        const k = m.toLowerCase();
        if (!m || seen.has(k)) return;
        seen.add(k);
        distractors.push(m);
      });
    };

    collectFrom(unit?.vocab);
    if (distractors.length < 3) {
      const gradeUnits = window.APP_DATA?.grades?.[String(grade)]?.units || [];
      shuffleArray(gradeUnits).forEach((u) => {
        if (distractors.length < 3) collectFrom(u?.vocab);
      });
    }

    return shuffleArray([
      { text: correctMeaning, isCorrect: true },
      ...distractors.slice(0, 3).map((text) => ({ text, isCorrect: false }))
    ]);
  }

  function buildMixedLessonQueue(unit, grade) {
    const queue = [];
    const stageAKeys = new Set();

    // Chặng A (3 câu — Nhận diện nhanh: Anh + MP3 -> nghĩa Việt)
    const stageAVocab = prioritizeItemsWithSrs(grade, "vocab", unit?.vocab, MIXED_LESSON_STAGE_LIMIT);
    stageAVocab.forEach((v, idx) => {
      const k = srs._entityKey("vocab", v);
      if (k) stageAKeys.add(k);
      queue.push({
        uid: `ml-a-${idx}`,
        stage: "vocab-mcq",
        stageNum: 1,
        stageLabel: "Chặng 1/4 • Nhận diện nhanh",
        bucket: "vocab",
        raw: v,
        word: v.word,
        phonetic: v.phonetic || "",
        meaning: v.meaning,
        example: v.example || "",
        audio: v.audio || "",
        options: buildMixedVocabDistractors(unit, grade, v),
        isRetry: false
      });
    });

    // Chặng B (3 câu — Nghe & Ghép/Gõ từ theo SRS)
    const stageBVocab = prioritizeItemsWithSrs(
      grade,
      "vocab",
      unit?.vocab,
      MIXED_LESSON_STAGE_LIMIT,
      stageAKeys
    );
    stageBVocab.forEach((v, idx) => {
      const model = buildAudioSpellingModel(v, `-mlb${idx}`, false);
      const rec = srs.getRecord(grade, "vocab", v);
      const srsBox = rec ? Number(rec.box || 0) : Number(model.srsBox || 0);
      queue.push({
        uid: `ml-b-${idx}`,
        stage: "audio-spelling",
        stageNum: 2,
        stageLabel: "Chặng 2/4 • Nghe & Ghép/Gõ từ",
        bucket: "vocab",
        raw: v,
        spelling: { ...model, srsBox },
        srsBox,
        inputMode: srsBox >= 2 ? "type" : "tap",
        activeTokenIndex: 0,
        typedValue: "",
        usedHintCount: 0,
        solvedCorrectly: false,
        isRetry: false
      });
    });

    // Chặng C (3 câu — Ngữ pháp: 0 loa, 0 phát âm)
    const stageCGrammar = prioritizeItemsWithSrs(grade, "grammar", unit?.grammar, MIXED_LESSON_STAGE_LIMIT);
    stageCGrammar.forEach((gq, idx) => {
      queue.push({
        uid: `ml-c-${idx}`,
        stage: "grammar",
        stageNum: 3,
        stageLabel: "Chặng 3/4 • Ngữ pháp",
        bucket: "grammar",
        raw: gq,
        grammarQ: buildShuffledGrammarQuestion(gq),
        isRetry: false
      });
    });

    // Chặng D (3 câu — Sắp xếp câu: 0 loa, 0 phát âm)
    const stageDSentences = prioritizeItemsWithSrs(grade, "sentences", unit?.sentences, MIXED_LESSON_STAGE_LIMIT);
    stageDSentences.forEach((s, idx) => {
      queue.push({
        uid: `ml-d-${idx}`,
        stage: "sentence",
        stageNum: 4,
        stageLabel: "Chặng 4/4 • Sắp xếp câu",
        bucket: "sentences",
        raw: s,
        sentenceItem: buildSentenceItem(s, `-mld${idx}`),
        selectedChunkIds: [],
        hintedChunkIds: new Set(),
        isRetry: false
      });
    });

    return queue;
  }

  function cloneMixedQuestionForRetry(item, retrySeq) {
    if (item.stage === "vocab-mcq") {
      return {
        ...item,
        uid: `${item.uid}-r${retrySeq}`,
        options: shuffleArray(item.options),
        isRetry: true
      };
    }
    if (item.stage === "audio-spelling") {
      const model = buildAudioSpellingModel(item.raw, `-mlr${retrySeq}`, true);
      return {
        ...item,
        uid: `${item.uid}-r${retrySeq}`,
        spelling: { ...model, srsBox: item.srsBox },
        inputMode: item.srsBox >= 2 ? "type" : "tap",
        activeTokenIndex: 0,
        typedValue: "",
        usedHintCount: 0,
        solvedCorrectly: false,
        isRetry: true
      };
    }
    if (item.stage === "grammar") {
      return {
        ...item,
        uid: `${item.uid}-r${retrySeq}`,
        grammarQ: buildShuffledGrammarQuestion(item.raw),
        isRetry: true
      };
    }
    return {
      ...item,
      uid: `${item.uid}-r${retrySeq}`,
      sentenceItem: buildSentenceItem(item.raw, `-mlr${retrySeq}`),
      selectedChunkIds: [],
      hintedChunkIds: new Set(),
      isRetry: true
    };
  }

  function initMixedLesson(queueOverride = null) {
    const g = state.game;
    const queue = Array.isArray(queueOverride) ? queueOverride : buildMixedLessonQueue(g.unit, g.grade);
    g.modeData = {
      queue,
      currentIndex: 0,
      retrySeq: 0
    };
    renderMixedLesson({ autoSpeak: true });
  }

  function playMixedStageAudio(item, { userInitiated = false } = {}) {
    if (!item || (item.stage !== "vocab-mcq" && item.stage !== "audio-spelling")) return;
    const word = item.stage === "vocab-mcq" ? item.word : item.spelling?.word;
    const audioUrl = item.stage === "vocab-mcq" ? item.audio : item.spelling?.audio;
    if (!word) return;

    const btn = document.getElementById("btn-ml-speak");
    const badge = document.getElementById("ml-speaking-badge");
    speech.speak(word, {
      audioUrl: audioUrl || "",
      userInitiated,
      immediate: true,
      onStart: () => {
        if (btn) btn.classList.add("speaking-pulse");
        if (badge) badge.classList.remove("hidden");
      },
      onEnd: () => {
        if (btn) btn.classList.remove("speaking-pulse");
        if (badge) badge.classList.add("hidden");
      }
    });
  }

  function advanceMixedLesson() {
    const g = state.game;
    const md = g?.modeData;
    if (!g || !md) return;
    md.currentIndex += 1;
    if (md.currentIndex < md.queue.length) {
      renderMixedLesson({ autoSpeak: true });
    } else {
      finishGame(true);
    }
  }

  function handleMixedLessonCorrect(item) {
    const g = state.game;
    if (!g || g.finished) return;
    g.locked = true;
    registerCorrect({ isRetry: Boolean(item.isRetry) });

    if (item.raw) {
      const k = srs._entityKey(item.bucket, item.raw);
      srs.recordCorrect(g.grade, item.bucket, item.raw, {
        isRetry: Boolean(item.isRetry),
        isSmartReview: false,
        wasMissedInSession: k ? g.sessionMissedKeys.has(k) : false
      });
    }

    scheduleGameTimeout(() => {
      if (state.game !== g || g.finished) return;
      g.locked = false;
      advanceMixedLesson();
    }, 550);
  }

  function handleMixedLessonWrong(item, { yourAnswer, correctAnswer, explanation, extraExample = "" }) {
    const g = state.game;
    const md = g?.modeData;
    if (!g || !md || g.finished) return;

    const isAudioStage = item.stage === "vocab-mcq" || item.stage === "audio-spelling";
    const speakText = isAudioStage ? (item.stage === "vocab-mcq" ? item.word : item.spelling.word) : "";
    const speakAudio = isAudioStage ? (item.stage === "vocab-mcq" ? item.audio : item.spelling.audio) : "";
    if (!isAudioStage) speech.stop();

    registerWrong(
      {
        key: `${item.bucket}::${srs._entityKey(item.bucket, item.raw) || item.uid}`,
        prompt:
          item.stage === "vocab-mcq"
            ? `Từ vựng: ${item.word}`
            : item.stage === "audio-spelling"
            ? `Nghe & viết: ${item.spelling.word} (${item.spelling.meaning})`
            : item.stage === "grammar"
            ? item.grammarQ.question
            : `Sắp xếp câu: ${item.sentenceItem.meaning}`,
        yourAnswer: yourAnswer || "(Bỏ qua)",
        correctAnswer,
        explanation: explanation || "",
        speakText,
        speakAudio
      },
      item.bucket,
      item.raw
    );

    md.retrySeq += 1;
    md.queue.push(cloneMixedQuestionForRetry(item, md.retrySeq));

    showFeedbackDrawer({
      status: "wrong",
      title: "Chưa đúng rồi — Đọc kỹ để làm lại ở cuối bài nhé!",
      correctAnswer,
      explanation,
      extraExample,
      speakText,
      speakAudio,
      onContinue: () => advanceMixedLesson()
    });
  }

  function renderMixedLesson({ autoSpeak = false } = {}) {
    const g = state.game;
    const md = g.modeData;
    const item = md.queue[md.currentIndex];
    if (!item) {
      finishGame(true);
      return;
    }

    const isSilentStage = item.stage === "grammar" || item.stage === "sentence";
    if (isSilentStage) {
      speech.stop();
    }

    const stageHeaderHtml = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 font-extrabold text-xs sm:text-sm">
            <span>🎯 ${escapeHtml(item.stageLabel)}</span>
          </span>
          ${
            item.isRetry
              ? `<span class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 font-black text-xs sm:text-sm">
                  🔁 Làm lại câu vừa sai (+0đ • 0 Combo)
                </span>`
              : ""
          }
        </div>
        <span class="text-xs font-extrabold text-slate-500">Câu ${md.currentIndex + 1} / ${md.queue.length}</span>
      </div>
    `;

    // ----- CHẶNG A: NHẬN DIỆN NHANH (TỪ + MP3 -> NGHĨA VIỆT) -----
    if (item.stage === "vocab-mcq") {
      const letters = ["A", "B", "C", "D"];
      const btnThemes = [
        "bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-950",
        "bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-950",
        "bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-950",
        "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-950"
      ];
      const badgeThemes = ["bg-sky-500 text-white", "bg-violet-500 text-white", "bg-amber-500 text-white", "bg-emerald-500 text-white"];

      dom.arenaStage.innerHTML = `
        <div class="space-y-4 sm:space-y-5">
          ${stageHeaderHtml}
          <div class="p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-sky-50 to-teal-50 border-2 border-sky-200 text-center space-y-2.5">
            <div class="text-xs font-extrabold uppercase tracking-wider text-sky-600">Nghe &amp; chọn nghĩa tiếng Việt đúng</div>
            <div class="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight break-words">${escapeHtml(item.word)}</div>
            ${item.phonetic ? `<div class="text-sm sm:text-base font-bold text-slate-500">${escapeHtml(item.phonetic)}</div>` : ""}
            <div class="pt-1 flex flex-col items-center gap-1.5">
              <button type="button" id="btn-ml-speak"
                class="btn-game inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-4 font-black text-sm shadow-sm">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <span>Nghe lại phát âm</span>
              </button>
              <span id="ml-speaking-badge" class="hidden text-xs font-extrabold text-sky-700">Đang phát âm...</span>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${item.options
              .map(
                (opt, idx) => `
                <button type="button" data-ml-opt="${idx}"
                  class="ml-vocab-opt btn-game w-full min-h-[52px] p-3.5 sm:p-4 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 sm:gap-3.5 transition ${btnThemes[idx]}">
                  <span class="w-10 h-10 rounded-xl ${badgeThemes[idx]} font-black text-base flex items-center justify-center shrink-0 shadow-sm">${letters[idx]}</span>
                  <span class="font-extrabold text-base sm:text-lg leading-snug flex-1 min-w-0 break-words">${escapeHtml(opt.text)}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `;
      renderIcons(dom.arenaStage);

      const btnSpeak = document.getElementById("btn-ml-speak");
      if (btnSpeak) btnSpeak.addEventListener("click", () => playMixedStageAudio(item, { userInitiated: true }));

      dom.arenaStage.querySelectorAll(".ml-vocab-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (g.locked || g.finished) return;
          const idx = Number(btn.dataset.mlOpt);
          const chosen = item.options[idx];
          if (!chosen) return;
          if (chosen.isCorrect) {
            btn.classList.add("ring-4", "ring-emerald-300", "!bg-emerald-500", "!text-white", "!border-emerald-600");
            handleMixedLessonCorrect(item);
          } else {
            btn.classList.add("ring-4", "ring-rose-300", "!bg-rose-500", "!text-white", "!border-rose-600");
            handleMixedLessonWrong(item, {
              yourAnswer: chosen.text,
              correctAnswer: `${item.word} = ${item.meaning}`,
              explanation: item.phonetic ? `Phiên âm: ${item.phonetic}` : "",
              extraExample: item.example ? `Ví dụ: "${item.example}"` : ""
            });
          }
        });
      });

      if (autoSpeak) {
        scheduleGameTimeout(() => {
          if (state.game === g && !g.finished && !g.locked) playMixedStageAudio(item, { userInitiated: false });
        }, 120);
      }
      return;
    }

    // ----- CHẶNG B: NGHE & GHÉP/GÕ TỪ (TÁI SỬ DỤNG AUDIO-SPELLING) -----
    if (item.stage === "audio-spelling") {
      const sp = item.spelling;
      const activeToken = sp.tokens[item.activeTokenIndex] || sp.tokens[0];
      const activeState = sp.tokenStates[item.activeTokenIndex] || sp.tokenStates[0];
      const usedIds = new Set((activeState?.slots || []).filter((v) => v && v !== "__FIXED__"));

      const phraseSlotsHtml = sp.tokens
        .map((tok, tIdx) => {
          const st = sp.tokenStates[tIdx];
          const isCurrent = tIdx === item.activeTokenIndex;
          const isDone = tIdx < item.activeTokenIndex || item.solvedCorrectly;
          const charBoxes = tok.chars
            .map((c, cIdx) => {
              if (c.fixed) {
                return `<span class="inline-flex items-center justify-center px-1 text-lg sm:text-xl font-black text-slate-400 select-none">${escapeHtml(c.char)}</span>`;
              }
              const tileId = st.slots[cIdx];
              const tileObj = tileId ? tok.bank.find((b) => b.id === tileId) : null;
              const isHinted = st.hintedPositions.has(cIdx);
              const slotStyle = isDone
                ? "as-slot-locked !bg-emerald-50 !border-emerald-500 !text-emerald-800"
                : tileObj
                ? isHinted
                  ? "as-slot-locked !bg-emerald-50 !border-emerald-500 !text-emerald-800"
                  : "as-slot-filled !bg-indigo-50 !border-indigo-500 !text-indigo-900 cursor-pointer"
                : isCurrent
                ? "border-indigo-300 text-slate-400"
                : "border-slate-300 text-slate-400";
              return `
                <button type="button" data-ml-slot-token="${tIdx}" data-ml-slot-idx="${cIdx}"
                  ${!isCurrent || !tileObj || isHinted || g.locked ? "disabled" : ""}
                  class="as-slot btn-game min-w-[34px] sm:min-w-[44px] h-10 sm:h-12 px-1.5 sm:px-2 rounded-xl bg-slate-50 border-2 border-b-4 font-black text-base sm:text-xl flex items-center justify-center transition ${slotStyle}">
                  ${tileObj ? escapeHtml(tileObj.char.toUpperCase()) : "_"}
                </button>
              `;
            })
            .join("");
          return `<div class="max-w-full inline-flex flex-wrap items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl ${
            isCurrent && sp.tokens.length > 1 ? "bg-indigo-50 ring-2 ring-indigo-400" : ""
          }">${charBoxes}</div>`;
        })
        .join("");

      const clozeHtml = (() => {
        if (item.srsBox < 2) return "";
        const cloze = buildClozeExample(sp.example, sp.word);
        if (cloze.matched) {
          return `
            <div class="p-3.5 rounded-2xl bg-white/95 border-2 border-indigo-200 text-center max-w-xl mx-auto space-y-1">
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Điền từ vào câu ví dụ (SRS Box ${item.srsBox})</div>
              <div class="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">${cloze.html}</div>
            </div>
          `;
        }
        return `
          <div class="text-center font-mono text-base sm:text-lg font-black tracking-wider text-indigo-700 bg-white/90 px-4 py-2 rounded-xl border border-indigo-200 max-w-md mx-auto">
            ${escapeHtml(buildWordLengthPattern(sp.word))}
          </div>
        `;
      })();

      dom.arenaStage.innerHTML = `
        <div class="space-y-4 sm:space-y-5">
          ${stageHeaderHtml}
          <div class="flex justify-end">
            <button type="button" id="btn-ml-as-toggle" ${g.locked ? "disabled" : ""}
              class="btn-game inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-xs sm:text-sm disabled:opacity-40">
              <span>${item.inputMode === "tap" ? "⌨️ Chuyển sang Tự gõ" : "🧩 Chuyển sang Ghép chữ"}</span>
            </button>
          </div>

          <div class="p-4 sm:p-6 rounded-3xl bg-gradient-to-br from-fuchsia-50 via-white to-indigo-50 border-2 border-fuchsia-200 text-center space-y-3">
            <div class="text-xs font-extrabold uppercase tracking-wider text-fuchsia-600">Nghe phát âm &amp; hoàn thành từ tiếng Anh</div>
            <div class="text-xl sm:text-2xl font-black text-slate-900">${escapeHtml(sp.meaning)}</div>
            ${sp.phonetic ? `<div class="text-xs sm:text-sm font-bold text-slate-500">${escapeHtml(sp.phonetic)}</div>` : ""}
            <div class="flex flex-col items-center gap-1.5">
              <button type="button" id="btn-ml-speak"
                class="btn-game inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white border-2 border-fuchsia-700 border-b-4 font-black text-sm shadow-sm">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <span>Nghe phát âm</span>
              </button>
              <span id="ml-speaking-badge" class="hidden text-xs font-extrabold text-fuchsia-700">Đang phát âm...</span>
            </div>
          </div>

          ${
            item.inputMode === "tap"
              ? `
                <div class="space-y-4">
                  ${
                    sp.tokens.length > 1
                      ? `<div class="text-center">
                          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-black text-xs">
                            Từ ${item.activeTokenIndex + 1}/${sp.tokens.length}
                          </span>
                        </div>`
                      : ""
                  }
                  <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3">${phraseSlotsHtml}</div>
                  <div class="flex flex-wrap items-center justify-center gap-2">
                    ${(activeToken?.bank || [])
                      .map((tile) => {
                        const isUsed = usedIds.has(tile.id);
                        return `
                          <button type="button" data-ml-tile-id="${escapeHtml(tile.id)}" ${isUsed || g.locked ? "disabled" : ""}
                            class="as-tile btn-game min-w-[40px] sm:min-w-[48px] h-11 sm:h-12 px-2 sm:px-3 rounded-xl border-2 border-b-4 font-black text-lg transition ${
                              isUsed
                                ? "bg-slate-100 text-slate-300 border-slate-200 cursor-default"
                                : "bg-white hover:bg-fuchsia-50 text-slate-900 border-slate-300 shadow-sm"
                            }">
                            ${escapeHtml(tile.char.toUpperCase())}
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                  <div class="flex flex-wrap items-center justify-center gap-2">
                    <button type="button" id="btn-ml-as-hint" ${g.locked ? "disabled" : ""}
                      class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-300 border-b-4 font-black text-xs sm:text-sm disabled:opacity-40">
                      <i data-lucide="lightbulb" class="w-4 h-4 text-amber-600"></i>
                      <span>Gợi ý 1 chữ (-${HINT_WORD_COST}đ)</span>
                    </button>
                    <button type="button" id="btn-ml-as-clear" ${g.locked ? "disabled" : ""}
                      class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-bold text-xs sm:text-sm disabled:opacity-40">
                      <span>Xóa từ</span>
                    </button>
                    <button type="button" id="btn-ml-as-skip" ${g.locked ? "disabled" : ""}
                      class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-rose-300 border-b-4 font-bold text-xs sm:text-sm disabled:opacity-40">
                      <i data-lucide="skip-forward" class="w-4 h-4"></i>
                      <span>Bỏ qua</span>
                    </button>
                  </div>
                </div>
              `
              : `
                ${clozeHtml}
                <form id="ml-as-type-form" class="space-y-3 max-w-md mx-auto">
                  <input id="ml-as-input" type="text" value="${escapeHtml(item.typedValue)}"
                    placeholder="Gõ từ hoặc cụm từ bạn nghe được..."
                    autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
                    ${g.locked ? "disabled" : ""}
                    class="w-full px-4 py-3.5 rounded-2xl bg-white text-slate-900 placeholder-slate-400 border-2 border-indigo-300 focus:border-indigo-600 focus:outline-none text-center text-lg sm:text-xl font-black tracking-wide" />
                  <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <button type="submit" id="btn-ml-as-submit" ${g.locked ? "disabled" : ""}
                      class="btn-game inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-emerald-600 border-b-4 font-black text-sm shadow disabled:opacity-40">
                      <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                      <span>Kiểm tra (Enter)</span>
                    </button>
                    <button type="button" id="btn-ml-as-skip" ${g.locked ? "disabled" : ""}
                      class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-rose-300 border-b-4 font-bold text-sm disabled:opacity-40">
                      <i data-lucide="skip-forward" class="w-4 h-4"></i>
                      <span>Bỏ qua</span>
                    </button>
                  </div>
                </form>
              `
          }
        </div>
      `;
      renderIcons(dom.arenaStage);

      const btnSpeak = document.getElementById("btn-ml-speak");
      if (btnSpeak) btnSpeak.addEventListener("click", () => playMixedStageAudio(item, { userInitiated: true }));

      const btnToggle = document.getElementById("btn-ml-as-toggle");
      if (btnToggle) {
        btnToggle.addEventListener("click", () => {
          if (g.locked) return;
          sound.playClick();
          item.inputMode = item.inputMode === "tap" ? "type" : "tap";
          renderMixedLesson({ autoSpeak: false });
        });
      }

      const failMixedSpelling = (yourAns) => {
        handleMixedLessonWrong(item, {
          yourAnswer: yourAns,
          correctAnswer: `${sp.word} (${sp.meaning})`,
          explanation: sp.phonetic ? `Phiên âm: ${sp.phonetic}` : "",
          extraExample: sp.example ? `Ví dụ: "${sp.example}"` : ""
        });
      };

      const btnSkip = document.getElementById("btn-ml-as-skip");
      if (btnSkip) {
        btnSkip.addEventListener("click", () => {
          if (g.locked) return;
          failMixedSpelling("(Bỏ qua)");
        });
      }

      if (item.inputMode === "tap") {
        dom.arenaStage.querySelectorAll("[data-ml-tile-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (g.locked) return;
            const tok = sp.tokens[item.activeTokenIndex];
            const st = sp.tokenStates[item.activeTokenIndex];
            if (!tok || !st) return;
            const emptyIdx = tok.chars.findIndex((c, i) => !c.fixed && !st.slots[i]);
            if (emptyIdx < 0) return;
            sound.playClick();
            st.slots[emptyIdx] = btn.dataset.mlTileId;
            const isFull = tok.chars.every((c, i) => c.fixed || Boolean(st.slots[i]));
            if (!isFull) {
              renderMixedLesson({ autoSpeak: false });
              return;
            }
            const builtToken = tok.chars
              .map((c, i) => (c.fixed ? c.char : tok.bank.find((b) => b.id === st.slots[i])?.char || ""))
              .join("");
            if (isSpellingTokenMatch(builtToken, tok.wordText)) {
              if (item.activeTokenIndex + 1 < sp.tokens.length) {
                item.activeTokenIndex += 1;
                sound.playCorrect(1);
                renderMixedLesson({ autoSpeak: false });
              } else {
                item.solvedCorrectly = true;
                renderMixedLesson({ autoSpeak: false });
                handleMixedLessonCorrect(item);
              }
            } else {
              const fullAttempt = sp.tokens
                .map((t, tIdx) => {
                  if (tIdx < item.activeTokenIndex) return t.wordText;
                  if (tIdx === item.activeTokenIndex) return builtToken;
                  return "...";
                })
                .join(" ");
              failMixedSpelling(fullAttempt);
            }
          });
        });

        dom.arenaStage.querySelectorAll("[data-ml-slot-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (g.locked) return;
            const tIdx = Number(btn.dataset.mlSlotToken);
            const cIdx = Number(btn.dataset.mlSlotIdx);
            const st = sp.tokenStates[tIdx];
            if (!st || st.hintedPositions.has(cIdx)) return;
            sound.playClick();
            st.slots[cIdx] = null;
            renderMixedLesson({ autoSpeak: false });
          });
        });

        const btnHint = document.getElementById("btn-ml-as-hint");
        if (btnHint) {
          btnHint.addEventListener("click", () => {
            if (g.locked) return;
            const tok = sp.tokens[item.activeTokenIndex];
            const st = sp.tokenStates[item.activeTokenIndex];
            if (!tok || !st) return;

            let targetPos = -1;
            for (let i = 0; i < tok.chars.length; i += 1) {
              const c = tok.chars[i];
              if (c.fixed) continue;
              const curTileId = st.slots[i];
              const curTile = curTileId ? tok.bank.find((b) => b.id === curTileId) : null;
              if (!curTile || curTile.norm !== c.norm) {
                targetPos = i;
                break;
              }
            }
            if (targetPos < 0) return;

            const neededNorm = tok.chars[targetPos].norm;
            const usedElsewhere = new Set();
            st.slots.forEach((tid, idx) => {
              if (idx !== targetPos && tid && tid !== "__FIXED__") {
                usedElsewhere.add(tid);
              }
            });
            let tile = tok.bank.find((b) => b.norm === neededNorm && !usedElsewhere.has(b.id));
            if (!tile) {
              tile = tok.bank.find((b) => b.norm === neededNorm);
              if (tile) {
                const oldIdx = st.slots.indexOf(tile.id);
                if (oldIdx !== -1 && !st.hintedPositions.has(oldIdx)) {
                  st.slots[oldIdx] = null;
                }
              }
            }
            if (!tile) return;

            sound.playClick();
            applyHintPenalty(HINT_WORD_COST);
            st.slots[targetPos] = tile.id;
            st.hintedPositions.add(targetPos);
            const isFull = tok.chars.every((c, i) => c.fixed || Boolean(st.slots[i]));
            if (isFull) {
              const builtToken = tok.chars
                .map((c, i) => (c.fixed ? c.char : tok.bank.find((b) => b.id === st.slots[i])?.char || ""))
                .join("");
              if (isSpellingTokenMatch(builtToken, tok.wordText)) {
                if (item.activeTokenIndex + 1 < sp.tokens.length) {
                  item.activeTokenIndex += 1;
                  renderMixedLesson({ autoSpeak: false });
                } else {
                  item.solvedCorrectly = true;
                  renderMixedLesson({ autoSpeak: false });
                  handleMixedLessonCorrect(item);
                }
                return;
              }
            }
            renderMixedLesson({ autoSpeak: false });
          });
        }

        const btnClear = document.getElementById("btn-ml-as-clear");
        if (btnClear) {
          btnClear.addEventListener("click", () => {
            if (g.locked) return;
            sound.playClick();
            const st = sp.tokenStates[item.activeTokenIndex];
            sp.tokens[item.activeTokenIndex].chars.forEach((c, idx) => {
              if (!c.fixed && !st.hintedPositions.has(idx)) st.slots[idx] = null;
            });
            renderMixedLesson({ autoSpeak: false });
          });
        }
      } else {
        const inputEl = document.getElementById("ml-as-input");
        if (inputEl) {
          inputEl.addEventListener("input", () => {
            item.typedValue = inputEl.value;
          });
          if (!g.locked) setTimeout(() => inputEl.focus(), 40);
        }
        const formEl = document.getElementById("ml-as-type-form");
        if (formEl) {
          formEl.addEventListener("submit", (e) => {
            e.preventDefault();
            if (g.locked) return;
            const rawAttempt = String(item.typedValue || "").trim();
            if (!rawAttempt) {
              showGlobalToast("Hãy gõ từ bạn nghe được trước khi kiểm tra nhé!");
              return;
            }
            if (isSpellingPhraseMatch(rawAttempt, sp.word)) {
              item.solvedCorrectly = true;
              handleMixedLessonCorrect(item);
            } else {
              failMixedSpelling(rawAttempt);
            }
          });
        }
      }

      if (autoSpeak) {
        scheduleGameTimeout(() => {
          if (state.game === g && !g.finished && !g.locked) playMixedStageAudio(item, { userInitiated: false });
        }, 120);
      }
      return;
    }

    // ----- CHẶNG C: NGỮ PHÁP (0 LOA, 0 PHÁT ÂM) -----
    if (item.stage === "grammar") {
      const q = item.grammarQ;
      const letters = ["A", "B", "C", "D"];
      const btnThemes = [
        "bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-950",
        "bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-950",
        "bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-950",
        "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-950"
      ];
      const badgeThemes = ["bg-sky-500 text-white", "bg-violet-500 text-white", "bg-amber-500 text-white", "bg-emerald-500 text-white"];
      const highlightedQuestion = escapeHtml(q.question).replace(
        /_{2,}/g,
        `<span class="inline-block px-3 py-0.5 mx-1 rounded-xl bg-indigo-100 text-indigo-700 border-b-2 border-indigo-400 font-black">______</span>`
      );

      dom.arenaStage.innerHTML = `
        <div class="space-y-4 sm:space-y-5">
          ${stageHeaderHtml}
          <div class="p-4 sm:p-7 rounded-3xl bg-slate-50 border-2 border-slate-200/80">
            <div class="gn-question-text text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 leading-snug text-balance">
              ${highlightedQuestion}
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            ${q.shuffledOptions
              .map(
                (opt, idx) => `
                <button type="button" data-idx="${idx}"
                  class="gn-option btn-game w-full min-h-[52px] p-3.5 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 sm:gap-3.5 transition ${btnThemes[idx]}">
                  <span class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${badgeThemes[idx]} font-black text-base sm:text-lg flex items-center justify-center shrink-0 shadow-sm">${letters[idx]}</span>
                  <span class="gn-option-text font-extrabold text-base sm:text-xl leading-snug flex-1 min-w-0 break-words">${escapeHtml(opt.text)}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      `;
      renderIcons(dom.arenaStage);

      dom.arenaStage.querySelectorAll(".gn-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (g.locked || g.finished) return;
          const idx = Number(btn.dataset.idx);
          const chosen = q.shuffledOptions[idx];
          const correctOpt = q.shuffledOptions[q.correctIdx];
          if (!chosen) return;
          if (chosen.isCorrect) {
            btn.classList.add("ring-4", "ring-emerald-300", "!bg-emerald-500", "!text-white", "!border-emerald-600");
            handleMixedLessonCorrect(item);
          } else {
            btn.classList.add("ring-4", "ring-rose-300", "!bg-rose-500", "!text-white", "!border-rose-600");
            handleMixedLessonWrong(item, {
              yourAnswer: chosen.text,
              correctAnswer: `${correctOpt?.text || ""} — ${fillQuestionBlanks(q.question, correctOpt?.text || "")}`,
              explanation: q.explanation || ""
            });
          }
        });
      });
      return;
    }

    // ----- CHẶNG D: SẮP XẾP CÂU (0 LOA, 0 PHÁT ÂM) -----
    const sbItem = item.sentenceItem;
    const selectedChunks = item.selectedChunkIds
      .map((id) => sbItem.bank.find((c) => c.id === id))
      .filter(Boolean);

    dom.arenaStage.innerHTML = `
      <div class="space-y-4 sm:space-y-5">
        ${stageHeaderHtml}
        <div class="p-4 sm:p-5 rounded-2xl bg-indigo-50/80 border-2 border-indigo-100">
          <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-1">Gợi ý nghĩa</div>
          <div class="sb-meaning-text text-lg sm:text-2xl font-black text-slate-900">"${escapeHtml(sbItem.meaning)}"</div>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Câu của bạn (chạm vào cụm để bỏ ra)</div>
          <div id="ml-sb-answer-zone"
            class="min-h-[82px] p-3.5 sm:p-4 rounded-2xl bg-slate-50 border-2 border-dashed ${
              selectedChunks.length > 0 ? "border-indigo-300 bg-indigo-50/30" : "border-slate-300"
            } flex flex-wrap items-center gap-2 sm:gap-2.5">
            ${
              selectedChunks.length === 0
                ? `<span class="text-slate-400 font-bold text-sm sm:text-base">Chọn từng cụm từ bên dưới để ghép thành câu tiếng Anh hoàn chỉnh...</span>`
                : selectedChunks
                    .map(
                      (c) => `
                      <button type="button" data-ml-sel-chunk="${escapeHtml(c.id)}"
                        class="sb-selected-chunk btn-game max-w-full min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-lg whitespace-normal text-center break-words bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-700">
                        ${escapeHtml(c.text)}
                      </button>
                    `
                    )
                    .join("")
            }
          </div>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Ngân hàng cụm ngắn</div>
          <div class="flex flex-wrap gap-2 sm:gap-2.5">
            ${sbItem.bank
              .map((c) => {
                const used = item.selectedChunkIds.includes(c.id);
                return `
                  <button type="button" data-ml-bank-chunk="${escapeHtml(c.id)}" ${used ? "disabled" : ""}
                    class="sb-bank-chunk btn-game max-w-full min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-lg whitespace-normal text-center break-words transition ${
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

        <div class="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div class="flex items-center gap-2">
            <button type="button" id="btn-ml-sb-undo" ${selectedChunks.length === 0 ? "disabled" : ""}
              class="btn-game flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm disabled:opacity-40">
              <span>Hoàn tác</span>
            </button>
            <button type="button" id="btn-ml-sb-clear" ${selectedChunks.length === 0 ? "disabled" : ""}
              class="btn-game flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm disabled:opacity-40">
              <span>Xóa hết</span>
            </button>
          </div>
          <button type="button" id="btn-ml-sb-check" ${selectedChunks.length === 0 || g.locked ? "disabled" : ""}
            class="btn-game w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-emerald-600 border-b-4 font-black text-base shadow-md disabled:opacity-40">
            <i data-lucide="check-circle-2" class="w-5 h-5"></i>
            <span>Kiểm tra câu</span>
          </button>
        </div>
      </div>
    `;
    renderIcons(dom.arenaStage);

    dom.arenaStage.querySelectorAll("[data-ml-bank-chunk]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (g.locked) return;
        const cid = btn.dataset.mlBankChunk;
        if (!item.selectedChunkIds.includes(cid)) {
          sound.playClick();
          item.selectedChunkIds.push(cid);
          renderMixedLesson({ autoSpeak: false });
        }
      });
    });

    dom.arenaStage.querySelectorAll("[data-ml-sel-chunk]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (g.locked) return;
        const cid = btn.dataset.mlSelChunk;
        sound.playClick();
        item.selectedChunkIds = item.selectedChunkIds.filter((id) => id !== cid);
        renderMixedLesson({ autoSpeak: false });
      });
    });

    const btnUndo = document.getElementById("btn-ml-sb-undo");
    if (btnUndo) {
      btnUndo.addEventListener("click", () => {
        if (g.locked || !item.selectedChunkIds.length) return;
        sound.playClick();
        item.selectedChunkIds.pop();
        renderMixedLesson({ autoSpeak: false });
      });
    }

    const btnClear = document.getElementById("btn-ml-sb-clear");
    if (btnClear) {
      btnClear.addEventListener("click", () => {
        if (g.locked || !item.selectedChunkIds.length) return;
        sound.playClick();
        item.selectedChunkIds = [];
        renderMixedLesson({ autoSpeak: false });
      });
    }

    const btnCheck = document.getElementById("btn-ml-sb-check");
    if (btnCheck) {
      btnCheck.addEventListener("click", () => {
        if (g.locked || !selectedChunks.length) return;
        const selectedTokens = selectedChunks.map((c) => c.text);
        const built = selectedTokens.join(" ").replace(/\s+/g, " ").trim();
        const isExactMatch =
          selectedTokens.length === sbItem.targetTokens.length &&
          selectedTokens.every((t, i) => t.toLowerCase() === sbItem.targetTokens[i].toLowerCase());
        if (isExactMatch) {
          handleMixedLessonCorrect(item);
        } else {
          handleMixedLessonWrong(item, {
            yourAnswer: built,
            correctAnswer: sbItem.sentence,
            explanation: `Nghĩa: "${sbItem.meaning}"`
          });
        }
      });
    }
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

    let updatedClassList = leaderboard.getFiltered({
      grade: g.grade,
      unitId: g.unit.id,
      mode: g.mode
    });
    let highlightEntryId = null;
    let localEntryId = null;
    let shouldSubmitCloud = false;
    dom.resLbNote.classList.add("hidden");

    if (completedAll) {
      recordGameCompletionProgress({ mode: g.mode, grade: g.grade });
      if (!g.isMistakeLoop && g.unit) {
        markActivityDone(g.unit.id, g.mode);
        const stNow = loadStreakState();
        postPracticeLogToSheet({
          student_id: state.studentId,
          student_name: state.playerName,
          grade: g.grade,
          class_name: state.playerClass,
          unit: g.unit.id,
          mode: g.mode,
          score: g.score,
          total: g.totalQuestions || 0,
          streak: stNow.current_streak
        });
        if (!g.unit.isComprehensiveReview) {
          if (g.mode === "speed-match") {
            unitPath.markStageDone(g.unit.id, "vocab");
          } else if (g.mode === "audio-spelling") {
            unitPath.markStageDone(g.unit.id, "spelling");
          } else if (g.mode === "grammar-ninja" || g.mode === "sentence-builder") {
            unitPath.markStageDone(g.unit.id, "grammar");
          } else if (g.mode === "mixed-lesson") {
            unitPath.markStageDone(g.unit.id, "mixed");
          }
        }
        if (g.mode === "mixed-lesson" && accuracy >= 80) {
          triggerConfettiBurst();
        }
      }
    }

    if (g.isMistakeLoop) {
      dom.resLbNote.textContent = g.isSmartReview
        ? "Hoàn thành phiên Ôn tập thông minh! Tiến độ trí nhớ (SRS) & Chuỗi ngày đã được cập nhật."
        : "Phiên Luyện lại câu sai không ghi đè vào Bảng Xếp Hạng Lớp.";
      dom.resLbNote.classList.remove("hidden");
    } else if (!completedAll) {
      dom.resLbNote.textContent = "Cần hoàn thành trọn bộ câu hỏi mới được ghi danh lên Bảng Xếp Hạng Lớp.";
      dom.resLbNote.classList.remove("hidden");
    } else {
      const entryId = `entry-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      localEntryId = entryId;
      const lbResult = leaderboard.addEntry({
        id: entryId,
        name: state.playerName,
        avatar: state.playerAvatar,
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
      updatedClassList = lbResult.list;

      if (lbResult.skippedZero) {
        dom.resLbNote.textContent = "Lượt chơi 0 điểm chưa được ghi vào Bảng Xếp Hạng Lớp.";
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
    dom.resultPlayerTitle.textContent = g.isMistakeLoop
      ? `${state.playerAvatar} Hoàn thành ôn lỗi sai, ${state.playerName}!`
      : `${state.playerAvatar} Chúc mừng ${state.playerName}!`;

    dom.resultMetaSubtitle.textContent = `Khối ${g.grade} • ${g.unit.title} • ${MODE_META[g.mode].name}${
      g.isMistakeLoop
        ? " (Vòng sửa lỗi 100%)"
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
                ? `<button type="button" data-review-speak="${escapeHtml(item.speakText)}" data-review-audio="${escapeHtml(item.speakAudio || "")}"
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
        btn.addEventListener("click", () =>
          speech.speak(btn.dataset.reviewSpeak, {
            audioUrl: btn.dataset.reviewAudio || "",
            userInitiated: true,
            immediate: true
          })
        );
      });
    }

    dom.resLbTitle.textContent = `Bảng Xếp Hạng Lớp • Khối ${g.grade}`;
    if (dom.resLbScope) {
      dom.resLbScope.textContent = `${g.unit.title} • ${MODE_META[g.mode].name}`;
    }
    if (dom.resLbTotalCount) {
      dom.resLbTotalCount.textContent = `Tổng: ${updatedClassList.length} học sinh`;
    }
    renderLeaderboardList(dom.resultLeaderboardList, updatedClassList, highlightEntryId);

    switchScreen("result");
    renderIcons(dom.screenResult);

    syncResultLeaderboard(g, accuracy, shouldSubmitCloud, localEntryId);
  }

  function canBuildPracticeFromGame(g) {
    if (!g) return false;
    if (g.mode === "mixed-lesson") return false;
    if (g.mode === "audio-spelling") return g.rawWrongEntities.vocab.size >= 1;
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

    if (g.mode === "audio-spelling") {
      practiceUnit.vocab = Array.from(g.rawWrongEntities.vocab.values());
    } else if (g.mode === "speed-match") {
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
      unit: practiceUnit,
      distractorPool: Array.isArray(g.distractorPool) && g.distractorPool.length ? g.distractorPool : (g.unit?.vocab || [])
    });
  }

  /* --------------------------------------------------------------------------
   * 6E. BẢNG XẾP HẠNG LỚP ĐẦY ĐỦ (TRANG KẾT QUẢ & MODAL — ĐỒNG BỘ SUPABASE)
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
    const gStr = String(grade || "");
    const units = window.APP_DATA?.grades?.[gStr]?.units || [];
    const found = units.find((u) => String(u.id) === String(unitId));
    if (found) return found.title;
    const comp = getComprehensiveReviewListForGrade(gStr).find((c) => String(c.id) === String(unitId));
    return comp ? comp.title : unitId;
  }

  function buildSheetRowPayload({
    id,
    createdAt,
    student_name,
    class_name,
    avatar,
    grade,
    unit,
    mode,
    score,
    accuracy,
    time_seconds
  }) {
    const sb = window.VGASupabase;
    const formattedTime =
      sb && typeof sb.formatDateTimeVN === "function"
        ? sb.formatDateTimeVN(createdAt || Date.now())
        : "";
    return {
      id: String(id || ""),
      created_at_vn: formattedTime,
      student_name: String(student_name || "").trim() || "Ẩn danh",
      class_name: String(class_name || "").trim(),
      avatar: String(avatar || "").trim() || "🎓",
      grade: String(grade || ""),
      unit: String(unit || ""),
      mode: String(mode || ""),
      mode_label: MODE_META[mode]?.name || String(mode || ""),
      score: Math.round(Number(score) || 0),
      accuracy: Math.max(0, Math.min(100, Math.round(Number(accuracy) || 0))),
      time_seconds: Math.max(0, Math.round(Number(time_seconds) || 0))
    };
  }

  async function syncResultLeaderboard(g, accuracy, shouldSubmitCloud, localEntryId = null) {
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
        class_name: state.playerClass || null,
        avatar: state.playerAvatar,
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

      // Đẩy ngầm 1 bản ghi sang Google Sheets (không chặn giao diện)
      if (typeof sb.pushRecordToGoogleSheets === "function") {
        const sheetRow = buildSheetRowPayload({
          id: submitRes?.id || localEntryId || `local-${Date.now()}`,
          createdAt: submitRes?.created_at || Date.now(),
          student_name: state.playerName,
          class_name: state.playerClass || "",
          avatar: state.playerAvatar,
          grade: String(g.grade),
          unit: String(g.unit.id),
          mode: String(g.mode),
          score: g.score,
          accuracy,
          time_seconds: g.elapsedSec
        });
        sb.pushRecordToGoogleSheets(sheetRow).catch(() => {});
      }
    }

    const fetchRes = await sb.fetchLeaderboard({
      grade: String(g.grade),
      unit: String(g.unit.id),
      mode: String(g.mode)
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
      if (dom.resLbTotalCount) {
        dom.resLbTotalCount.textContent = `Tổng: ${fetchRes.entries.length} học sinh`;
      }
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
                  <span class="text-lg sm:text-xl leading-none shrink-0" aria-hidden="true">${escapeHtml(entry.avatar || "🎓")}</span>
                  <span class="font-black text-slate-900 text-sm sm:text-base truncate">${escapeHtml(entry.name)}</span>
                  ${
                    entry.class_name
                      ? `<span class="px-1.5 py-0.5 rounded-md bg-slate-200/80 text-slate-700 text-[10px] font-extrabold shrink-0">${escapeHtml(entry.class_name)}</span>`
                      : ""
                  }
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
    const entries = getDisplayUnitEntriesForGrade(state.modalLbGrade);
    state.modalLbUnit =
      state.modalLbUnit === "all"
        ? "all"
        : mapLegacyReviewIdToComprehensive(state.modalLbGrade, state.modalLbUnit);

    const options = [`<option value="all">Tất cả các bài (${entries.length})</option>`];
    entries.forEach((entry) => {
      options.push(`<option value="${escapeHtml(entry.id)}">${escapeHtml(entry.title)}</option>`);
    });
    dom.lbFilterUnit.innerHTML = options.join("");
    if (entries.some((entry) => String(entry.id) === String(state.modalLbUnit))) {
      dom.lbFilterUnit.value = state.modalLbUnit;
    } else {
      state.modalLbUnit = "all";
      dom.lbFilterUnit.value = "all";
    }
  }

  function openLeaderboardModal(
    defaultGrade = state.selectedGrade,
    defaultUnitId = "all",
    defaultMode = "all"
  ) {
    if (state.screen === "arena") return;
    sound.playClick();
    state.modalLbGrade = String(defaultGrade || state.selectedGrade);
    state.modalLbUnit = String(defaultUnitId || "all");
    state.modalLbMode = String(defaultMode || "all");
    state.modalLbPeriod = "week";
    state.modalLbClass = state.playerClass || "all";
    if (dom.lbFilterMode) {
      dom.lbFilterMode.value = state.modalLbMode;
    }
    if (dom.lbAdvancedFilters) {
      dom.lbAdvancedFilters.classList.add("hidden");
    }
    dom.modalLeaderboard.classList.remove("hidden");
    switchLeaderboardTab(state.modalLbTab || "score");
  }

  function switchLeaderboardTab(tab = "score") {
    state.modalLbTab = tab === "streak" ? "streak" : "score";
    const isStreak = state.modalLbTab === "streak";

    if (dom.btnLbTabScore) {
      dom.btnLbTabScore.className = `btn-game py-2 px-3 rounded-xl border-2 font-black text-xs sm:text-sm transition ${
        !isStreak
          ? "bg-amber-100 text-amber-900 border-amber-400"
          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-amber-50"
      }`;
    }
    if (dom.btnLbTabStreak) {
      dom.btnLbTabStreak.className = `btn-game py-2 px-3 rounded-xl border-2 font-black text-xs sm:text-sm transition ${
        isStreak
          ? "bg-orange-100 text-orange-900 border-orange-400"
          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-orange-50"
      }`;
    }
    if (dom.lbScoreFilters) dom.lbScoreFilters.classList.toggle("hidden", isStreak);
    if (dom.btnClearGradeLb) dom.btnClearGradeLb.classList.toggle("hidden", isStreak);

    renderModalLeaderboard();
  }

  function renderStreakList(container, entries) {
    if (!entries || entries.length === 0) {
      container.innerHTML = `
        <div class="p-8 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-center space-y-2">
          <div class="text-3xl">🔥</div>
          <div class="font-extrabold text-slate-500">Chưa có học sinh nào ghi nhận chuỗi ngày học ở Khối này</div>
          <p class="text-xs font-bold text-slate-400">Hoàn thành ít nhất 1 ván game mỗi ngày để lên Bảng Chăm Chỉ!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = entries
      .map((entry, index) => {
        const rank = index + 1;
        let rankBadge = `<span class="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 font-black text-sm flex items-center justify-center shrink-0">${rank}</span>`;
        if (rank === 1) rankBadge = `<span class="w-8 h-8 rounded-xl bg-amber-400 text-amber-950 font-black text-sm flex items-center justify-center shrink-0 shadow-sm">1</span>`;
        else if (rank === 2) rankBadge = `<span class="w-8 h-8 rounded-xl bg-slate-300 text-slate-800 font-black text-sm flex items-center justify-center shrink-0">2</span>`;
        else if (rank === 3) rankBadge = `<span class="w-8 h-8 rounded-xl bg-orange-300 text-orange-950 font-black text-sm flex items-center justify-center shrink-0">3</span>`;

        const isGoldStreak = Math.max(Number(entry.current_streak || 0), Number(entry.best_streak || 0)) >= 7;
        return `
          <div class="p-3 rounded-2xl border-2 ${
            isGoldStreak ? "bg-amber-50/70 border-amber-300 ring-1 ring-amber-200" : "bg-slate-50/80 border-slate-100"
          } flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              ${rankBadge}
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-lg sm:text-xl leading-none shrink-0" aria-hidden="true">${escapeHtml(entry.avatar || "🎓")}</span>
                  <span class="font-black text-slate-900 text-sm sm:text-base truncate">${escapeHtml(entry.name)}</span>
                  ${
                    entry.class_name
                      ? `<span class="px-1.5 py-0.5 rounded-md bg-slate-200/80 text-slate-700 text-[10px] font-extrabold shrink-0">${escapeHtml(entry.class_name)}</span>`
                      : ""
                  }
                </div>
                <div class="text-[11px] font-bold text-slate-500 mt-0.5">
                  Kỷ lục: ${entry.best_streak} ngày${entry.last_active_date ? ` • Gần nhất: ${escapeHtml(entry.last_active_date)}` : ""}
                </div>
              </div>
            </div>
            <div class="shrink-0 px-3 py-1 rounded-xl bg-orange-100 text-orange-800 border border-orange-200 font-black text-xs sm:text-sm whitespace-nowrap">
              🔥 ${entry.current_streak} ngày
            </div>
          </div>
        `;
      })
      .join("");
  }

  function closeLeaderboardModal() {
    dom.modalLeaderboard.classList.add("hidden");
  }

  function renderPeriodTogglePair(weekBtn, allBtn, hintEl, period) {
    const isWeek = period === "week";
    const weekInfo = getVietnamWeekStartIso();
    if (weekBtn) {
      weekBtn.className = isWeek
        ? "px-3 py-1.5 rounded-lg font-black text-xs bg-indigo-600 text-white shadow-sm transition"
        : "px-3 py-1.5 rounded-lg font-extrabold text-xs text-slate-600 hover:bg-white transition";
    }
    if (allBtn) {
      allBtn.className = !isWeek
        ? "px-3 py-1.5 rounded-lg font-black text-xs bg-indigo-600 text-white shadow-sm transition"
        : "px-3 py-1.5 rounded-lg font-extrabold text-xs text-slate-600 hover:bg-white transition";
    }
    if (hintEl) {
      hintEl.textContent = isWeek ? `Từ T2 ${weekInfo.label} (00:00 giờ VN)` : "Toàn bộ thời gian";
    }
  }

  function populateClassFilterDropdown(selectEl, grade = "all", currentVal = "all", extraClasses = []) {
    if (!selectEl) return "all";
    const dynamicClasses = getRosterClassList(state.rosterStudents);
    const gradeStr = String(grade || "all");
    const baseClasses =
      gradeStr !== "all"
        ? dynamicClasses.filter((c) => {
            const g = getGradeFromClassName(c);
            return !g || g === gradeStr;
          })
        : [...dynamicClasses];
    const fallbackBase =
      baseClasses.length > 0
        ? baseClasses
        : gradeStr !== "all" && CLASS_OPTIONS_BY_GRADE[gradeStr]
        ? [...CLASS_OPTIONS_BY_GRADE[gradeStr]]
        : [...ALL_KNOWN_CLASSES];
    const seen = new Set(fallbackBase);
    (Array.isArray(extraClasses) ? extraClasses : []).forEach((cls) => {
      const clean = normalizeClassNameDisplay(cls);
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        fallbackBase.push(clean);
      }
    });
    const options = [`<option value="all">Tất cả Lớp</option>`].concat(
      fallbackBase.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
    );
    selectEl.innerHTML = options.join("");
    const nextVal = currentVal && currentVal !== "all" && seen.has(currentVal) ? currentVal : "all";
    selectEl.value = nextVal;
    return nextVal;
  }

  function filterEntriesByClass(entries, className) {
    const list = Array.isArray(entries) ? entries : [];
    const target = String(className || "").trim();
    if (!target || target === "all") return list;
    return list.filter((e) => entryMatchesClass(e, target));
  }

  async function renderModalLeaderboard() {
    renderPeriodTogglePair(dom.btnLbPeriodWeek, dom.btnLbPeriodAll, dom.lbPeriodHint, state.modalLbPeriod);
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
        state.modalLbClass = "all";
        state.modalLbUnit = state.modalLbGrade === state.selectedGrade ? state.selectedUnitId || "all" : "all";
        renderModalLeaderboard();
      });
    });

    if (state.modalLbTab === "streak") {
      if (dom.lbTotalCount) dom.lbTotalCount.textContent = "Đang tải...";
      dom.modalLeaderboardBody.innerHTML = `<div class="p-6 text-center text-sm font-bold text-slate-500">Đang tải Bảng Chăm Chỉ từ Supabase...</div>`;
      const seq = ++state.lbFetchSeq;
      const sb = window.VGASupabase;
      if (!sb || typeof sb.fetchStudentStreaks !== "function") {
        dom.modalLeaderboardBody.innerHTML = `<div class="p-6 text-center text-sm font-bold text-amber-700">Chưa sẵn sàng kết nối Supabase.</div>`;
        return;
      }
      const res = await sb.fetchStudentStreaks({ grade: state.modalLbGrade });
      if (seq !== state.lbFetchSeq) return;
      if (res && res.ok) {
        if (dom.lbTotalCount) dom.lbTotalCount.textContent = `Tổng: ${res.entries.length} học sinh`;
        renderStreakList(dom.modalLeaderboardBody, res.entries);
      } else {
        if (dom.lbTotalCount) dom.lbTotalCount.textContent = "Tổng: 0 học sinh";
        dom.modalLeaderboardBody.innerHTML = `<div class="p-6 text-center text-sm font-bold text-rose-600">Không tải được Bảng Chăm Chỉ (kiểm tra mạng).</div>`;
      }
      return;
    }

    state.modalLbClass = populateClassFilterDropdown(dom.lbFilterClass, state.modalLbGrade, state.modalLbClass);
    populateLbUnitDropdown();
    if (dom.lbFilterMode) {
      dom.lbFilterMode.value = state.modalLbMode;
    }

    const showUnitChip = state.modalLbUnit === "all";
    const weekInfo = getVietnamWeekStartIso();
    const isWeek = state.modalLbPeriod === "week";
    const localEntries = filterEntriesByClass(
      leaderboard.getFiltered({
        grade: state.modalLbGrade,
        unitId: state.modalLbUnit,
        mode: state.modalLbMode,
        sinceMs: isWeek ? weekInfo.ms : null
      }),
      state.modalLbClass
    );
    if (dom.lbTotalCount) {
      dom.lbTotalCount.textContent = `Tổng: ${localEntries.length} học sinh`;
    }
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
      sinceIso: isWeek ? weekInfo.iso : null
    });

    if (seq !== state.lbFetchSeq) return;

    if (cloudRes && cloudRes.ok) {
      setCloudStatusBadge(dom.lbCloudStatus, "cloud", "Đám mây Supabase");
      state.modalLbClass = populateClassFilterDropdown(
        dom.lbFilterClass,
        state.modalLbGrade,
        state.modalLbClass,
        cloudRes.entries.map((e) => e.class_name)
      );
      const filteredCloud = filterEntriesByClass(cloudRes.entries, state.modalLbClass);
      if (dom.lbTotalCount) {
        dom.lbTotalCount.textContent = `Tổng: ${filteredCloud.length} học sinh`;
      }
      renderLeaderboardList(dom.modalLeaderboardBody, filteredCloud, null, { showUnitChip });
    } else {
      setCloudStatusBadge(dom.lbCloudStatus, "fallback", sb.statusLabel(cloudRes));
    }
  }

  /* --------------------------------------------------------------------------
   * 7. TEACHER STUDIO (PIN CỐ ĐỊNH, ĐẤU ĐỘI MÁY CHIẾU, XÓA BXH SUPABASE)
   * -------------------------------------------------------------------------- */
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
    if (updatePinLockUI()) return;

    const pin = dom.inputTeacherPin.value.trim();
    if (!pin) {
      dom.teacherPinError.textContent = "Vui lòng nhập mã PIN Giáo viên.";
      dom.teacherPinError.classList.remove("hidden");
      dom.inputTeacherPin.focus();
      return;
    }

    const sb = window.VGASupabase;
    if (!sb || typeof sb.verifyTeacherPin !== "function") {
      dom.teacherPinError.textContent = "Chưa kết nối được máy chủ xác thực Supabase.";
      dom.teacherPinError.classList.remove("hidden");
      return;
    }

    const prevText = dom.btnSubmitPin.textContent;
    dom.btnSubmitPin.disabled = true;
    dom.btnSubmitPin.textContent = "Đang kiểm tra...";
    let res;
    try {
      res = await sb.verifyTeacherPin(pin);
    } finally {
      dom.btnSubmitPin.disabled = false;
      dom.btnSubmitPin.textContent = prevText;
    }

    if (res && res.ok) {
      teacherAuth.resetFailures();
      sound.playCorrect(2);
      const callback = state.pinAction?.onSuccess;
      closePinModal();
      if (typeof callback === "function") callback();
      return;
    }

    sound.playWrong();
    if (res && res.invalidPin) {
      const failState = teacherAuth.recordFailure();
      if (failState.locked) {
        updatePinLockUI();
        stopPinLockCountdown();
        state.pinLockTimer = setInterval(() => {
          if (!updatePinLockUI()) {
            dom.teacherPinError.classList.add("hidden");
            dom.inputTeacherPin.focus();
          }
        }, 1000);
      } else {
        dom.teacherPinError.textContent = `Mã PIN không đúng! Còn ${failState.attemptsLeft} lần thử trước khi tạm khóa 30s.`;
        dom.teacherPinError.classList.remove("hidden");
        dom.inputTeacherPin.classList.add("border-rose-400", "animate-shake");
        setTimeout(() => dom.inputTeacherPin.classList.remove("animate-shake"), 380);
        dom.inputTeacherPin.select();
      }
      return;
    }

    dom.teacherPinError.textContent = res?.error || "Không thể xác thực mã PIN trên Supabase (kiểm tra mạng).";
    dom.teacherPinError.classList.remove("hidden");
  }

  function normalizeTeacherStudentKey(name) {
    return normalizeVietnameseKey(name);
  }

  function populateTcLbUnitDropdown() {
    if (!dom.tcLbFilterUnit) return;
    const grade = state.tcLbGrade || "all";
    const options = [`<option value="all">Tất cả các Unit</option>`];
    if (grade !== "all" && window.APP_DATA?.grades?.[grade]?.units) {
      const entries = getDisplayUnitEntriesForGrade(grade);
      state.tcLbUnit =
        state.tcLbUnit === "all"
          ? "all"
          : mapLegacyReviewIdToComprehensive(grade, state.tcLbUnit);
      entries.forEach((entry) => {
        options.push(`<option value="${escapeHtml(entry.id)}">${escapeHtml(entry.title)}</option>`);
      });
      dom.tcLbFilterUnit.innerHTML = options.join("");
      if (entries.some((entry) => String(entry.id) === String(state.tcLbUnit))) {
        dom.tcLbFilterUnit.value = state.tcLbUnit;
      } else {
        state.tcLbUnit = "all";
        dom.tcLbFilterUnit.value = "all";
      }
    } else {
      dom.tcLbFilterUnit.innerHTML = `<option value="all">Tất cả các Unit (chọn Khối để lọc Unit)</option>`;
      state.tcLbUnit = "all";
      dom.tcLbFilterUnit.value = "all";
    }
  }

  function analyzeTeacherDuplicates(rawEntries) {
    const list = Array.isArray(rawEntries) ? rawEntries : [];
    const byGradeAndName = new Map();

    list.forEach((entry) => {
      const nameKey = normalizeTeacherStudentKey(entry.student_name);
      if (!nameKey) return;
      const gradeKey = String(entry.grade || "").trim();
      const classKey = normalizeClassKey(entry.class_name);
      const baseKey = `${gradeKey}|${nameKey}`;
      if (!byGradeAndName.has(baseKey)) {
        byGradeAndName.set(baseKey, { byClass: new Map(), legacy: [] });
      }
      const bucket = byGradeAndName.get(baseKey);
      if (classKey) {
        if (!bucket.byClass.has(classKey)) bucket.byClass.set(classKey, []);
        bucket.byClass.get(classKey).push(entry);
      } else {
        bucket.legacy.push(entry);
      }
    });

    const compareRaw = (a, b) => {
      if ((Number(b.score) || 0) !== (Number(a.score) || 0)) {
        return (Number(b.score) || 0) - (Number(a.score) || 0);
      }
      const durA = Number.isFinite(Number(a.time_seconds)) ? Number(a.time_seconds) : 999999;
      const durB = Number.isFinite(Number(b.time_seconds)) ? Number(b.time_seconds) : 999999;
      if (durA !== durB) return durA - durB;
      if ((Number(b.accuracy) || 0) !== (Number(a.accuracy) || 0)) {
        return (Number(b.accuracy) || 0) - (Number(a.accuracy) || 0);
      }
      const tA = a.created_at ? Date.parse(a.created_at) || 0 : 0;
      const tB = b.created_at ? Date.parse(b.created_at) || 0 : 0;
      return tB - tA;
    };

    const studentGroups = [];
    byGradeAndName.forEach(({ byClass, legacy }) => {
      if (byClass.size === 0) {
        if (legacy.length > 0) studentGroups.push(legacy);
        return;
      }
      if (byClass.size === 1) {
        const onlyList = Array.from(byClass.values())[0];
        studentGroups.push([...onlyList, ...legacy]);
        return;
      }
      // 2+ lớp khác nhau trùng tên trong cùng Khối -> giữ tách biệt từng lớp
      const classLists = Array.from(byClass.values()).map((arr) => [...arr].sort(compareRaw));
      classLists.sort((a, b) => compareRaw(a[0], b[0]));
      if (legacy.length > 0 && classLists.length > 0) {
        classLists[0] = [...classLists[0], ...legacy];
      }
      classLists.forEach((grp) => studentGroups.push(grp));
    });

    const duplicateEntrySet = new Set();
    const redundantEntries = [];

    studentGroups.forEach((group) => {
      if (group.length >= 2) {
        const sortedGroup = [...group].sort(compareRaw);
        sortedGroup.forEach((item) => duplicateEntrySet.add(item));
        sortedGroup.slice(1).forEach((item) => redundantEntries.push(item));
      }
    });

    return {
      uniqueCount: studentGroups.length,
      duplicateEntrySet,
      redundantEntries
    };
  }

  function renderTeacherLeaderboard() {
    if (!dom.tcLbList) return;
    const allRaw = Array.isArray(state.tcLbRawEntries) ? state.tcLbRawEntries : [];
    state.tcLbClass = populateClassFilterDropdown(
      dom.tcLbFilterClass,
      state.tcLbGrade || "all",
      state.tcLbClass,
      allRaw.map((e) => e.class_name)
    );
    const rawList = filterEntriesByClass(allRaw, state.tcLbClass);
    const { uniqueCount, duplicateEntrySet, redundantEntries } = analyzeTeacherDuplicates(rawList);

    if (dom.tcLbSummary) {
      dom.tcLbSummary.textContent = `Tổng: ${rawList.length} lượt nộp • ${uniqueCount} học sinh • ${redundantEntries.length} bản ghi trùng`;
    }
    if (dom.tcTabLbBadge) {
      dom.tcTabLbBadge.textContent = String(rawList.length);
      dom.tcTabLbBadge.classList.toggle("hidden", rawList.length === 0);
    }
    if (dom.btnTcDedupeLb && dom.btnTcDedupeLabel) {
      dom.btnTcDedupeLb.disabled = redundantEntries.length === 0;
      dom.btnTcDedupeLabel.textContent = `Dọn tự động bản ghi trùng tên (${redundantEntries.length})`;
    }

    const searchKey = normalizeTeacherStudentKey(state.tcLbSearch);
    const rankedList = rawList.map((entry, idx) => ({
      ...entry,
      _rank: idx + 1,
      _isDuplicate: duplicateEntrySet.has(entry)
    }));

    const visibleList = searchKey
      ? rankedList.filter((entry) => normalizeTeacherStudentKey(entry.student_name).includes(searchKey))
      : rankedList;

    if (visibleList.length === 0) {
      dom.tcLbList.innerHTML = `
        <div class="p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 text-center space-y-1.5">
          <div class="font-black text-slate-600 text-sm">
            ${rawList.length === 0 ? "Chưa có dữ liệu bảng xếp hạng trong bộ lọc này" : "Không tìm thấy học sinh phù hợp từ khóa tìm kiếm"}
          </div>
          <p class="text-xs font-bold text-slate-400">
            ${rawList.length === 0 ? "Hãy chọn bộ lọc Khối / Unit khác hoặc bấm Tải lại." : "Thử xóa bớt từ khóa tìm kiếm để xem đầy đủ danh sách."}
          </p>
        </div>
      `;
      return;
    }

    dom.tcLbList.innerHTML = visibleList
      .map((entry) => {
        const rank = entry._rank;
        const modeInfo = MODE_META[entry.mode] || { name: entry.mode || "—", badgeClass: "bg-slate-100 text-slate-700" };
        const unitLabel = entry.unit ? resolveUnitShortTitle(entry.grade, entry.unit) : "";
        const rankCls =
          rank === 1
            ? "bg-amber-400 text-amber-950"
            : rank === 2
            ? "bg-slate-300 text-slate-800"
            : rank === 3
            ? "bg-orange-300 text-orange-950"
            : "bg-slate-200 text-slate-700";

        return `
          <div class="p-3 rounded-2xl border-2 ${
            entry._isDuplicate ? "bg-amber-50/70 border-amber-300" : "bg-white border-slate-200/80"
          } flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="flex items-start sm:items-center gap-2.5 min-w-0">
              <span class="w-8 h-8 rounded-xl ${rankCls} font-black text-xs sm:text-sm flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                ${rank}
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-base sm:text-lg leading-none shrink-0" aria-hidden="true">${escapeHtml(entry.avatar || "🎓")}</span>
                  <span class="font-black text-sm sm:text-base text-slate-900 break-words">${escapeHtml(entry.student_name)}</span>
                  ${
                    entry._isDuplicate
                      ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-black uppercase">Trùng tên</span>`
                      : ""
                  }
                </div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1">
                  ${
                    entry.grade
                      ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-black bg-slate-100 text-slate-700">Khối ${escapeHtml(entry.grade)}</span>`
                      : ""
                  }
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ${modeInfo.badgeClass}">
                    ${escapeHtml(modeInfo.name)}
                  </span>
                  ${
                    unitLabel
                      ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600 truncate max-w-[170px]">${escapeHtml(unitLabel)}</span>`
                      : ""
                  }
                  <span class="text-[11px] font-bold text-slate-600">Chính xác ${entry.accuracy}%</span>
                  ${
                    Number.isFinite(entry.time_seconds)
                      ? `<span class="text-[11px] font-extrabold text-indigo-600">⏱ ${formatStopwatch(entry.time_seconds)}</span>`
                      : ""
                  }
                  <span class="text-[11px] font-bold text-slate-400">• ${escapeHtml(formatDateTimeVN(entry.created_at))}</span>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between sm:justify-end gap-3 shrink-0 pl-10 sm:pl-0">
              <div class="text-left sm:text-right">
                <div class="font-black text-base sm:text-lg text-indigo-700 leading-tight">${Number(entry.score || 0).toLocaleString("vi-VN")}</div>
                <div class="text-[10px] font-extrabold text-slate-400 uppercase">điểm</div>
              </div>
              <button type="button" data-tc-delete-id="${escapeHtml(String(entry.id))}"
                aria-label="Xóa lượt chơi của ${escapeHtml(entry.student_name)}"
                title="Xóa bản ghi này"
                class="tc-delete-row-btn btn-game w-9 h-9 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border-2 border-rose-200 border-b-4 flex items-center justify-center shrink-0 transition">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    renderIcons(dom.tcLbList);
  }

  async function loadTeacherLeaderboard() {
    if (!dom.tcLbList) return;
    renderPeriodTogglePair(dom.btnTcPeriodWeek, dom.btnTcPeriodAll, dom.tcPeriodHint, state.tcLbPeriod);
    const weekInfo = getVietnamWeekStartIso();
    const isWeek = state.tcLbPeriod === "week";
    const seq = ++state.tcLbFetchSeq;
    const sb = window.VGASupabase;

    if (dom.tcLbList) {
      dom.tcLbList.innerHTML = `
        <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs sm:text-sm font-bold text-slate-500">
          Đang tải danh sách bản ghi gốc...
        </div>
      `;
    }

    if (sb && typeof sb.fetchRawLeaderboard === "function") {
      setCloudStatusBadge(dom.tcLbCloudStatus, "loading", "Đang tải từ Supabase...");
      const res = await sb.fetchRawLeaderboard({
        grade: state.tcLbGrade || "all",
        unit: state.tcLbUnit || "all",
        mode: state.tcLbMode || "all",
        sinceIso: isWeek ? weekInfo.iso : null
      });
      if (seq !== state.tcLbFetchSeq) return;

      if (res && res.ok) {
        state.tcLbRawEntries = res.entries;
        state.tcLbSource = "cloud";
        setCloudStatusBadge(dom.tcLbCloudStatus, "cloud", "Đám mây Supabase");
        renderTeacherLeaderboard();
        return;
      }
      setCloudStatusBadge(dom.tcLbCloudStatus, "fallback", sb.statusLabel(res));
    } else {
      setCloudStatusBadge(dom.tcLbCloudStatus, "fallback", "Dự phòng cục bộ (localStorage)");
    }

    state.tcLbRawEntries = leaderboard.getRawFiltered({
      grade: state.tcLbGrade || "all",
      unitId: state.tcLbUnit || "all",
      mode: state.tcLbMode || "all",
      sinceMs: isWeek ? weekInfo.ms : null
    });
    state.tcLbSource = "local";
    renderTeacherLeaderboard();
  }

  function refreshVisiblePublicLeaderboards() {
    if (dom.modalLeaderboard && !dom.modalLeaderboard.classList.contains("hidden")) {
      renderModalLeaderboard();
    }
    if (state.screen === "result" && state.game) {
      syncResultLeaderboard(state.game, 0, false);
    }
  }

  function resolveUnitById(grade, unitId) {
    const gStr = String(grade || state.selectedGrade || "8");
    const gradeData = window.APP_DATA?.grades?.[gStr];
    if (!gradeData) return null;
    const compUnit = buildComprehensiveReviewUnit(gStr, unitId);
    if (compUnit) return compUnit;
    return gradeData.units.find((u) => u.id === unitId) || gradeData.units[0] || null;
  }

  function formatOralScore10(correct, total) {
    const t = Number(total || 0);
    const c = Number(correct || 0);
    if (t <= 0) return "0.0";
    return ((c / t) * 10).toFixed(1);
  }

  function buildOralVocabWordDistractors(unit, grade, correctObj) {
    const correctWord = String(correctObj?.word || "").trim();
    const seen = new Set([correctWord.toLowerCase()]);
    const distractors = [];

    const collectFrom = (arr) => {
      shuffleArray(arr || []).forEach((v) => {
        if (distractors.length >= 3) return;
        const w = String(v?.word || "").trim();
        const k = w.toLowerCase();
        if (!w || seen.has(k)) return;
        seen.add(k);
        distractors.push(w);
      });
    };

    collectFrom(unit?.vocab);
    if (distractors.length < 3) {
      const gradeUnits = window.APP_DATA?.grades?.[String(grade)]?.units || [];
      shuffleArray(gradeUnits).forEach((u) => {
        if (distractors.length < 3) collectFrom(u?.vocab);
      });
    }

    return shuffleArray([
      { text: correctWord, isCorrect: true },
      ...distractors.slice(0, 3).map((text) => ({ text, isCorrect: false }))
    ]);
  }

  function pickOralWithoutRepeat(pool, count, keyFn, excludeKeys) {
    const list = Array.isArray(pool) ? pool : [];
    if (!list.length || count <= 0) return [];
    const ex = excludeKeys instanceof Set ? excludeKeys : new Set();
    const fresh = [];
    const repeated = [];
    list.forEach((item) => {
      const k = keyFn(item);
      if (k && ex.has(k)) repeated.push(item);
      else fresh.push(item);
    });
    return [...shuffleArray(fresh), ...shuffleArray(repeated)].slice(0, count);
  }

  function buildOralCheckQuestions(unit, grade, { type = "mixed", count = 5, excludeKeys = null } = {}) {
    if (!unit) return [];
    const targetCount = Math.max(1, Number(count) || 5);
    const vocabPool = Array.isArray(unit.vocab) ? unit.vocab : [];
    const grammarPool = Array.isArray(unit.grammar) ? unit.grammar : [];
    const sentencePool = Array.isArray(unit.sentences) ? unit.sentences : [];

    let vQuota = 0;
    let gQuota = 0;
    let sQuota = 0;

    if (type === "vocab") {
      vQuota = Math.min(targetCount, vocabPool.length);
    } else if (type === "grammar") {
      const wantS = Math.min(sentencePool.length, Math.max(1, Math.round(targetCount * 0.4)));
      const wantG = Math.min(grammarPool.length, targetCount - wantS);
      gQuota = wantG;
      sQuota = Math.min(sentencePool.length, targetCount - gQuota);
      if (gQuota + sQuota < targetCount && grammarPool.length > gQuota) {
        gQuota = Math.min(grammarPool.length, targetCount - sQuota);
      }
    } else {
      const wantV = Math.min(vocabPool.length, Math.max(1, Math.round(targetCount * 0.4)));
      const wantS = Math.min(sentencePool.length, Math.max(1, Math.round(targetCount * 0.2)));
      const wantG = Math.min(grammarPool.length, Math.max(0, targetCount - wantV - wantS));
      vQuota = wantV;
      gQuota = wantG;
      sQuota = wantS;
      let rem = targetCount - (vQuota + gQuota + sQuota);
      if (rem > 0 && grammarPool.length > gQuota) {
        const add = Math.min(rem, grammarPool.length - gQuota);
        gQuota += add;
        rem -= add;
      }
      if (rem > 0 && vocabPool.length > vQuota) {
        const add = Math.min(rem, vocabPool.length - vQuota);
        vQuota += add;
        rem -= add;
      }
      if (rem > 0 && sentencePool.length > sQuota) {
        sQuota += Math.min(rem, sentencePool.length - sQuota);
      }
    }

    const pickedVocab = pickOralWithoutRepeat(
      vocabPool,
      vQuota,
      (v) => `v:${String(v.id || v.word || "").trim().toLowerCase()}`,
      excludeKeys
    );
    const pickedGrammar = pickOralWithoutRepeat(
      grammarPool,
      gQuota,
      (g) => `g:${String(g.id || g.question || "").trim().toLowerCase()}`,
      excludeKeys
    );
    const pickedSentences = pickOralWithoutRepeat(
      sentencePool,
      sQuota,
      (s) => `s:${String(s.id || s.sentence || "").trim().toLowerCase()}`,
      excludeKeys
    );

    const questions = [];

    // Trộn 2 chiều cho Từ vựng: Anh -> Việt (có loa) và Việt -> Anh (ẩn loa tới khi hiện/chọn đáp án)
    const directions = pickedVocab.map((_, idx) => (idx % 2 === 0 ? "en2vi" : "vi2en"));
    const shuffledDirs = shuffleArray(directions);

    pickedVocab.forEach((v, idx) => {
      const direction = shuffledDirs[idx] || "en2vi";
      const opts =
        direction === "en2vi"
          ? buildMixedVocabDistractors(unit, grade, v)
          : buildOralVocabWordDistractors(unit, grade, v);
      questions.push({
        uid: `oc-v-${idx}-${Date.now()}`,
        key: `v:${String(v.id || v.word || "").trim().toLowerCase()}`,
        kind: "vocab",
        direction,
        word: String(v.word || "").trim(),
        phonetic: String(v.phonetic || "").trim(),
        meaning: String(v.meaning || "").trim(),
        example: String(v.example || "").trim(),
        audio: String(v.audio || "").trim(),
        options: opts,
        correctIdx: opts.findIndex((o) => o.isCorrect)
      });
    });

    pickedGrammar.forEach((gq, idx) => {
      const built = buildShuffledGrammarQuestion(gq);
      const correctText = built.shuffledOptions[built.correctIdx]?.text || "";
      questions.push({
        uid: `oc-g-${idx}-${Date.now()}`,
        key: `g:${String(gq.id || gq.question || "").trim().toLowerCase()}`,
        kind: "grammar",
        question: built.question,
        options: built.shuffledOptions,
        correctIdx: built.correctIdx,
        correctText,
        fullSentence: fillQuestionBlanks(built.question, correctText),
        explanation: String(built.explanation || "").trim()
      });
    });

    pickedSentences.forEach((s, idx) => {
      const tokens = splitIntoMeaningfulChunks(s.sentence);
      const chunks = shuffleBankTokens(tokens);
      questions.push({
        uid: `oc-s-${idx}-${Date.now()}`,
        key: `s:${String(s.id || s.sentence || "").trim().toLowerCase()}`,
        kind: "sentence",
        meaning: String(s.meaning || "").trim(),
        chunks,
        sentence: String(s.sentence || "").trim(),
        note: String(s.note || "").trim()
      });
    });

    return shuffleArray(questions);
  }

  function stopOralCheckTimer() {
    if (state.oralCheck && state.oralCheck.timerId) {
      clearInterval(state.oralCheck.timerId);
      state.oralCheck.timerId = null;
    }
  }

  function startOralCheckTimer() {
    stopOralCheckTimer();
    const oc = state.oralCheck;
    if (!oc || oc.finished || oc.config.timerSec <= 0 || oc.revealed || oc.answered) return;

    oc.timerId = setInterval(() => {
      if (!state.oralCheck || state.oralCheck !== oc || oc.finished || oc.revealed || oc.answered) {
        stopOralCheckTimer();
        return;
      }
      oc.timeLeft = Math.max(0, oc.timeLeft - 1);
      const badge = document.getElementById("oral-timer-badge");
      if (badge) {
        badge.textContent = oc.timeLeft > 0 ? `⏱️ ${oc.timeLeft}s` : "⏰ Hết giờ!";
        badge.className = `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 font-black text-sm sm:text-base tabular-nums ${
          oc.timeLeft <= 5
            ? "bg-rose-100 text-rose-700 border-rose-300 animate-urgent"
            : "bg-sky-50 text-sky-800 border-sky-200"
        }`;
      }
      if (oc.timeLeft <= 0) {
        stopOralCheckTimer();
        oc.timedOut = true;
        sound.playWrong();
      }
    }, 1000);
  }

  function renderOralConfigUI() {
    const cfg = state.oralConfig;
    if (dom.tcOralGradeSelector) {
      dom.tcOralGradeSelector.querySelectorAll(".oral-grade-btn").forEach((btn) => {
        const active = btn.dataset.oralGrade === String(cfg.grade);
        btn.className = `oral-grade-btn btn-game py-2 rounded-xl border-2 font-black text-sm transition ${
          active
            ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
            : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
        }`;
      });
    }

    if (dom.tcOralUnit) {
      const entries = getDisplayUnitEntriesForGrade(cfg.grade);
      cfg.unitId = mapLegacyReviewIdToComprehensive(cfg.grade, cfg.unitId);
      if (!entries.some((e) => e.id === cfg.unitId)) {
        const firstReady = entries.find((e) => e.ready);
        cfg.unitId = (firstReady || entries[0])?.id || "";
      }

      dom.tcOralUnit.innerHTML = entries
        .map(
          (entry) =>
            `<option value="${escapeHtml(entry.id)}" ${entry.id === cfg.unitId ? "selected" : ""}>${escapeHtml(
              entry.title
            )}</option>`
        )
        .join("");
    }

    if (dom.tcOralTypeSelector) {
      dom.tcOralTypeSelector.querySelectorAll(".oral-type-btn").forEach((btn) => {
        const active = btn.dataset.oralType === cfg.type;
        btn.className = `oral-type-btn btn-game py-2.5 px-3 rounded-xl border-2 font-black text-xs sm:text-sm transition ${
          active
            ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
            : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
        }`;
      });
    }

    if (dom.tcOralCountSelector) {
      dom.tcOralCountSelector.querySelectorAll(".oral-count-btn").forEach((btn) => {
        const active = Number(btn.dataset.oralCount) === Number(cfg.count);
        btn.className = `oral-count-btn btn-game py-2.5 px-3 rounded-xl border-2 font-black text-xs sm:text-sm transition ${
          active
            ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
            : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
        }`;
      });
    }

    if (dom.tcOralTimerSelector) {
      dom.tcOralTimerSelector.querySelectorAll(".oral-timer-btn").forEach((btn) => {
        const active = Number(btn.dataset.oralTimer) === Number(cfg.timerSec);
        btn.className = `oral-timer-btn btn-game py-2.5 px-2 rounded-xl border-2 font-black text-xs sm:text-sm transition ${
          active
            ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
            : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
        }`;
      });
    }
  }

  function startOralCheckSession(configOverride = null, { excludeKeys = null } = {}) {
    const cfg = configOverride ? { ...configOverride } : { ...state.oralConfig };
    const unit = resolveUnitById(cfg.grade, cfg.unitId);
    if (!unit) {
      showGlobalToast("Không tìm thấy bài học đã chọn.");
      return;
    }

    const questions = buildOralCheckQuestions(unit, cfg.grade, {
      type: cfg.type,
      count: cfg.count,
      excludeKeys
    });
    if (!questions.length) {
      sound.playWrong();
      showGlobalToast("Bài học này chưa có câu hỏi phù hợp cho loại đã chọn!");
      return;
    }

    abortCurrentGame();
    stopOralCheckTimer();
    speech.stop();
    speech.unlock();
    closeTeacherPanel();

    state.oralCheck = {
      config: cfg,
      unit,
      questions,
      currentIndex: 0,
      correctCount: 0,
      wrongCount: 0,
      wrongItems: [],
      revealed: false,
      answered: false,
      chosenIdx: null,
      timeLeft: cfg.timerSec,
      timedOut: false,
      timerId: null,
      finished: false
    };

    sound.playClick();
    switchScreen("oral-check");
    renderOralCheck();
    startOralCheckTimer();
  }

  function advanceOralCheckNext() {
    const oc = state.oralCheck;
    if (!oc) return;
    stopOralCheckTimer();
    speech.stop();
    oc.currentIndex += 1;
    oc.revealed = false;
    oc.answered = false;
    oc.chosenIdx = null;
    oc.timedOut = false;
    oc.timeLeft = oc.config.timerSec;

    if (oc.currentIndex >= oc.questions.length) {
      oc.finished = true;
      sound.playCorrect(3);
      renderOralCheck();
      return;
    }

    renderOralCheck();
    startOralCheckTimer();
  }

  function gradeOralCheckCurrent(isCorrect, chosenIdx = null) {
    const oc = state.oralCheck;
    if (!oc || oc.finished || oc.answered) return;
    const q = oc.questions[oc.currentIndex];
    if (!q) return;

    stopOralCheckTimer();
    oc.answered = true;
    oc.revealed = true;
    oc.chosenIdx = chosenIdx;

    if (isCorrect) {
      oc.correctCount += 1;
      sound.playCorrect(1);
    } else {
      oc.wrongCount += 1;
      sound.playWrong();
      let promptLabel = "";
      let answerLabel = "";
      let noteText = "";

      if (q.kind === "vocab") {
        promptLabel = q.direction === "en2vi" ? q.word : q.meaning;
        answerLabel = `${q.word}${q.phonetic ? ` (${q.phonetic})` : ""} = ${q.meaning}`;
        noteText = q.example ? `Ví dụ: "${q.example}"` : "";
      } else if (q.kind === "grammar") {
        promptLabel = q.question;
        answerLabel = q.correctText;
        noteText = q.explanation || q.fullSentence;
      } else {
        promptLabel = q.meaning;
        answerLabel = q.sentence;
        noteText = q.note || "";
      }

      oc.wrongItems.push({
        prompt: promptLabel,
        correctAnswer: answerLabel,
        explanation: noteText
      });
    }
    renderOralCheck();
  }

  function renderOralCheck() {
    const oc = state.oralCheck;
    if (!oc || !dom.screenOralCheck) return;

    const total = oc.questions.length;
    if (oc.finished) {
      const score10 = formatOralScore10(oc.correctCount, total);
      const numScore = Number(score10);
      const badgeText =
        numScore >= 9
          ? "Xuất sắc!"
          : numScore >= 7
          ? "Khá tốt!"
          : numScore >= 5
          ? "Đạt yêu cầu"
          : "Cần ôn thêm!";

      dom.screenOralCheck.innerHTML = `
        <div class="card-base bg-white rounded-3xl p-5 sm:p-8 shadow-game border-2 border-indigo-100 space-y-6 animate-pop">
          <div class="text-center space-y-3">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs sm:text-sm font-black">
              <span>🎓 Hoàn thành Kiểm tra bài cũ • Khối ${escapeHtml(oc.config.grade)} • ${escapeHtml(oc.unit.title)}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2">
              <div class="p-5 rounded-3xl bg-slate-50 border-2 border-slate-200">
                <div class="text-xs sm:text-sm font-extrabold text-slate-500 uppercase tracking-wider">Số câu đúng</div>
                <div class="text-4xl sm:text-5xl font-black text-slate-900 mt-1 tabular-nums">${oc.correctCount} / ${total} <span class="text-xl font-extrabold text-slate-500">câu</span></div>
              </div>
              <div class="p-5 rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-300">
                <div class="text-xs sm:text-sm font-extrabold text-emerald-700 uppercase tracking-wider">Điểm thang 10 (${badgeText})</div>
                <div class="text-4xl sm:text-5xl font-black text-emerald-700 mt-1 tabular-nums">${score10} <span class="text-xl font-extrabold">điểm</span></div>
              </div>
            </div>
          </div>

          <div class="space-y-2.5">
            <h3 class="font-black text-base sm:text-lg text-slate-900 flex items-center gap-2">
              <i data-lucide="book-open-check" class="w-5 h-5 text-indigo-600"></i>
              <span>Tóm tắt câu cần lưu ý (${oc.wrongItems.length} câu)</span>
            </h3>
            ${
              oc.wrongItems.length === 0
                ? `<div class="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-800 font-black text-center">
                    🎉 Trả lời đúng tuyệt đối 100%! Không có câu sai nào.
                  </div>`
                : `<div class="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    ${oc.wrongItems
                      .map(
                        (w, i) => `
                        <div class="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-1">
                          <div class="font-black text-sm sm:text-base text-slate-900"><span class="text-rose-600">#${i + 1}</span> ${escapeHtml(w.prompt)}</div>
                          <div class="text-xs sm:text-sm font-extrabold text-emerald-800">Đáp án chuẩn: ${escapeHtml(w.correctAnswer)}</div>
                          ${w.explanation ? `<div class="text-xs font-bold text-slate-600">${escapeHtml(w.explanation)}</div>` : ""}
                        </div>
                      `
                      )
                      .join("")}
                  </div>`
            }
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button id="btn-oral-next-student" type="button"
              class="btn-game flex-1 min-h-[54px] px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border-2 border-indigo-700 border-b-4 font-black text-base shadow-md">
              🔄 Gọi bạn tiếp theo (Đề mới)
            </button>
            <button id="btn-oral-change-lesson" type="button"
              class="btn-game min-h-[54px] px-5 py-3.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-300 border-b-4 font-black text-base">
              ⚙️ Đổi bài
            </button>
            <button id="btn-oral-back-lobby" type="button"
              class="btn-game min-h-[54px] px-4 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-sm sm:text-base">
              Về Sảnh chờ
            </button>
          </div>
        </div>
      `;
      renderIcons(dom.screenOralCheck);

      document.getElementById("btn-oral-next-student")?.addEventListener("click", () => {
        const prevKeys = new Set(oc.questions.map((item) => item.key));
        startOralCheckSession(oc.config, { excludeKeys: prevKeys });
      });
      document.getElementById("btn-oral-change-lesson")?.addEventListener("click", () => {
        stopOralCheckTimer();
        speech.stop();
        switchScreen("lobby");
        state.teacherTab = "oral";
        openTeacherPanel();
      });
      document.getElementById("btn-oral-back-lobby")?.addEventListener("click", () => {
        stopOralCheckTimer();
        speech.stop();
        sound.playClick();
        switchScreen("lobby");
      });
      return;
    }

    const q = oc.questions[oc.currentIndex];
    if (!q) return;

    if (q.kind === "grammar" || q.kind === "sentence") {
      speech.stop();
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

    const kindBadge =
      q.kind === "vocab"
        ? q.direction === "en2vi"
          ? "📚 Từ vựng (Anh → Việt)"
          : "📚 Từ vựng (Việt → Anh)"
        : q.kind === "grammar"
        ? "🧠 Ngữ pháp"
        : "🧩 Sắp xếp câu (Trả lời miệng)";

    let promptHtml = "";
    let optionsHtml = "";

    if (q.kind === "vocab") {
      if (q.direction === "en2vi") {
        promptHtml = `
          <div class="p-5 sm:p-8 rounded-3xl bg-gradient-to-br from-sky-50 to-indigo-50 border-2 border-sky-200 text-center space-y-3">
            <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-sky-700">Đọc &amp; nêu nghĩa tiếng Việt</div>
            <div class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight break-words">${escapeHtml(q.word)}</div>
            ${q.phonetic ? `<div class="text-base sm:text-xl font-bold text-slate-500">${escapeHtml(q.phonetic)}</div>` : ""}
            <div class="pt-1">
              <button type="button" id="btn-oral-speak"
                class="btn-game inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-4 font-black text-sm sm:text-base shadow-sm">
                <i data-lucide="volume-2" class="w-5 h-5"></i>
                <span>🔊 Nghe phát âm</span>
              </button>
            </div>
          </div>
        `;
      } else {
        promptHtml = `
          <div class="p-5 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 text-center space-y-2">
            <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-700">Chọn từ tiếng Anh tương ứng</div>
            <div class="text-2xl sm:text-4xl font-black text-slate-900 leading-snug break-words">"${escapeHtml(q.meaning)}"</div>
          </div>
        `;
      }
    } else if (q.kind === "grammar") {
      const highlighted = escapeHtml(q.question).replace(
        /_{2,}/g,
        `<span class="inline-block px-3 py-0.5 mx-1 rounded-xl bg-indigo-100 text-indigo-700 border-b-2 border-indigo-400 font-black">______</span>`
      );
      promptHtml = `
        <div class="p-5 sm:p-8 rounded-3xl bg-slate-50 border-2 border-slate-200 text-left">
          <div class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug text-balance">${highlighted}</div>
        </div>
      `;
    } else {
      promptHtml = `
        <div class="space-y-4">
          <div class="p-5 sm:p-7 rounded-3xl bg-indigo-50/80 border-2 border-indigo-200">
            <div class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-600 mb-1">Sắp xếp thành câu tiếng Anh hoàn chỉnh</div>
            <div class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">"${escapeHtml(q.meaning)}"</div>
          </div>
          <div class="p-4 sm:p-5 rounded-2xl bg-slate-50 border-2 border-slate-200">
            <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">Các cụm từ gợi ý</div>
            <div class="flex flex-wrap gap-2.5">
              ${q.chunks
                .map(
                  (ch) => `
                  <span class="px-4 py-2.5 rounded-xl bg-white border-2 border-amber-300 font-black text-lg sm:text-xl text-slate-900 shadow-sm">${escapeHtml(ch)}</span>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    if (q.kind === "vocab" || q.kind === "grammar") {
      optionsHtml = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          ${q.options
            .map((opt, idx) => {
              const showResult = oc.revealed || oc.answered;
              const isCorrectOpt = idx === q.correctIdx;
              const isChosenWrong = oc.answered && oc.chosenIdx === idx && !isCorrectOpt;
              let cls = btnThemes[idx];
              let badgeCls = badgeThemes[idx];
              if (showResult) {
                if (isCorrectOpt) {
                  cls = "bg-emerald-500 text-white border-emerald-600 ring-4 ring-emerald-200";
                  badgeCls = "bg-emerald-700 text-white";
                } else if (isChosenWrong) {
                  cls = "bg-rose-500 text-white border-rose-600 ring-4 ring-rose-200";
                  badgeCls = "bg-rose-700 text-white";
                } else {
                  cls = "bg-slate-100 text-slate-400 border-slate-200 opacity-50";
                  badgeCls = "bg-slate-300 text-slate-600";
                }
              }
              return `
                <button type="button" data-oral-opt="${idx}" ${oc.revealed || oc.answered ? "disabled" : ""}
                  class="oral-opt-btn btn-game w-full min-h-[60px] p-4 sm:p-5 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3.5 transition ${cls}">
                  <span class="w-11 h-11 rounded-xl ${badgeCls} font-black text-lg flex items-center justify-center shrink-0 shadow-sm">${letters[idx]}</span>
                  <span class="font-extrabold text-lg sm:text-2xl leading-snug flex-1 min-w-0 break-words">${escapeHtml(opt.text)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    let revealBoxHtml = "";
    if (oc.revealed || oc.answered) {
      if (q.kind === "vocab") {
        revealBoxHtml = `
          <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-2 animate-pop">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-black text-lg sm:text-xl text-emerald-900">
                Đáp án: ${escapeHtml(q.word)} ${q.phonetic ? `<span class="text-emerald-700 font-bold">${escapeHtml(q.phonetic)}</span>` : ""} = ${escapeHtml(q.meaning)}
              </div>
              <button type="button" id="btn-oral-speak-reveal"
                class="btn-game inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white border-2 border-sky-700 border-b-4 font-black text-xs sm:text-sm">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <span>🔊 Nghe phát âm</span>
              </button>
            </div>
            ${q.example ? `<div class="text-sm sm:text-base font-bold text-slate-700">Ví dụ: "${escapeHtml(q.example)}"</div>` : ""}
          </div>
        `;
      } else if (q.kind === "grammar") {
        revealBoxHtml = `
          <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-1.5 animate-pop">
            <div class="font-black text-lg sm:text-xl text-emerald-900">Đáp án chuẩn: ${escapeHtml(q.correctText)}</div>
            <div class="text-sm sm:text-base font-bold text-slate-800">Câu hoàn chỉnh: "${escapeHtml(q.fullSentence)}"</div>
            ${q.explanation ? `<div class="text-sm font-bold text-emerald-800">${escapeHtml(q.explanation)}</div>` : ""}
          </div>
        `;
      } else {
        revealBoxHtml = `
          <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-1.5 animate-pop">
            <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Câu tiếng Anh hoàn chỉnh</div>
            <div class="font-black text-xl sm:text-2xl text-emerald-950">${escapeHtml(q.sentence)}</div>
            ${q.note ? `<div class="text-sm font-bold text-slate-700">${escapeHtml(q.note)}</div>` : ""}
          </div>
        `;
      }
    }

    let teacherBarHtml = "";
    if (!oc.revealed && !oc.answered) {
      teacherBarHtml = `
        <div class="flex flex-wrap items-center justify-center sm:justify-end gap-3 pt-2">
          <button id="btn-oral-reveal" type="button"
            class="btn-game w-full sm:w-auto min-h-[54px] px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-indigo-700 border-b-4 font-black text-base sm:text-lg shadow-md">
            👁️ Hiện đáp án
          </button>
        </div>
      `;
    } else if (oc.revealed && !oc.answered) {
      teacherBarHtml = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button id="btn-oral-mark-correct" type="button"
            class="btn-game min-h-[54px] px-5 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-emerald-600 border-b-4 font-black text-base sm:text-lg shadow-md">
            ✅ Trả lời Đúng
          </button>
          <button id="btn-oral-mark-wrong" type="button"
            class="btn-game min-h-[54px] px-5 py-3.5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white border-2 border-rose-600 border-b-4 font-black text-base sm:text-lg shadow-md">
            ❌ Trả lời Sai
          </button>
        </div>
      `;
    } else {
      teacherBarHtml = `
        <div class="flex justify-end pt-2">
          <button id="btn-oral-next" type="button"
            class="btn-game w-full sm:w-auto min-h-[54px] px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-indigo-700 border-b-4 font-black text-base sm:text-lg shadow-md">
            ${oc.currentIndex + 1 >= total ? "Xem tổng kết →" : "Câu tiếp theo →"}
          </button>
        </div>
      `;
    }

    dom.screenOralCheck.innerHTML = `
      <div class="card-base bg-white rounded-3xl p-4 sm:p-6 shadow-game border-2 border-slate-100 space-y-4 sm:space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-2.5 min-w-0">
            <button id="btn-oral-exit" type="button"
              class="btn-game shrink-0 px-3.5 py-2 min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 font-extrabold text-xs sm:text-sm">
              ⚙️ Đổi bài / Thoát
            </button>
            <div class="min-w-0">
              <div class="font-black text-sm sm:text-base text-slate-900 truncate">🎓 Kiểm tra bài cũ • Khối ${escapeHtml(oc.config.grade)}</div>
              <div class="text-xs font-bold text-slate-500 truncate">${escapeHtml(oc.unit.title)}</div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 font-black text-xs sm:text-sm tabular-nums">
              Câu ${oc.currentIndex + 1} / ${total}
            </span>
            <span class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-black text-xs sm:text-sm tabular-nums">
              ✅ ${oc.correctCount}
            </span>
            <span class="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 font-black text-xs sm:text-sm tabular-nums">
              ❌ ${oc.wrongCount}
            </span>
            ${
              oc.config.timerSec > 0
                ? `<span id="oral-timer-badge" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 font-black text-sm sm:text-base tabular-nums ${
                    oc.timedOut || oc.timeLeft <= 5
                      ? "bg-rose-100 text-rose-700 border-rose-300"
                      : "bg-sky-50 text-sky-800 border-sky-200"
                  }">
                    ${oc.timedOut ? "⏰ Hết giờ!" : `⏱️ ${oc.timeLeft}s`}
                  </span>`
                : ""
            }
          </div>
        </div>

        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs sm:text-sm font-black">
            ${kindBadge}
          </span>
        </div>

        ${promptHtml}
        ${optionsHtml}
        ${revealBoxHtml}
        ${teacherBarHtml}
      </div>
    `;
    renderIcons(dom.screenOralCheck);

    document.getElementById("btn-oral-exit")?.addEventListener("click", () => {
      stopOralCheckTimer();
      speech.stop();
      sound.playClick();
      switchScreen("lobby");
      state.teacherTab = "oral";
      openTeacherPanel();
    });

    const playOralVocabAudio = () => {
      if (q.kind !== "vocab" || !q.word) return;
      speech.speak(q.word, { audioUrl: q.audio || "", userInitiated: true, immediate: true });
    };
    document.getElementById("btn-oral-speak")?.addEventListener("click", () => {
      sound.playClick();
      playOralVocabAudio();
    });
    document.getElementById("btn-oral-speak-reveal")?.addEventListener("click", () => {
      sound.playClick();
      playOralVocabAudio();
    });

    dom.screenOralCheck.querySelectorAll(".oral-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (oc.revealed || oc.answered) return;
        const idx = Number(btn.dataset.oralOpt);
        gradeOralCheckCurrent(idx === q.correctIdx, idx);
      });
    });

    document.getElementById("btn-oral-reveal")?.addEventListener("click", () => {
      stopOralCheckTimer();
      sound.playClick();
      oc.revealed = true;
      renderOralCheck();
    });

    document.getElementById("btn-oral-mark-correct")?.addEventListener("click", () => {
      gradeOralCheckCurrent(true, q.correctIdx ?? null);
      advanceOralCheckNext();
    });

    document.getElementById("btn-oral-mark-wrong")?.addEventListener("click", () => {
      gradeOralCheckCurrent(false, null);
      advanceOralCheckNext();
    });

    document.getElementById("btn-oral-next")?.addEventListener("click", () => {
      sound.playClick();
      advanceOralCheckNext();
    });
  }

  function getVietnamTodayStartIso() {
    const todayKey = getVietnamDateKey();
    return `${todayKey}T00:00:00+07:00`;
  }

  function renderOralUnpracticedBox() {
    if (!dom.tcOralUnpracticedBox) return;
    const pool = Array.isArray(state.oralUnpracticedPool) ? state.oralUnpracticedPool : [];
    dom.tcOralUnpracticedBox.classList.toggle("hidden", pool.length === 0);
    if (dom.tcOralUnpracticedTitle) {
      dom.tcOralUnpracticedTitle.textContent = `🎯 Nhóm Chưa luyện (${pool.length} em) — bấm Quay gọi tên để kiểm tra bài cũ`;
    }
  }

  async function loadTeacherClassControl() {
    if (!dom.tcRosterClass || !dom.tcRosterSummary) return;
    const classes = getRosterClassList(state.rosterStudents);
    if (!classes.includes(state.tcRosterClass)) {
      state.tcRosterClass = classes[0] || "";
    }
    dom.tcRosterClass.innerHTML = classes
      .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
      .join("");
    dom.tcRosterClass.value = state.tcRosterClass;

    const isToday = state.tcRosterPeriod === "today";
    if (dom.btnTcRosterToday) {
      dom.btnTcRosterToday.className = `flex-1 px-3 py-1.5 rounded-lg text-xs transition ${
        isToday ? "font-black bg-indigo-600 text-white shadow-xs" : "font-extrabold text-slate-600 hover:bg-slate-100"
      }`;
    }
    if (dom.btnTcRosterWeek) {
      dom.btnTcRosterWeek.className = `flex-1 px-3 py-1.5 rounded-lg text-xs transition ${
        !isToday ? "font-black bg-indigo-600 text-white shadow-xs" : "font-extrabold text-slate-600 hover:bg-slate-100"
      }`;
    }

    if (!state.rosterStudents || state.rosterStudents.length === 0) {
      dom.tcRosterSummary.textContent =
        "Chưa có dữ liệu DS_Hoc_Sinh (cần dán link Web App Apps Script vào ROSTER_SHEET_API_URL).";
      if (dom.tcRosterMissingList) dom.tcRosterMissingList.innerHTML = "";
      if (dom.tcRosterDoneList) dom.tcRosterDoneList.innerHTML = "";
      state.tcRosterLastReport = null;
      return;
    }

    dom.tcRosterSummary.textContent = "Đang đối chiếu với Supabase...";
    const sinceIso = isToday ? getVietnamTodayStartIso() : getVietnamWeekStartIso().iso;
    let allLbRows = [];
    const sb = window.VGASupabase;
    if (sb && typeof sb.fetchRawLeaderboard === "function") {
      const res = await sb.fetchRawLeaderboard({
        grade: "all",
        unit: "all",
        mode: "all",
        sinceIso
      });
      if (res && res.ok) allLbRows = res.entries;
    }

    if (dom.tcRosterOverviewGrid) {
      dom.tcRosterOverviewGrid.innerHTML = classOptions
        .map((cls) => {
          const rCls = computeClassControlReport(state.rosterStudents, allLbRows, cls);
          const isCur = cls === state.tcRosterClass;
          const pctCls =
            rCls.percent >= 80
              ? "text-emerald-700"
              : rCls.percent >= 40
              ? "text-amber-700"
              : "text-rose-700";
          return `
            <button type="button" data-tc-overview-cls="${escapeHtml(cls)}"
              class="text-left px-2.5 py-2 rounded-xl border-2 transition ${
                isCur
                  ? "bg-indigo-50 border-indigo-400 shadow-xs"
                  : "bg-white hover:bg-slate-50 border-slate-200"
              }">
              <div class="text-[11px] font-black text-slate-800 truncate">${escapeHtml(cls)}</div>
              <div class="text-[11px] font-black ${pctCls}">${rCls.doneCount}/${rCls.total} (${rCls.percent}%)</div>
            </button>`;
        })
        .join("");
      dom.tcRosterOverviewGrid.querySelectorAll("[data-tc-overview-cls]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.tcRosterClass = btn.getAttribute("data-tc-overview-cls") || state.tcRosterClass;
          loadTeacherClassControl();
        });
      });
    }

    const report = computeClassControlReport(state.rosterStudents, allLbRows, state.tcRosterClass);
    state.tcRosterLastReport = report;

    dom.tcRosterSummary.textContent = `Đã luyện: ${report.doneCount}/${report.total} em (${report.percent}%) • Chưa luyện: ${report.missingCount} em`;
    if (dom.tcRosterMissingTitle) {
      dom.tcRosterMissingTitle.textContent = `❌ Chưa luyện (${report.missingCount} em)`;
    }
    if (dom.tcRosterDoneTitle) {
      dom.tcRosterDoneTitle.textContent = `✅ Đã luyện (${report.doneCount} em)`;
    }
    if (dom.tcRosterMissingList) {
      dom.tcRosterMissingList.innerHTML =
        report.missingStudents.length === 0
          ? `<div class="col-span-full px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold">🎉 100% học sinh lớp này đã hoàn thành luyện tập!</div>`
          : report.missingStudents
              .map(
                (s) => `
              <div class="px-3 py-2 rounded-xl bg-rose-50/70 border border-rose-200 flex items-center justify-between gap-2 text-xs">
                <span class="font-black text-rose-950 truncate">${escapeHtml(s.name)}${
                  s.note ? ` <span class="font-bold text-rose-700">(${escapeHtml(s.note)})</span>` : ""
                }</span>
                <span class="text-[10px] font-black text-rose-600 shrink-0">${escapeHtml(s.id)}</span>
              </div>`
              )
              .join("");
    }
    if (dom.tcRosterDoneList) {
      dom.tcRosterDoneList.innerHTML =
        report.doneStudents.length === 0
          ? `<div class="col-span-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs font-bold">Chưa có học sinh nào hoàn thành trong khung thời gian này.</div>`
          : report.doneStudents
              .map(
                (s) => `
              <div class="px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <span class="font-black text-emerald-950 truncate block">${escapeHtml(s.name)}</span>
                  ${
                    s.weakSkill
                      ? `<span class="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-black">⚠️ Yếu ${escapeHtml(s.weakSkill)}</span>`
                      : ""
                  }
                </div>
                <span class="text-[10px] font-black text-emerald-700 shrink-0">${escapeHtml(s.id)}</span>
              </div>`
              )
              .join("");
    }
  }

  function switchTeacherTab(tab = "oral") {
    state.teacherTab = tab === "lb" || tab === "roster" ? tab : "oral";
    const isOral = state.teacherTab === "oral";
    const isRoster = state.teacherTab === "roster";
    const isLb = state.teacherTab === "lb";

    const tabCls = (active) =>
      `btn-game shrink-0 inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm border-2 transition whitespace-nowrap ${
        active
          ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
          : "bg-white hover:bg-indigo-50 text-slate-700 border-slate-200"
      }`;

    if (dom.btnTcTabOral) dom.btnTcTabOral.className = tabCls(isOral);
    if (dom.btnTcTabRoster) dom.btnTcTabRoster.className = tabCls(isRoster);
    if (dom.btnTcTabLb) dom.btnTcTabLb.className = tabCls(isLb);

    if (dom.tcPanelOral) dom.tcPanelOral.classList.toggle("hidden", !isOral);
    if (dom.tcPanelRoster) dom.tcPanelRoster.classList.toggle("hidden", !isRoster);
    if (dom.tcPanelLb) dom.tcPanelLb.classList.toggle("hidden", !isLb);

    if (isLb) {
      if (dom.tcLbFilterGrade) dom.tcLbFilterGrade.value = state.tcLbGrade;
      populateTcLbUnitDropdown();
      if (dom.tcLbFilterMode) dom.tcLbFilterMode.value = state.tcLbMode;
      if (dom.tcLbSearch) dom.tcLbSearch.value = state.tcLbSearch;
      loadTeacherLeaderboard();
    } else if (isRoster) {
      loadTeacherClassControl();
    } else {
      renderOralConfigUI();
      renderOralUnpracticedBox();
    }
  }

  function openTeacherPanel() {
    if (!state.oralCheck) {
      state.oralConfig.grade = state.selectedGrade || "8";
      state.oralConfig.unitId = state.selectedUnitId || "";
    }
    dom.modalTeacherPanel.classList.remove("hidden");
    switchTeacherTab(state.teacherTab || "oral");
    renderIcons(dom.modalTeacherPanel);
  }

  function closeTeacherPanel() {
    dom.modalTeacherPanel.classList.add("hidden");
  }

  function applyUrlParams() {
    try {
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
          state.urlExplicitUnit = true;
          const mappedQUnit = mapLegacyReviewIdToComprehensive(state.selectedGrade, qUnit);
          const compMatch = getComprehensiveReviewListForGrade(state.selectedGrade).find(
            (c) => c.id === mappedQUnit || c.id.toLowerCase() === String(mappedQUnit).toLowerCase()
          );
          const found = units.find((u) => u.id === mappedQUnit);
          if (compMatch) {
            state.selectedUnitId = compMatch.id;
          } else if (found) {
            state.selectedUnitId = found.id;
          } else {
            state.selectedUnitId = units.find((u) => u.vocab.length > 0 || u.grammar.length > 0)?.id || units[0]?.id || "";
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
          const fallbackMode = ["speed-match", "audio-spelling", "grammar-ninja", "sentence-builder"].find((m) =>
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
          if (!state.game?.pendingContinue) setGamePaused(false);
          return;
        }
      }
      if (state.screen === "oral-check") {
        stopOralCheckTimer();
        speech.stop();
      }
      abortCurrentGame();
      sound.playClick();
      switchScreen("lobby");
    });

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

    // Pre-game Flashcards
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

    dom.inputPlayerName.value = state.playerName;
    dom.inputPlayerName.addEventListener("input", () => {
      if (dom.inputPlayerName.value.trim()) {
        dom.nameError.classList.add("hidden");
        dom.inputPlayerName.classList.remove("border-rose-400");
      }
    });
    dom.inputPlayerName.addEventListener("input", () => {
      if (dom.inputPlayerName.value.trim()) {
        dom.inputPlayerName.classList.remove("ring-4", "ring-rose-100");
      }
    });
    const applySelectedRosterStudent = (stu) => {
      if (!stu) return;
      state.pendingRosterPick = stu;
      if (dom.rosterSearchResults) dom.rosterSearchResults.classList.add("hidden");
      if (dom.rosterSearchInput) dom.rosterSearchInput.value = `${stu.name} (${stu.className}) — ${stu.id}`;
      if (dom.rosterClassSelect && stu.className) {
        dom.rosterClassSelect.value = stu.className;
        renderRosterStudentSelectForClass(stu.className, stu.id);
      }
      if (dom.nameError) dom.nameError.classList.add("hidden");
    };

    if (dom.rosterSearchInput) {
      dom.rosterSearchInput.addEventListener("input", () => {
        const q = dom.rosterSearchInput.value || "";
        const matches = filterRosterByQuery(state.rosterStudents, q);
        if (!dom.rosterSearchResults) return;
        if (!q.trim() || matches.length === 0) {
          dom.rosterSearchResults.classList.add("hidden");
          dom.rosterSearchResults.innerHTML = "";
          return;
        }
        dom.rosterSearchResults.innerHTML = matches
          .map(
            (s) => `
            <button type="button" data-roster-pick-id="${escapeHtml(s.id)}"
              class="w-full text-left px-3 py-2 hover:bg-indigo-50 flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span class="font-black text-slate-900 truncate">${escapeHtml(s.name)}${
                s.note ? ` <span class="font-bold text-slate-500">(${escapeHtml(s.note)})</span>` : ""
              }</span>
              <span class="text-[11px] font-extrabold text-indigo-700 shrink-0">${escapeHtml(s.className)} • ${escapeHtml(s.id)}</span>
            </button>`
          )
          .join("");
        dom.rosterSearchResults.classList.remove("hidden");
      });
    }

    if (dom.rosterSearchResults) {
      dom.rosterSearchResults.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-roster-pick-id]");
        if (!btn) return;
        const pickedId = btn.getAttribute("data-roster-pick-id");
        const stu = (state.rosterStudents || []).find((s) => s.id === pickedId);
        if (stu) {
          sound.playClick();
          applySelectedRosterStudent(stu);
        }
      });
    }

    if (dom.rosterClassSelect) {
      dom.rosterClassSelect.addEventListener("change", () => {
        sound.playClick();
        const cls = dom.rosterClassSelect.value || "";
        state.pendingRosterPick = null;
        renderRosterStudentSelectForClass(cls, "");
      });
    }

    if (dom.rosterStudentSelect) {
      dom.rosterStudentSelect.addEventListener("change", () => {
        const pickedId = dom.rosterStudentSelect.value || "";
        const stu = (state.rosterStudents || []).find((s) => s.id === pickedId);
        if (stu) {
          sound.playClick();
          applySelectedRosterStudent(stu);
        }
      });
    }

    if (dom.btnToggleManualName) {
      dom.btnToggleManualName.addEventListener("click", () => {
        sound.playClick();
        state.rosterManualMode = !state.rosterManualMode;
        renderRosterPickerUI();
        if (state.rosterManualMode && dom.inputPlayerName) {
          setTimeout(() => dom.inputPlayerName.focus(), 30);
        }
      });
    }

    const commitNameInput = () => {
      const hasRoster = Array.isArray(state.rosterStudents) && state.rosterStudents.length > 0;
      const useManual = state.rosterManualMode || !hasRoster;

      if (!useManual) {
        const pickedId =
          (state.pendingRosterPick && state.pendingRosterPick.id) ||
          (dom.rosterStudentSelect ? dom.rosterStudentSelect.value : "");
        const stu = (state.rosterStudents || []).find((s) => s.id === pickedId);
        if (!stu) {
          dom.nameError.classList.remove("hidden");
          showGlobalToast("Con hãy tìm hoặc chọn Lớp → Tên của mình nhé!");
          sound.playWrong();
          return;
        }
        sound.playClick();
        dom.nameError.classList.add("hidden");
        state.studentId = stu.id;
        state.playerName = stu.name;
        state.playerClass = stu.className || "";
        state.isEditingName = false;
        state.pendingRosterPick = null;
        safeStorageSet(STORAGE_KEYS.STUDENT_ID, stu.id);
        safeStorageSet(STORAGE_KEYS.PLAYER_NAME, stu.name);
        safeStorageSet(STORAGE_KEYS.PLAYER_CLASS, state.playerClass);
        const targetGrade = stu.grade || getGradeFromClassName(stu.className);
        if (targetGrade && window.APP_DATA?.grades?.[targetGrade] && targetGrade !== state.selectedGrade) {
          selectGrade(targetGrade);
        }
        renderPlayerNameUI();
        syncStreakFromCloud();
        return;
      }

      const norm = normalizeStudentName(dom.inputPlayerName.value);
      if (!norm) {
        dom.nameError.classList.remove("hidden");
        dom.inputPlayerName.classList.add("animate-shake", "border-rose-500", "ring-4", "ring-rose-100");
        setTimeout(() => dom.inputPlayerName.classList.remove("animate-shake"), 450);
        sound.playWrong();
        dom.inputPlayerName.focus();
        return;
      }
      sound.playClick();
      dom.nameError.classList.add("hidden");
      dom.inputPlayerName.classList.remove("border-rose-500", "ring-4", "ring-rose-100");
      dom.inputPlayerName.value = norm;
      const parsed = parseNameAndClass(norm);
      state.studentId = "";
      state.playerName = norm;
      state.playerClass = parsed.className || "";
      state.isEditingName = false;
      safeStorageRemove(STORAGE_KEYS.STUDENT_ID);
      safeStorageSet(STORAGE_KEYS.PLAYER_NAME, norm);
      safeStorageSet(STORAGE_KEYS.PLAYER_CLASS, state.playerClass);
      if (parsed.grade && window.APP_DATA?.grades?.[parsed.grade] && parsed.grade !== state.selectedGrade) {
        selectGrade(parsed.grade);
      }
      renderPlayerNameUI();
      syncStreakFromCloud();
    };

    if (dom.btnSavePlayerName) {
      dom.btnSavePlayerName.addEventListener("click", commitNameInput);
    }
    if (dom.btnRandomAvatar) {
      dom.btnRandomAvatar.addEventListener("click", () => {
        sound.playClick();
        const pool = AVATAR_CHOICES.filter((a) => a !== state.playerAvatar);
        const picked = pool[Math.floor(Math.random() * pool.length)] || AVATAR_CHOICES[0];
        state.playerAvatar = picked;
        state.avatarCategory = "all";
        safeStorageSet(STORAGE_KEYS.PLAYER_AVATAR, picked);
        renderAvatarSelector({ scrollToActive: true });
        renderPlayerNameUI();
      });
    }
    if (dom.btnChangePlayerName) {
      dom.btnChangePlayerName.addEventListener("click", () => {
        sound.playClick();
        state.isEditingName = true;
        renderPlayerNameUI();
        renderAvatarSelector({ scrollToActive: true });
        if (dom.inputPlayerName) {
          dom.inputPlayerName.value = state.playerName;
          setTimeout(() => {
            dom.inputPlayerName.focus();
            dom.inputPlayerName.select();
          }, 30);
        }
      });
    }
    dom.inputPlayerName.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !isAnyModalOpen()) {
        e.preventDefault();
        commitNameInput();
      }
    });

    if (dom.btnOpenSmartReview) {
      dom.btnOpenSmartReview.addEventListener("click", openSmartReviewModal);
    }
    if (dom.btnCloseSmartReview) {
      dom.btnCloseSmartReview.addEventListener("click", closeSmartReviewModal);
    }
    if (dom.modalSmartReview) {
      dom.modalSmartReview.addEventListener("click", (e) => {
        if (e.target === dom.modalSmartReview) closeSmartReviewModal();
      });
    }
    if (dom.btnSrVocab) dom.btnSrVocab.addEventListener("click", () => startSmartReviewMode("audio-spelling"));
    if (dom.btnSrGrammar) dom.btnSrGrammar.addEventListener("click", () => startSmartReviewMode("grammar-ninja"));
    if (dom.btnSrSentence) dom.btnSrSentence.addEventListener("click", () => startSmartReviewMode("sentence-builder"));

    dom.selectUnit.addEventListener("change", () => {
      sound.playClick();
      state.selectedUnitId = dom.selectUnit.value;
      syncLobbyActionAvailability();
      renderModeCards();
      renderUnitMasteryBar();
      renderUnitPathBar();
    });

    const ensurePlayerNameBeforeSkill = () => {
      const rawInput = state.isEditingName
        ? dom.inputPlayerName.value
        : (state.playerName || dom.inputPlayerName.value);
      const name = normalizeStudentName(rawInput);
      if (!name) {
        state.isEditingName = true;
        renderPlayerNameUI();
        dom.nameError.classList.remove("hidden");
        if (dom.inputPlayerName) {
          dom.inputPlayerName.classList.add("animate-shake", "border-rose-500", "ring-4", "ring-rose-100");
          dom.inputPlayerName.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => dom.inputPlayerName.focus(), 180);
          setTimeout(() => dom.inputPlayerName.classList.remove("animate-shake"), 450);
        }
        showGlobalToast("Con hãy chọn hoặc nhập Họ tên & Lớp trước nhé!");
        sound.playWrong();
        return false;
      }
      dom.nameError.classList.add("hidden");
      if (dom.inputPlayerName) {
        dom.inputPlayerName.classList.remove("border-rose-500", "ring-4", "ring-rose-100");
        dom.inputPlayerName.value = name;
      }
      state.playerName = name;
      if (!state.playerClass) {
        state.playerClass = parseNameAndClass(name).className || "";
      }
      state.isEditingName = false;
      safeStorageSet(STORAGE_KEYS.PLAYER_NAME, name);
      renderPlayerNameUI();
      syncStreakFromCloud();
      return true;
    };

    const handleSkillCompletion = ({
      unitId,
      grade,
      mode,
      score,
      accuracy,
      total,
      elapsedSec,
      isSrsReview = false,
      wrongItems = [],
      correctItems = []
    }) => {
      // SRS v2 cho Tự luận Ngữ pháp (grammar-pro & mock-exam)
      if (Array.isArray(wrongItems) && wrongItems.length > 0) {
        wrongItems.forEach((it) => srs.recordWrong(grade, "grammar_pro", it));
      }
      if (Array.isArray(correctItems) && correctItems.length > 0) {
        correctItems.forEach((it) =>
          srs.recordCorrect(grade, "grammar_pro", it, { isSmartReview: Boolean(isSrsReview) })
        );
      }
      renderSmartReviewCard();

      if (accuracy >= 50) {
        if (mode === "listening") unitPath.markStageDone(unitId, "spelling");
        if (mode === "reading" || mode === "grammar-pro") unitPath.markStageDone(unitId, "grammar");
        if (!isSrsReview) markActivityDone(unitId, mode);
        recordGameCompletionProgress({ mode, grade });
      } else {
        showGlobalToast("Đạt từ 50% trở lên để tính Nhiệm vụ hôm nay & giữ chuỗi nhé! 💪");
      }
      if (mode === "mock-exam" && accuracy >= 80) {
        markMock8PlusBadge();
        renderPlayerNameUI();
      }
      if (accuracy >= 80) {
        triggerConfettiBurst();
      }

      if (isSrsReview) return;

      const stNow = loadStreakState();
      postPracticeLogToSheet({
        student_id: state.studentId,
        student_name: state.playerName,
        grade,
        class_name: state.playerClass,
        unit: unitId,
        mode,
        score,
        total: Number(total) || 0,
        streak: stNow.current_streak
      });

      const lbResult = leaderboard.addEntry({
        name: state.playerName,
        avatar: state.playerAvatar,
        grade,
        unitId,
        mode,
        score,
        accuracy,
        timeSec: elapsedSec
      });
      const localEntryId = lbResult?.entry?.id || `local-${Date.now()}`;

      const sb = window.VGASupabase;
      if (sb && typeof sb.submitLeaderboardEntry === "function") {
        const sbPayload = {
          student_name: state.playerName,
          class_name: state.playerClass || null,
          avatar: state.playerAvatar,
          grade: String(grade),
          unit: String(unitId),
          mode,
          score,
          accuracy,
          time_seconds: elapsedSec
        };
        sb.submitLeaderboardEntry(sbPayload)
          .then((submitRes) => {
            if (!submitRes || submitRes.ok === false) {
              enqueueOfflineSync("leaderboard", sbPayload);
              return;
            }
            if (typeof sb.pushRecordToGoogleSheets === "function") {
              const sheetRow = buildSheetRowPayload({
                id: submitRes?.id || localEntryId,
                createdAt: submitRes?.created_at || Date.now(),
                student_name: state.playerName,
                class_name: state.playerClass || "",
                avatar: state.playerAvatar,
                grade: String(grade),
                unit: String(unitId),
                mode,
                score,
                accuracy,
                time_seconds: elapsedSec
              });
              sb.pushRecordToGoogleSheets(sheetRow).catch(() => {});
            }
          })
          .catch(() => enqueueOfflineSync("leaderboard", sbPayload));
      }
    };

    const openListeningForUnit = (targetUnit) => {
      const lesson = getListeningLessonForUnit(targetUnit);
      if (!lesson || !window.VGAListening) {
        sound.playWrong();
        showGlobalToast("Unit này chưa có bài Luyện nghe hiểu!");
        return;
      }
      speech.stop();
      sound.playClick();
      switchScreen("listening");
      window.VGAListening.startLesson(lesson, {
        grade: state.selectedGrade,
        onExit: () => switchScreen("lobby"),
        onComplete: handleSkillCompletion,
        onNext: () => {
          const nextUnit = advanceToNextRegularUnit(targetUnit);
          openListeningForUnit(nextUnit);
        }
      });
    };

    const openReadingForUnit = (targetUnit) => {
      const lesson = getReadingLessonForUnit(targetUnit);
      if (!lesson || !window.VGAReading) {
        sound.playWrong();
        showGlobalToast("Unit này chưa có bài Luyện đọc hiểu!");
        return;
      }
      speech.stop();
      sound.playClick();
      switchScreen("reading");
      window.VGAReading.startLesson(lesson, {
        grade: state.selectedGrade,
        onExit: () => switchScreen("lobby"),
        onComplete: handleSkillCompletion,
        onNext: () => {
          const nextUnit = advanceToNextRegularUnit(targetUnit);
          openReadingForUnit(nextUnit);
        }
      });
    };

    const openGrammarProForUnit = (targetUnit) => {
      const lesson = getGrammarProLessonForUnit(targetUnit);
      if (!lesson || !window.VGAGrammarPro) {
        sound.playWrong();
        showGlobalToast("Unit này chưa có bài Tự luận Ngữ pháp!");
        return;
      }
      speech.stop();
      sound.playClick();
      switchScreen("grammar-pro");
      window.VGAGrammarPro.startLesson(lesson, {
        grade: state.selectedGrade,
        onExit: () => switchScreen("lobby"),
        onComplete: handleSkillCompletion,
        onNext: () => {
          const nextUnit = advanceToNextRegularUnit(targetUnit);
          openGrammarProForUnit(nextUnit);
        }
      });
    };

    if (dom.btnStartListening) {
      dom.btnStartListening.addEventListener("click", () => {
        if (!ensurePlayerNameBeforeSkill()) return;
        openListeningForUnit(getSelectedUnit());
      });
    }

    if (dom.btnStartReading) {
      dom.btnStartReading.addEventListener("click", () => {
        if (!ensurePlayerNameBeforeSkill()) return;
        openReadingForUnit(getSelectedUnit());
      });
    }

    if (dom.btnStartGrammarPro) {
      dom.btnStartGrammarPro.addEventListener("click", () => {
        if (!ensurePlayerNameBeforeSkill()) return;
        openGrammarProForUnit(getSelectedUnit());
      });
    }

    if (dom.btnQuickDailyQuest) {
      dom.btnQuickDailyQuest.addEventListener("click", () => {
        sound.playClick();
        startQuickDailyQuest();
      });
    }
    if (dom.btnEnablePush) {
      dom.btnEnablePush.addEventListener("click", () => {
        sound.playClick();
        handleEnablePushNotifications();
      });
    }
    if (dom.btnLbToggleAdvanced && dom.lbAdvancedFilters) {
      dom.btnLbToggleAdvanced.addEventListener("click", () => {
        sound.playClick();
        dom.lbAdvancedFilters.classList.toggle("hidden");
      });
    }

    if (dom.btnStartMockExam) {
      dom.btnStartMockExam.addEventListener("click", () => {
        if (!window.VGAMockExam) return;
        if (!ensurePlayerNameBeforeSkill()) return;
        speech.stop();
        sound.playClick();
        const ok = window.VGAMockExam.startMockExam({
          grade: state.selectedGrade,
          studentName: state.playerName,
          studentClass: state.playerClass,
          onExit: () => switchScreen("lobby"),
          onComplete: handleSkillCompletion
        });
        if (!ok) {
          sound.playWrong();
          showGlobalToast("Dữ liệu đề thi thử cho Khối này đang tải, vui lòng thử lại sau 1 giây!");
          return;
        }
        switchScreen("mock-exam");
      });
    }

    if (dom.btnSrGrammarPro) {
      dom.btnSrGrammarPro.addEventListener("click", () => {
        const gStr = String(state.selectedGrade);
        const { items } = srs.getDueItems(gStr, "grammar_pro", MAX_SMART_REVIEW_ITEMS);
        if (!items.length || !window.VGAGrammarPro) {
          showGlobalToast("Không còn câu Tự luận nào đến hạn!");
          renderSmartReviewCard();
          return;
        }
        closeSmartReviewModal();
        speech.stop();
        sound.playClick();
        switchScreen("grammar-pro");
        window.VGAGrammarPro.startLesson(
          {
            unitId: `g${gStr}-srs-gp`,
            title: `Ôn Tự luận đến hạn (Khối ${gStr})`,
            subtitle: `SRS 5 bậc • ${items.length} câu cần củng cố`,
            items
          },
          {
            grade: Number(gStr),
            isSrsReview: true,
            onExit: () => switchScreen("lobby"),
            onComplete: handleSkillCompletion
          }
        );
      });
    }

    if (dom.btnCampaignStart) {
      dom.btnCampaignStart.addEventListener("click", () => {
        const campaignUnitId = getCampaignUnitIdForGrade(state.selectedGrade);
        if (!campaignUnitId) return;
        sound.playClick();
        state.selectedUnitId = campaignUnitId;
        state.campaignAppliedGrades.add(String(state.selectedGrade));
        renderUnitSelector();
        renderModeCards();
        renderUnitMasteryBar();
        state.selectedMode = "mixed-lesson";
        startGame();
      });
    }

    if (dom.btnStartMixedLesson) {
      dom.btnStartMixedLesson.addEventListener("click", () => {
        const unit = getSelectedUnit();
        if (!isUnitPlayableForMode(unit, "mixed-lesson")) {
          sound.playWrong();
          showGlobalToast("Bài học này chưa có dữ liệu cho Kiểm tra Unit!");
          return;
        }
        state.selectedMode = "mixed-lesson";
        renderModeCards();
        syncLobbyActionAvailability();
        startGame();
      });
    }

    dom.modeCards.forEach((card) => {
      card.addEventListener("click", () => {
        const mode = card.dataset.mode;
        const unit = getSelectedUnit();
        if (!isUnitPlayableForMode(unit, mode)) {
          sound.playWrong();
          showGlobalToast("Bài học này chưa có dữ liệu cho hoạt động này!");
          return;
        }
        state.selectedMode = mode;
        renderModeCards();
        syncLobbyActionAvailability();
        startGame();
      });
    });

    // Arena controls
    dom.btnQuitArena.addEventListener("click", async () => {
      if (state.game && !state.game.finished) {
        setGamePaused(true);
        const ok = await showConfirm({
          title: "Thoát trận đấu",
          message: "Thoát trận đấu hiện tại và quay về Sảnh chờ?",
          confirmText: "Thoát ngay"
        });
        if (!ok) {
          if (!state.game?.pendingContinue) setGamePaused(false);
          return;
        }
      }
      abortCurrentGame();
      sound.playClick();
      switchScreen("lobby");
    });

    // Result actions
    if (dom.btnRetryMistakes) dom.btnRetryMistakes.addEventListener("click", startRetryMistakes);
    if (dom.btnPlayAgain) dom.btnPlayAgain.addEventListener("click", () => startGame());
    if (dom.btnBackLobby) {
      dom.btnBackLobby.addEventListener("click", () => {
        sound.playClick();
        speech.stop();
        switchScreen("lobby");
      });
    }

    // Modal Leaderboard
    if (dom.btnLbTabScore) {
      dom.btnLbTabScore.addEventListener("click", () => {
        sound.playClick();
        switchLeaderboardTab("score");
      });
    }
    if (dom.btnLbTabStreak) {
      dom.btnLbTabStreak.addEventListener("click", () => {
        sound.playClick();
        switchLeaderboardTab("streak");
      });
    }
    dom.btnCloseLeaderboard.addEventListener("click", closeLeaderboardModal);
    dom.modalLeaderboard.addEventListener("click", (e) => {
      if (e.target === dom.modalLeaderboard) closeLeaderboardModal();
    });
    if (dom.lbFilterClass) {
      dom.lbFilterClass.addEventListener("change", () => {
        state.modalLbClass = dom.lbFilterClass.value || "all";
        renderModalLeaderboard();
      });
    }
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
    if (dom.btnLbPeriodWeek) {
      dom.btnLbPeriodWeek.addEventListener("click", () => {
        if (state.modalLbPeriod === "week") return;
        sound.playClick();
        state.modalLbPeriod = "week";
        renderModalLeaderboard();
      });
    }
    if (dom.btnLbPeriodAll) {
      dom.btnLbPeriodAll.addEventListener("click", () => {
        if (state.modalLbPeriod === "all") return;
        sound.playClick();
        state.modalLbPeriod = "all";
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
          let cloudError = "";
          const rawGrade = targetGrade == null ? "" : String(targetGrade).trim();
          const isAllGrade = !rawGrade || rawGrade.toLowerCase() === "all";
          const parsedGrade = isAllGrade ? null : Number(rawGrade);
          const normalizedGrade = parsedGrade !== null && !Number.isNaN(parsedGrade) ? parsedGrade : null;

          if (window.VGASupabase && typeof window.VGASupabase.clearLeaderboard === "function") {
            const res = await window.VGASupabase.clearLeaderboard({
              grade: normalizedGrade,
              unit: targetUnit && targetUnit !== "all" ? targetUnit : null,
              mode: targetMode && targetMode !== "all" ? targetMode : null
            });
            cloudOk = Boolean(res && res.ok);
            cloudError = res?.error || "";
          }

          leaderboard.clearFiltered({
            grade: targetGrade,
            unitId: targetUnit,
            mode: targetMode
          });
          await renderModalLeaderboard();
          if (state.screen === "result" && state.game?.grade === targetGrade) {
            const refreshed = leaderboard.getFiltered({
              grade: state.game.grade,
              unitId: state.game.unit.id,
              mode: state.game.mode
            });
            if (dom.resLbTotalCount) {
              dom.resLbTotalCount.textContent = `Tổng: ${refreshed.length} học sinh`;
            }
            renderLeaderboardList(dom.resultLeaderboardList, refreshed);
          }
          showGlobalToast(
            cloudOk
              ? `Đã xóa Bảng xếp hạng (${scopeDesc}) trên Supabase & cục bộ.`
              : `Đã xóa BXH cục bộ (${scopeDesc}). Lỗi Supabase: ${cloudError || "Không rõ nguyên nhân"}`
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
      if (window.VGASupabase?.getSessionTeacherPin?.()) {
        openTeacherPanel();
        return;
      }
      requestTeacherAuth({
        title: "Chế độ Giáo viên",
        desc: "Nhập mã PIN Giáo viên để mở Kiểm tra bài cũ hoặc quản lý Bảng xếp hạng.",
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

    // Teacher Mode: Panel (Tab Đấu Đội & Tab Quản lý BXH Supabase)
    dom.btnCloseTeacherPanel.addEventListener("click", closeTeacherPanel);
    dom.modalTeacherPanel.addEventListener("click", (e) => {
      if (e.target === dom.modalTeacherPanel) closeTeacherPanel();
    });

    if (dom.btnTcTabOral) {
      dom.btnTcTabOral.addEventListener("click", () => {
        sound.playClick();
        switchTeacherTab("oral");
      });
    }
    if (dom.tcOralGradeSelector) {
      dom.tcOralGradeSelector.querySelectorAll(".oral-grade-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          sound.playClick();
          const g = btn.dataset.oralGrade || "8";
          state.oralConfig.grade = g;
          if (!window.APP_DATA?.grades?.[g] && window.VGADataLoader?.ensureGrade) {
            await window.VGADataLoader.ensureGrade(g);
            normalizeBuiltinAppData();
          }
          renderOralConfigUI();
        });
      });
    }
    if (dom.tcOralUnit) {
      dom.tcOralUnit.addEventListener("change", () => {
        state.oralConfig.unitId = dom.tcOralUnit.value || "";
      });
    }
    if (dom.tcOralTypeSelector) {
      dom.tcOralTypeSelector.querySelectorAll(".oral-type-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          sound.playClick();
          state.oralConfig.type = btn.dataset.oralType || "mixed";
          renderOralConfigUI();
        });
      });
    }
    if (dom.tcOralCountSelector) {
      dom.tcOralCountSelector.querySelectorAll(".oral-count-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          sound.playClick();
          state.oralConfig.count = Number(btn.dataset.oralCount) || 5;
          renderOralConfigUI();
        });
      });
    }
    if (dom.tcOralTimerSelector) {
      dom.tcOralTimerSelector.querySelectorAll(".oral-timer-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          sound.playClick();
          state.oralConfig.timerSec = Number(btn.dataset.oralTimer) || 0;
          renderOralConfigUI();
        });
      });
    }
    if (dom.btnTcStartOral) {
      dom.btnTcStartOral.addEventListener("click", () => startOralCheckSession());
    }
    if (dom.btnTcTabRoster) {
      dom.btnTcTabRoster.addEventListener("click", () => {
        sound.playClick();
        switchTeacherTab("roster");
      });
    }
    if (dom.tcRosterClass) {
      dom.tcRosterClass.addEventListener("change", () => {
        state.tcRosterClass = dom.tcRosterClass.value || "";
        loadTeacherClassControl();
      });
    }
    if (dom.btnTcRosterToday) {
      dom.btnTcRosterToday.addEventListener("click", () => {
        if (state.tcRosterPeriod === "today") return;
        sound.playClick();
        state.tcRosterPeriod = "today";
        loadTeacherClassControl();
      });
    }
    if (dom.btnTcRosterWeek) {
      dom.btnTcRosterWeek.addEventListener("click", () => {
        if (state.tcRosterPeriod === "week") return;
        sound.playClick();
        state.tcRosterPeriod = "week";
        loadTeacherClassControl();
      });
    }
    if (dom.btnTcRosterRefresh) {
      dom.btnTcRosterRefresh.addEventListener("click", async () => {
        sound.playClick();
        await fetchRosterFromSheet();
        loadTeacherClassControl();
      });
    }
    if (dom.btnTcRosterCopyZalo) {
      dom.btnTcRosterCopyZalo.addEventListener("click", async () => {
        const rep = state.tcRosterLastReport;
        if (!rep) {
          showGlobalToast("Chưa có báo cáo lớp để copy.");
          return;
        }
        sound.playClick();
        const periodLabel = state.tcRosterPeriod === "today" ? "Hôm nay" : "Tuần này";
        const text = buildRosterZaloReminderMessage(rep, { periodLabel });
        const copied = await copyTextToClipboard(text);
        if (copied) {
          showGlobalToast(`📋 Đã copy nhắc bài Zalo lớp ${rep.className}!`);
        } else if (dom.modalZaloCopy && dom.zaloCopyTextarea) {
          dom.zaloCopyTextarea.value = text;
          dom.modalZaloCopy.classList.remove("hidden");
          renderIcons(dom.modalZaloCopy);
        }
      });
    }
    if (dom.btnTcRosterOralPick) {
      dom.btnTcRosterOralPick.addEventListener("click", () => {
        const rep = state.tcRosterLastReport;
        if (!rep || !rep.missingStudents || rep.missingStudents.length === 0) {
          showGlobalToast("Không còn học sinh nào chưa luyện ở lớp này! 🎉");
          return;
        }
        sound.playClick();
        state.oralUnpracticedPool = [...rep.missingStudents];
        const g = getGradeFromClassName(rep.className);
        if (g && window.APP_DATA?.grades?.[g]) {
          state.oralConfig.grade = g;
        }
        if (dom.tcOralPickedStudent) {
          dom.tcOralPickedStudent.classList.add("hidden");
          dom.tcOralPickedStudent.textContent = "";
        }
        switchTeacherTab("oral");
        showGlobalToast(`🎯 Đã chuyển ${rep.missingStudents.length} em chưa luyện sang Kiểm tra bài cũ!`);
      });
    }
    if (dom.btnTcOralSpinStudent) {
      dom.btnTcOralSpinStudent.addEventListener("click", () => {
        const pool = state.oralUnpracticedPool || [];
        if (pool.length === 0) return;
        sound.playClick();
        const picked = pool[Math.floor(Math.random() * pool.length)];
        if (dom.tcOralPickedStudent && picked) {
          dom.tcOralPickedStudent.textContent = `🎤 Mời em: ${picked.name}${picked.note ? ` (${picked.note})` : ""} — ${picked.id}`;
          dom.tcOralPickedStudent.classList.remove("hidden");
        }
      });
    }
    if (dom.btnTcOralClearPool) {
      dom.btnTcOralClearPool.addEventListener("click", () => {
        state.oralUnpracticedPool = [];
        renderOralUnpracticedBox();
      });
    }
    if (dom.btnTcTabLb) {
      dom.btnTcTabLb.addEventListener("click", () => {
        sound.playClick();
        switchTeacherTab("lb");
      });
    }
    if (dom.tcLbFilterGrade) {
      dom.tcLbFilterGrade.addEventListener("change", () => {
        state.tcLbGrade = dom.tcLbFilterGrade.value || "all";
        state.tcLbClass = "all";
        state.tcLbUnit = "all";
        populateTcLbUnitDropdown();
        loadTeacherLeaderboard();
      });
    }
    if (dom.tcLbFilterClass) {
      dom.tcLbFilterClass.addEventListener("change", () => {
        state.tcLbClass = dom.tcLbFilterClass.value || "all";
        renderTeacherLeaderboard();
      });
    }
    if (dom.tcLbFilterUnit) {
      dom.tcLbFilterUnit.addEventListener("change", () => {
        state.tcLbUnit = dom.tcLbFilterUnit.value || "all";
        loadTeacherLeaderboard();
      });
    }
    if (dom.tcLbFilterMode) {
      dom.tcLbFilterMode.addEventListener("change", () => {
        state.tcLbMode = dom.tcLbFilterMode.value || "all";
        loadTeacherLeaderboard();
      });
    }
    if (dom.tcLbSearch) {
      dom.tcLbSearch.addEventListener("input", () => {
        state.tcLbSearch = dom.tcLbSearch.value || "";
        renderTeacherLeaderboard();
      });
    }
    if (dom.btnTcLbRefresh) {
      dom.btnTcLbRefresh.addEventListener("click", () => {
        sound.playClick();
        loadTeacherLeaderboard();
      });
    }

    if (dom.btnTcSyncSheets) {
      dom.btnTcSyncSheets.addEventListener("click", async () => {
        const rawList = Array.isArray(state.tcLbRawEntries) ? state.tcLbRawEntries : [];
        const searchKey = normalizeTeacherStudentKey(state.tcLbSearch);
        const filteredRows = searchKey
          ? rawList.filter((entry) => normalizeTeacherStudentKey(entry.student_name).includes(searchKey))
          : rawList;

        if (!filteredRows.length) {
          showGlobalToast("Không có bản ghi nào để đồng bộ sang Google Sheets.");
          return;
        }
        const sb = window.VGASupabase;
        if (!sb || typeof sb.syncRowsToGoogleSheets !== "function") {
          showGlobalToast("Chức năng đồng bộ Google Sheets chưa sẵn sàng.");
          return;
        }

        sound.playClick();
        const prevHtml = dom.btnTcSyncSheets.innerHTML;
        dom.btnTcSyncSheets.disabled = true;
        dom.btnTcSyncSheets.textContent = `Đang đồng bộ (${filteredRows.length})...`;
        try {
          const payloadRows = filteredRows.map((entry) =>
            buildSheetRowPayload({
              id: entry.id,
              createdAt: entry.created_at,
              student_name: entry.student_name,
              class_name: entry.class_name || "",
              avatar: entry.avatar,
              grade: entry.grade,
              unit: entry.unit,
              mode: entry.mode,
              score: entry.score,
              accuracy: entry.accuracy,
              time_seconds: entry.time_seconds
            })
          );
          const res = await sb.syncRowsToGoogleSheets(payloadRows);
          if (res && res.ok) {
            showGlobalToast(`Đã gửi ${payloadRows.length} bản ghi sang Google Sheets!`);
          } else {
            showGlobalToast("Không thể gửi sang Google Sheets (kiểm tra mạng).");
          }
        } finally {
          dom.btnTcSyncSheets.disabled = false;
          dom.btnTcSyncSheets.innerHTML = prevHtml;
          renderIcons(dom.btnTcSyncSheets);
        }
      });
    }

    if (dom.btnTcPeriodWeek) {
      dom.btnTcPeriodWeek.addEventListener("click", () => {
        if (state.tcLbPeriod === "week") return;
        sound.playClick();
        state.tcLbPeriod = "week";
        loadTeacherLeaderboard();
      });
    }
    if (dom.btnTcPeriodAll) {
      dom.btnTcPeriodAll.addEventListener("click", () => {
        if (state.tcLbPeriod === "all") return;
        sound.playClick();
        state.tcLbPeriod = "all";
        loadTeacherLeaderboard();
      });
    }

    if (dom.btnTcCopyZalo) {
      dom.btnTcCopyZalo.addEventListener("click", async () => {
        const sb = window.VGASupabase;
        if (!sb || typeof sb.fetchStudentStreaks !== "function") {
          showGlobalToast("Chưa sẵn sàng kết nối Supabase.");
          return;
        }
        sound.playClick();
        dom.btnTcCopyZalo.disabled = true;
        try {
          const targetGrade = state.tcLbGrade || "all";
          const targetClass = state.tcLbClass || "all";
          const res = await sb.fetchStudentStreaks({ grade: targetGrade, limit: 300 });
          if (!res || !res.ok) {
            showGlobalToast("Không tải được dữ liệu điểm danh từ Supabase.");
            return;
          }
          const { text, count } = buildZaloAttendanceMessage(res.entries, {
            grade: targetGrade,
            className: targetClass
          });
          const copied = await copyTextToClipboard(text);
          if (copied) {
            showGlobalToast(
              count > 0
                ? `📋 Đã copy điểm danh Zalo hôm nay (${count} học sinh)!`
                : "📋 Đã copy mẫu nhắc học Zalo hôm nay!"
            );
          } else if (dom.modalZaloCopy && dom.zaloCopyTextarea) {
            dom.zaloCopyTextarea.value = text;
            dom.modalZaloCopy.classList.remove("hidden");
            renderIcons(dom.modalZaloCopy);
            setTimeout(() => {
              dom.zaloCopyTextarea.focus();
              dom.zaloCopyTextarea.select();
            }, 40);
          }
        } finally {
          dom.btnTcCopyZalo.disabled = false;
        }
      });
    }

    if (dom.btnCloseZaloCopy && dom.modalZaloCopy) {
      dom.btnCloseZaloCopy.addEventListener("click", () => {
        dom.modalZaloCopy.classList.add("hidden");
      });
    }
    if (dom.modalZaloCopy) {
      dom.modalZaloCopy.addEventListener("click", (e) => {
        if (e.target === dom.modalZaloCopy) dom.modalZaloCopy.classList.add("hidden");
      });
    }
    if (dom.btnZaloCopyAgain && dom.zaloCopyTextarea) {
      dom.btnZaloCopyAgain.addEventListener("click", async () => {
        const ok = await copyTextToClipboard(dom.zaloCopyTextarea.value || "");
        if (ok) {
          showGlobalToast("📋 Đã copy nội dung điểm danh Zalo!");
          if (dom.modalZaloCopy) dom.modalZaloCopy.classList.add("hidden");
        } else {
          dom.zaloCopyTextarea.focus();
          dom.zaloCopyTextarea.select();
        }
      });
    }

    if (dom.btnTcExportCsv) {
      dom.btnTcExportCsv.addEventListener("click", () => {
        const rawList = Array.isArray(state.tcLbRawEntries) ? state.tcLbRawEntries : [];
        const searchKey = normalizeTeacherStudentKey(state.tcLbSearch);
        const filteredRows = searchKey
          ? rawList.filter((entry) => normalizeTeacherStudentKey(entry.student_name).includes(searchKey))
          : rawList;

        if (!filteredRows.length) {
          showGlobalToast("Không có bản ghi nào để xuất file CSV.");
          return;
        }

        sound.playClick();
        const escCsv = (val) => {
          const s = String(val ?? "");
          return `"${s.replace(/"/g, '""')}"`;
        };
        const headers = [
          "STT",
          "Mã bản ghi",
          "Thời gian",
          "Avatar",
          "Họ tên & Lớp",
          "Khối",
          "Unit",
          "Chế độ",
          "Điểm",
          "Chính xác (%)",
          "Thời gian (giây)"
        ];
        const lines = [headers.map(escCsv).join(",")];
        filteredRows.forEach((entry, idx) => {
          const row = buildSheetRowPayload({
            id: entry.id,
            createdAt: entry.created_at,
            student_name: entry.student_name,
            avatar: entry.avatar,
            grade: entry.grade,
            unit: entry.unit,
            mode: entry.mode,
            score: entry.score,
            accuracy: entry.accuracy,
            time_seconds: entry.time_seconds
          });
          lines.push(
            [
              idx + 1,
              row.id,
              row.created_at_vn,
              row.avatar,
              row.student_name,
              row.grade,
              row.unit,
              row.mode_label,
              row.score,
              row.accuracy,
              row.time_seconds
            ]
              .map(escCsv)
              .join(",")
          );
        });

        const csvContent = "\uFEFF" + lines.join("\r\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const now = new Date();
        const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
        const a = document.createElement("a");
        a.href = url;
        a.download = `bang-xep-hang-vga-${stamp}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showGlobalToast(`Đã tải file CSV (${filteredRows.length} dòng)!`);
      });
    }

    if (dom.tcLbList) {
      dom.tcLbList.addEventListener("click", async (e) => {
        const delBtn = e.target.closest(".tc-delete-row-btn");
        if (!delBtn) return;
        const targetId = delBtn.dataset.tcDeleteId;
        const entry = (state.tcLbRawEntries || []).find((row) => String(row.id) === String(targetId));
        if (!entry) return;

        const ok = await showConfirm({
          title: "Xóa lượt ghi danh",
          message: `Xóa bản ghi của "${entry.student_name}" (${Number(entry.score || 0).toLocaleString("vi-VN")} điểm) khỏi Bảng xếp hạng?`,
          confirmText: "Xóa bản ghi",
          danger: true
        });
        if (!ok) return;

        delBtn.disabled = true;
        let cloudOk = false;
        let cloudReason = "";
        try {
          if (state.tcLbSource === "cloud" && window.VGASupabase?.deleteLeaderboardEntry) {
            const res = await window.VGASupabase.deleteLeaderboardEntry(entry.id);
            cloudOk = Boolean(res && res.ok);
            cloudReason = res?.reason || "";
          }
          leaderboard.removeById(entry.id);
        } finally {
          delBtn.disabled = false;
        }

        if (state.tcLbSource === "cloud" && !cloudOk) {
          showGlobalToast(
            cloudReason === "permission"
              ? "Supabase đang chặn quyền xóa theo dòng cho anon."
              : "Không xóa được trên Supabase (kiểm tra mạng)."
          );
          return;
        }

        state.tcLbRawEntries = state.tcLbRawEntries.filter((row) => String(row.id) !== String(targetId));
        renderTeacherLeaderboard();
        refreshVisiblePublicLeaderboards();
        sound.playClick();
        showGlobalToast(`Đã xóa bản ghi của "${entry.student_name}"!`);
      });
    }

    if (dom.btnTcDedupeLb) {
      dom.btnTcDedupeLb.addEventListener("click", async () => {
        const { redundantEntries } = analyzeTeacherDuplicates(state.tcLbRawEntries);
        if (!redundantEntries.length) {
          showGlobalToast("Không có bản ghi trùng tên nào cần dọn.");
          return;
        }

        const ok = await showConfirm({
          title: "Dọn tự động bản ghi trùng tên",
          message: `Hệ thống sẽ giữ lại 1 bản ghi điểm cao nhất (thời gian nhanh nhất) cho mỗi học sinh trong bộ lọc hiện tại và xóa ${redundantEntries.length} bản ghi điểm thấp hơn trên Supabase. Tiếp tục?`,
          confirmText: `Dọn ${redundantEntries.length} bản ghi`,
          danger: true
        });
        if (!ok) return;

        dom.btnTcDedupeLb.disabled = true;
        const redundantIds = redundantEntries.map((row) => row.id);
        let cloudOk = false;
        let cloudReason = "";

        try {
          if (state.tcLbSource === "cloud" && window.VGASupabase?.deleteLeaderboardEntries) {
            const res = await window.VGASupabase.deleteLeaderboardEntries(redundantIds);
            cloudOk = Boolean(res && res.ok);
            cloudReason = res?.reason || "";
          }
          leaderboard.removeByIds(redundantIds);
        } finally {
          renderTeacherLeaderboard();
        }

        if (state.tcLbSource === "cloud" && !cloudOk) {
          showGlobalToast(
            cloudReason === "permission"
              ? "Supabase đang chặn quyền xóa hàng loạt cho anon."
              : "Không thể dọn trùng trên Supabase (kiểm tra mạng)."
          );
          return;
        }

        await loadTeacherLeaderboard();
        refreshVisiblePublicLeaderboards();
        sound.playCorrect(2);
        showGlobalToast(`Đã dọn sạch ${redundantIds.length} bản ghi trùng tên điểm thấp hơn!`);
      });
    }

    if (dom.btnTcClearLeaderboard) {
      dom.btnTcClearLeaderboard.addEventListener("click", async () => {
        const rawGrade = dom.tcLbClearGrade ? String(dom.tcLbClearGrade.value || "").trim() : "";
        const isAllGrades = !rawGrade || rawGrade.toLowerCase() === "all";
        const parsedGrade = isAllGrades ? null : Number(rawGrade);
        const normalizedGrade = parsedGrade !== null && !Number.isNaN(parsedGrade) ? parsedGrade : null;
        const targetGrade = normalizedGrade === null ? "all" : String(normalizedGrade);

        const scopeLabel = targetGrade === "all" ? "toàn bộ Bảng xếp hạng tất cả các Khối" : `Bảng xếp hạng Khối ${targetGrade}`;
        const ok = await showConfirm({
          title: "Xóa dữ liệu Bảng xếp hạng",
          message: `Thao tác này sẽ xóa ${scopeLabel} trên Supabase và bộ nhớ cục bộ để làm mới lớp học. Tiếp tục?`,
          confirmText: "Xóa ngay",
          danger: true
        });
        if (!ok) return;

        dom.btnTcClearLeaderboard.disabled = true;
        let cloudOk = false;
        let cloudError = "";
        try {
          if (window.VGASupabase && typeof window.VGASupabase.clearLeaderboard === "function") {
            const res = await window.VGASupabase.clearLeaderboard({ grade: normalizedGrade, unit: null, mode: null });
            cloudOk = Boolean(res && res.ok);
            cloudError = res?.error || "";
          }
        } finally {
          dom.btnTcClearLeaderboard.disabled = false;
        }

        if (targetGrade === "all") {
          leaderboard.clearAll();
        } else {
          leaderboard.clearGrade(targetGrade);
        }

        if (state.teacherTab === "lb") {
          await loadTeacherLeaderboard();
        }
        if (!dom.modalLeaderboard.classList.contains("hidden")) {
          renderModalLeaderboard();
        }
        if (state.screen === "result" && state.game) {
          const refreshed = leaderboard.getFiltered({
            grade: state.game.grade,
            unitId: state.game.unit.id,
            mode: state.game.mode
          });
          if (dom.resLbTotalCount) {
            dom.resLbTotalCount.textContent = `Tổng: ${refreshed.length} học sinh`;
          }
          renderLeaderboardList(dom.resultLeaderboardList, refreshed);
        }

        showGlobalToast(
          cloudOk
            ? `Đã xóa ${scopeLabel} trên Supabase & cục bộ!`
            : `Đã xóa cục bộ ${scopeLabel}. Lỗi Supabase: ${cloudError || "Không rõ nguyên nhân"}`
        );
      });
    }

    // PWA Install Button & Safari 3-Step Guide Modal
    if (dom.btnInstallApp) {
      dom.btnInstallApp.addEventListener("click", async () => {
        sound.playClick();
        if (state.deferredInstallPrompt && typeof state.deferredInstallPrompt.prompt === "function") {
          try {
            state.deferredInstallPrompt.prompt();
            await state.deferredInstallPrompt.userChoice;
          } catch {
            // fallback to guide modal
            openInstallGuideModal();
          } finally {
            state.deferredInstallPrompt = null;
            updateInstallAppButtonVisibility();
          }
          return;
        }
        openInstallGuideModal();
      });
    }
    if (dom.btnCloseInstallGuide) {
      dom.btnCloseInstallGuide.addEventListener("click", closeInstallGuideModal);
    }
    if (dom.btnInstallGuideOk) {
      dom.btnInstallGuideOk.addEventListener("click", closeInstallGuideModal);
    }
    if (dom.modalInstallGuide) {
      dom.modalInstallGuide.addEventListener("click", (e) => {
        if (e.target === dom.modalInstallGuide) closeInstallGuideModal();
      });
    }
    if (typeof window.addEventListener === "function") {
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        state.deferredInstallPrompt = e;
        updateInstallAppButtonVisibility();
      });
      window.addEventListener("appinstalled", () => {
        state.deferredInstallPrompt = null;
        updateInstallAppButtonVisibility();
        showGlobalToast("Đã cài ứng dụng ra màn hình chính!");
      });
    }

    // Global Keyboard Shortcuts (1-4 chọn đáp án, Enter tiếp tục/kiểm tra, Space nghe phát âm, H dùng 50/50)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.modalConfirm.classList.contains("hidden")) {
          closeConfirmModal(false);
          return;
        }
        if (dom.modalInstallGuide && !dom.modalInstallGuide.classList.contains("hidden")) {
          closeInstallGuideModal();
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
      const isEditableTarget = (el) =>
        Boolean(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/i.test(el.tagName || "")));
      if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return;

      if (state.screen === "oral-check" && state.oralCheck && !state.oralCheck.finished) {
        const oc = state.oralCheck;
        const q = oc.questions[oc.currentIndex];
        if (!q) return;
        const lower = e.key.toLowerCase();
        if (!oc.revealed && !oc.answered && (q.kind === "vocab" || q.kind === "grammar")) {
          const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
          const idx = keyMap[lower];
          if (idx !== undefined && q.options[idx]) {
            e.preventDefault();
            gradeOralCheckCurrent(idx === q.correctIdx, idx);
            return;
          }
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (!oc.revealed && !oc.answered) {
            stopOralCheckTimer();
            sound.playClick();
            oc.revealed = true;
            renderOralCheck();
          } else if (oc.answered) {
            sound.playClick();
            advanceOralCheckNext();
          }
          return;
        }
        return;
      }

      if (state.screen !== "arena" || !state.game || state.game.finished) return;

      const g = state.game;

      // Ngăn kéo đang mở: Space đọc từ (chế độ từ vựng), Enter tiếp tục sang câu sau
      if (g.pendingContinue) {
        if (e.key === " ") {
          if (g.mode !== "grammar-ninja" && g.mode !== "sentence-builder" && g.currentFeedbackSpeakText) {
            e.preventDefault();
            speech.speak(g.currentFeedbackSpeakText, {
              audioUrl: g.currentFeedbackSpeakAudio || "",
              userInitiated: true,
              immediate: true
            });
          }
          return;
        }
        if (e.key === "Enter") {
          e.preventDefault();
          if (g.feedbackLocked) return;
          g.pendingContinue();
          return;
        }
      }

      if (g.mode === "audio-spelling" && !g.locked && !g.modeData?.solvedCorrectly) {
        if (e.key.toLowerCase() === "r" && document.activeElement?.tagName !== "INPUT") {
          e.preventDefault();
          playCurrentAudioSpelling({ userInitiated: true });
        }
      } else if (g.mode === "grammar-ninja" && !g.locked) {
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
      } else if (g.mode === "sentence-builder" && !g.locked) {
        if (e.key === "Enter" && g.modeData?.selectedChunkIds?.length > 0) {
          e.preventDefault();
          checkSentenceBuilderAnswer();
        }
      }
    });
  }

  async function init() {
    loadRosterFromCache();
    // Xác định khối ban đầu từ URL hoặc lớp đã lưu trước khi lazy-load
    const urlParamsInit = new URLSearchParams(window.location.search || "");
    const urlG = String(urlParamsInit.get("grade") || "").trim();
    const savedClsGrade = getGradeFromClassName(state.playerClass);
    const initialGrade = /^[6-9]$/.test(urlG)
      ? urlG
      : /^[6-9]$/.test(savedClsGrade)
      ? savedClsGrade
      : state.selectedGrade || "6";
    state.selectedGrade = initialGrade;

    if (window.VGADataLoader && typeof window.VGADataLoader.ensureGrade === "function") {
      await window.VGADataLoader.ensureGrade(initialGrade);
    }

    normalizeBuiltinAppData();
    srs.migrateFromMistakeBankIfNeeded();
    reconcileSavedStudentWithRoster(state.rosterStudents);
    applyUrlParams();
    if (!state.urlExplicitUnit) {
      const initialCampaignUnit = getCampaignUnitIdForGrade(state.selectedGrade);
      if (initialCampaignUnit) {
        state.selectedUnitId = initialCampaignUnit;
        state.campaignAppliedGrades.add(String(state.selectedGrade));
      }
    }
    renderPlayerNameUI();
    renderDailyQuestAndStreak();
    studyTimeTracker.start();
    syncPushButtonUI();
    renderCampaignBanner();
    renderSmartReviewCard();
    renderAvatarSelector();
    renderGradeSelector();
    renderUnitSelector();
    renderUnitMasteryBar();
    renderUnitPathBar();
    renderModeCards();
    renderActivityCompletionBadges();
    bindEvents();
    initInAppBrowserRescue();
    updateInstallAppButtonVisibility();
    fetchRosterFromSheet();
    flushOfflineSyncQueue();
    refreshHeroRankNudge();
    window.addEventListener("online", () => {
      flushOfflineSyncQueue();
    });

    if (window.VGAQuickDict && typeof window.VGAQuickDict.init === "function") {
      window.VGAQuickDict.init({
        getGrade: () => state.selectedGrade,
        getCurrentScreen: () => state.screen,
        getActiveGameMode: () => state.game?.mode || "",
        speak: (word, audioPath) => speech.speak(word, audioPath),
        showToast: showGlobalToast,
        onSaveToSrs: (entry) => {
          if (!entry || !entry.word) return false;
          const rawObj = entry.raw || {
            id: `dict:${String(entry.word).toLowerCase()}`,
            word: entry.word,
            meaning: entry.meaning || "",
            ipa: entry.ipa || ""
          };
          srs.recordWrong(state.selectedGrade, "vocab", rawObj);
          renderSmartReviewCard();
          renderQuickDailyCta();
          showGlobalToast(`➕ Đã lưu "${entry.word}" vào Ôn tập thông minh!`);
          return true;
        }
      });
    }

    if ("serviceWorker" in navigator && /^https?:$/i.test(window.location.protocol)) {
      navigator.serviceWorker.register("sw.js?v=8.2.2").catch(() => {});
    }

    if (state.playerName) {
      syncStreakFromCloud({ silent: true });
    }

    window.__VGA_SRS__ = {
      srs,
      unitPath,
      MODE_META,
      buildClozeExample,
      buildAudioSpellingModel,
      normalizeSpellingPhrase,
      isSpellingTokenMatch,
      isSpellingPhraseMatch,
      addDaysToDateKey,
      getVietnamDateKey,
      getVietnamWeekStartIso,
      buildMixedLessonQueue,
      mergeCloudStreakIntoLocal,
      buildZaloAttendanceMessage,
      syncStreakFromCloud,
      buildOralCheckQuestions,
      formatOralScore10,
      getDisplayUnitEntriesForGrade,
      buildComprehensiveReviewUnit,
      detectInAppBrowser,
      buildAndroidChromeIntentUrl,
      isRunningStandalone,
      getActiveCampaignForMonth,
      getAvatarUnlockRequirement,
      isAvatarUnlocked
    };

    if (window.VGAFlashcards && typeof window.VGAFlashcards.init === "function") {
      window.VGAFlashcards.init({
        sound,
        speech,
        renderIcons,
        showToast: showGlobalToast,
        onRateCard: (card, grade, remembered, { isRequeued = false } = {}) => {
          const rawObj = card?.raw || card;
          if (!rawObj) return;
          if (remembered) {
            srs.recordCorrect(grade, "vocab", rawObj, {
              isRetry: Boolean(isRequeued),
              isSmartReview: Boolean(isRequeued)
            });
          } else {
            srs.recordWrong(grade, "vocab", rawObj);
          }
          renderUnitMasteryBar();
          renderSmartReviewCard();
        },
        onComplete: (unit) => {
          if (unit) {
            markActivityDone(unit.id, "flashcards");
            if (!unit.isComprehensiveReview) {
              unitPath.markStageDone(unit.id, "vocab");
            }
            const stFc = loadStreakState();
            postPracticeLogToSheet({
              student_id: state.studentId,
              student_name: state.playerName,
              grade: state.selectedGrade,
              class_name: state.playerClass,
              unit: unit.id,
              mode: "flashcards",
              score: Array.isArray(unit.vocab) ? unit.vocab.length * 10 : 100,
              total: Array.isArray(unit.vocab) ? unit.vocab.length : 0,
              streak: stFc.current_streak
            });
            renderUnitPathBar();
          }
        },
        onClose: () => {
          renderUnitMasteryBar();
          renderUnitPathBar();
          renderSmartReviewCard();
        },
        onStartFromFlashcards: () => {
          if (dom.step3Card) {
            dom.step3Card.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      });
    }

    if (window.VGAGrammarGuide && typeof window.VGAGrammarGuide.init === "function") {
      window.VGAGrammarGuide.init({
        sound,
        renderIcons,
        onStartFromGuide: () => startGame(null, { skipGrammarGuide: true })
      });
    }

    renderIcons(document);
  }

  init();
})();
