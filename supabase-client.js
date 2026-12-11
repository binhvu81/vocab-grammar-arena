/* ============================================================================
 * Luyện tập Tiếng Anh cùng thầy Bình — Supabase & Google Sheets Sync Module (v6.4)
 * Thương hiệu: by Tiếng Anh cùng thầy Bình
 * Cung cấp window.VGASupabase cho Bảng Xếp Hạng Lớp (tối đa 1000 bản ghi),
 * lấy danh sách gốc cho Giáo viên, xóa từng bản ghi theo id và dự phòng localStorage.
 * ========================================================================== */
(function initVGASupabase() {
  "use strict";

  const RAW_SUPABASE_URL = "https://xhyisqbcgbovwuppttwy.supabase.co/rest/v1/";
  const SUPABASE_URL = RAW_SUPABASE_URL.replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "");
  const SUPABASE_ANON_KEY = "sb_publishable_33HILVxE_MNvszVv9NQf5Q_6_8GJcLP";
  const LOCAL_LEADERBOARD_KEY = "vga_leaderboard_v1";
  const SESSION_TEACHER_PIN_KEY = "vga_teacher_pin_session_v1";
  const MAX_LEADERBOARD_QUERY = 1000;
  const GOOGLE_SHEETS_WEBHOOK_URL =
    "https://script.google.com/macros/s/AKfycbzJmis2AUsOwdtmDYUBVGrZXent06CUyav4jJbo_8O2GQIoqVM954ruR_VbYoP6ktuApw/exec";

  let cachedClient = null;
  let clientInitFailed = false;

  function getClient() {
    if (cachedClient) return cachedClient;
    if (clientInitFailed) return null;
    try {
      if (typeof window !== "undefined" && window.supabase && typeof window.supabase.createClient === "function") {
        cachedClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
          auth: {
            persistSession: false,
            autoRefreshToken: false
          }
        });
        return cachedClient;
      }
    } catch {
      clientInitFailed = true;
    }
    return null;
  }

  function classifyError(err) {
    if (!err) return "unknown";
    const code = String(err.code || "");
    const status = Number(err.status || err.statusCode || 0);
    const msg = String(err.message || err.error_description || err || "");

    if (
      code === "42501" ||
      status === 401 ||
      status === 403 ||
      /permission denied|row-level security|not allowed|insufficient_privilege/i.test(msg)
    ) {
      return "permission";
    }
    if (code === "42P01" || code === "PGRST205" || /relation .* does not exist|could not find the table/i.test(msg)) {
      return "missing_table";
    }
    if (
      (typeof navigator !== "undefined" && navigator.onLine === false) ||
      /failed to fetch|networkerror|network request failed|timeout|load failed|err_internet_disconnected/i.test(msg)
    ) {
      return "network";
    }
    return "unknown";
  }

  function statusLabel(result) {
    if (result && result.ok) {
      return "Đám mây Supabase";
    }
    const reason = result?.reason || "unknown";
    if (reason === "permission") {
      return "Chưa cấp quyền anon trên Supabase (dùng cục bộ)";
    }
    if (reason === "missing_table") {
      return "Chưa tạo đủ bảng trên Supabase (dùng cục bộ)";
    }
    if (reason === "network" || reason === "unavailable") {
      return "Ngoại tuyến (dùng cục bộ)";
    }
    return "Dự phòng cục bộ (localStorage)";
  }

  function isAvailable() {
    return Boolean(getClient());
  }

  function getConfig() {
    return {
      projectUrl: SUPABASE_URL,
      restUrl: RAW_SUPABASE_URL
    };
  }

  function getSessionTeacherPin() {
    try {
      return typeof sessionStorage !== "undefined" ? String(sessionStorage.getItem(SESSION_TEACHER_PIN_KEY) || "").trim() : "";
    } catch {
      return "";
    }
  }

  function setSessionTeacherPin(pin) {
    try {
      if (typeof sessionStorage !== "undefined") {
        const clean = String(pin || "").trim();
        if (clean) sessionStorage.setItem(SESSION_TEACHER_PIN_KEY, clean);
        else sessionStorage.removeItem(SESSION_TEACHER_PIN_KEY);
      }
    } catch {
      // ignore
    }
  }

  function clearSessionTeacherPin() {
    setSessionTeacherPin("");
  }

  function normalizeStudentNameDisplay(name) {
    const collapsed = String(name || "").trim().replace(/\s+/g, " ");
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

  function normalizeVietnameseKey(name) {
    return String(name || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "d")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function countVietnameseDiacritics(name) {
    const nfd = String(name || "").normalize("NFD");
    const marks = nfd.match(/[\u0300-\u036f]/g);
    const dCount = (String(name || "").match(/[đĐ]/g) || []).length;
    return (marks ? marks.length : 0) + dCount;
  }

  function normalizeStudentNameKey(name) {
    return normalizeVietnameseKey(name);
  }

  function normalizeAvatar(avatar, fallback = "🎓") {
    const clean = String(avatar || "").trim();
    return clean ? clean.slice(0, 8) : fallback;
  }

  function formatDateTimeVN(isoOrMs) {
    if (!isoOrMs) return "";
    const d = isoOrMs instanceof Date ? isoOrMs : new Date(isoOrMs);
    if (Number.isNaN(d.getTime())) return "";
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(d);
      const get = (t) => parts.find((p) => p.type === t)?.value || "00";
      return `${get("hour")}:${get("minute")} ${get("day")}/${get("month")}/${get("year")}`;
    } catch {
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      const hh = String(d.getHours()).padStart(2, "0");
      const min = String(d.getMinutes()).padStart(2, "0");
      return `${hh}:${min} ${dd}/${mm}/${yyyy}`;
    }
  }

  function normalizeLeaderboardRow(row, idx = 0, fallbackGrade = "") {
    const score = Math.round(Number(row.score) || 0);
    const accuracy = Math.max(0, Math.min(100, Math.round(Number(row.accuracy) || 0)));
    const parsedTime = Number(row.time_seconds);
    const durationSec = Number.isFinite(parsedTime) ? Math.max(0, Math.round(parsedTime)) : null;
    const createdAt = row.created_at ? Date.parse(row.created_at) || Date.now() : Date.now();
    const displayName = normalizeStudentNameDisplay(row.student_name) || "Ẩn danh";

    return {
      id: row.id != null ? `sb-${row.id}` : `sb-${idx}-${createdAt}`,
      rawId: row.id ?? null,
      name: displayName,
      avatar: normalizeAvatar(row.avatar, "🎓"),
      grade: String(row.grade || fallbackGrade || ""),
      class_name: String(row.class_name || "").trim() || null,
      unitId: String(row.unit || ""),
      mode: String(row.mode || ""),
      score,
      accuracy,
      durationSec,
      createdAt,
      source: "cloud"
    };
  }

  function compareLeaderboardEntries(a, b) {
    if (b.score !== a.score) return b.score - a.score;
    const durA = Number.isFinite(a.durationSec) ? a.durationSec : 999999;
    const durB = Number.isFinite(b.durationSec) ? b.durationSec : 999999;
    if (durA !== durB) return durA - durB;
    if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
    return (b.createdAt || 0) - (a.createdAt || 0);
  }

  function dedupeLeaderboardEntries(entries, limit = null) {
    const hasPositiveLimit = Number.isFinite(Number(limit)) && Number(limit) > 0;
    const cleanLimit = hasPositiveLimit ? Math.max(1, Math.min(MAX_LEADERBOARD_QUERY, Number(limit))) : null;
    const bestByStudent = new Map();

    (Array.isArray(entries) ? entries : []).forEach((rawEntry) => {
      if (!rawEntry) return;
      const displayName = normalizeStudentNameDisplay(rawEntry.name || rawEntry.student_name) || "Ẩn danh";
      const nameKey = normalizeStudentNameKey(displayName);
      if (!nameKey) return;

      const parsedDuration = Number(rawEntry.durationSec ?? rawEntry.time_seconds);
      const normalized = {
        ...rawEntry,
        name: displayName,
        avatar: normalizeAvatar(rawEntry.avatar, "🎓"),
        score: Math.round(Number(rawEntry.score) || 0),
        accuracy: Math.max(0, Math.min(100, Math.round(Number(rawEntry.accuracy) || 0))),
        durationSec: Number.isFinite(parsedDuration) ? Math.max(0, Math.round(parsedDuration)) : null
      };

      const prev = bestByStudent.get(nameKey);
      if (!prev) {
        bestByStudent.set(nameKey, normalized);
      } else {
        const prettierName =
          countVietnameseDiacritics(normalized.name) > countVietnameseDiacritics(prev.name)
            ? normalized.name
            : prev.name;
        const winner = compareLeaderboardEntries(normalized, prev) < 0 ? normalized : prev;
        bestByStudent.set(nameKey, {
          ...winner,
          name: prettierName,
          class_name: winner.class_name || normalized.class_name || prev.class_name || null
        });
      }
    });

    const sorted = Array.from(bestByStudent.values()).sort(compareLeaderboardEntries);
    return cleanLimit ? sorted.slice(0, cleanLimit) : sorted;
  }

  function unwrapRawId(id) {
    if (id == null) return null;
    const str = String(id).trim();
    if (!str) return null;
    const stripped = str.startsWith("sb-") ? str.slice(3) : str;
    if (/^\d+$/.test(stripped)) {
      return Number(stripped);
    }
    return stripped;
  }

  function removeLocalLeaderboardIds(ids) {
    try {
      if (typeof localStorage === "undefined") return;
      const raw = localStorage.getItem(LOCAL_LEADERBOARD_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;

      const idSet = new Set();
      (Array.isArray(ids) ? ids : [ids]).forEach((item) => {
        if (item == null) return;
        const s = String(item).trim();
        if (!s) return;
        idSet.add(s);
        const unwrapped = unwrapRawId(s);
        if (unwrapped != null) {
          idSet.add(String(unwrapped));
          idSet.add(`sb-${unwrapped}`);
        }
      });

      if (idSet.size === 0) return;

      let changed = false;
      Object.keys(parsed).forEach((gradeKey) => {
        const list = parsed[gradeKey];
        if (!Array.isArray(list)) return;
        const nextList = list.filter((entry) => {
          if (!entry) return false;
          const entryId = entry.id != null ? String(entry.id) : "";
          const entryRawId = entry.rawId != null ? String(entry.rawId) : "";
          const matched = (entryId && idSet.has(entryId)) || (entryRawId && idSet.has(entryRawId));
          if (matched) changed = true;
          return !matched;
        });
        parsed[gradeKey] = nextList;
      });

      if (changed) {
        localStorage.setItem(LOCAL_LEADERBOARD_KEY, JSON.stringify(parsed));
      }
    } catch {
      // Bỏ qua nếu localStorage bị khóa trong WebView riêng tư
    }
  }

  async function submitLeaderboardEntry({ student_name, avatar, grade, class_name, unit, mode, score, accuracy, time_seconds }) {
    const cleanName = normalizeStudentNameDisplay(student_name).slice(0, 60);
    const cleanScore = Math.round(Number(score) || 0);
    if (!cleanName || cleanScore <= 0) {
      return { ok: true, skipped: true };
    }

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    const cleanClass = String(class_name || "").trim().slice(0, 40) || null;
    const payload = {
      student_name: cleanName,
      avatar: normalizeAvatar(avatar, "🦁"),
      grade: String(grade || ""),
      class_name: cleanClass,
      unit: String(unit || ""),
      mode: String(mode || ""),
      score: cleanScore,
      accuracy: Math.max(0, Math.min(100, Math.round(Number(accuracy) || 0))),
      time_seconds: Math.max(0, Math.round(Number(time_seconds) || 0))
    };

    try {
      const { data, error } = await client
        .from("leaderboard")
        .insert([payload])
        .select("id, created_at")
        .single();
      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error) };
      }
      return { ok: true, id: data?.id ?? null, created_at: data?.created_at ?? null };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function fetchLeaderboard({ grade, unit = "all", mode = "all", limit = null, sinceIso = null } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", entries: [] };
    }

    const hasPositiveLimit = Number.isFinite(Number(limit)) && Number(limit) > 0;
    const cleanLimit = hasPositiveLimit ? Math.max(1, Math.min(MAX_LEADERBOARD_QUERY, Number(limit))) : null;

    try {
      let query = client.from("leaderboard").select("*");
      if (grade && grade !== "all") {
        query = query.eq("grade", String(grade));
      }
      if (unit && unit !== "all") {
        query = query.eq("unit", String(unit));
      }
      if (mode && mode !== "all") {
        query = query.eq("mode", String(mode));
      }
      if (sinceIso && String(sinceIso).trim()) {
        query = query.gte("created_at", String(sinceIso).trim());
      }

      const { data, error } = await query
        .order("score", { ascending: false })
        .order("time_seconds", { ascending: true })
        .limit(MAX_LEADERBOARD_QUERY);

      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error), entries: [] };
      }

      const normalized = (Array.isArray(data) ? data : []).map((row, idx) =>
        normalizeLeaderboardRow(row, idx, grade)
      );

      const entries = dedupeLeaderboardEntries(normalized, cleanLimit);

      return { ok: true, entries, source: "cloud" };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err), entries: [] };
    }
  }

  async function fetchRawLeaderboard({ grade = "all", unit = "all", mode = "all", sinceIso = null } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", entries: [] };
    }

    try {
      let query = client
        .from("leaderboard")
        .select("id, student_name, avatar, grade, unit, mode, score, accuracy, time_seconds, created_at");

      if (grade && grade !== "all") {
        query = query.eq("grade", String(grade));
      }
      if (unit && unit !== "all") {
        query = query.eq("unit", String(unit));
      }
      if (mode && mode !== "all") {
        query = query.eq("mode", String(mode));
      }
      if (sinceIso && String(sinceIso).trim()) {
        query = query.gte("created_at", String(sinceIso).trim());
      }

      const { data, error } = await query
        .order("score", { ascending: false })
        .order("time_seconds", { ascending: true })
        .order("created_at", { ascending: false })
        .limit(MAX_LEADERBOARD_QUERY);

      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error), entries: [] };
      }

      const entries = (Array.isArray(data) ? data : []).map((row) => ({
        id: row.id,
        student_name: String(row.student_name || "").trim() || "Ẩn danh",
        avatar: normalizeAvatar(row.avatar, "🎓"),
        grade: String(row.grade || ""),
        unit: String(row.unit || ""),
        mode: String(row.mode || ""),
        score: Math.round(Number(row.score) || 0),
        accuracy: Math.max(0, Math.min(100, Math.round(Number(row.accuracy) || 0))),
        time_seconds: Number.isFinite(Number(row.time_seconds)) ? Math.max(0, Math.round(Number(row.time_seconds))) : null,
        created_at: row.created_at || null
      }));

      return { ok: true, entries, source: "cloud" };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err), entries: [] };
    }
  }

  async function verifyTeacherPin(pin) {
    const cleanPin = String(pin || "").trim();
    if (!cleanPin) {
      return { ok: false, invalidPin: true, error: "Vui lòng nhập mã PIN." };
    }
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }
    try {
      const { data, error } = await client.rpc("verify_teacher_pin", { p_pin: cleanPin });
      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error) };
      }
      if (data === true) {
        setSessionTeacherPin(cleanPin);
        return { ok: true };
      }
      return { ok: false, invalidPin: true, error: "Mã PIN không đúng." };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function deleteLeaderboardEntry(id, pinOverride = null) {
    return deleteLeaderboardEntries([id], pinOverride);
  }

  async function deleteLeaderboardEntries(ids, pinOverride = null) {
    const rawIds = Array.from(
      new Set(
        (Array.isArray(ids) ? ids : [])
          .map((item) => unwrapRawId(item))
          .filter((item) => item != null && item !== "")
          .map((item) => String(item))
      )
    );

    if (rawIds.length === 0) {
      return { ok: true, deletedCount: 0 };
    }

    const activePin = String(pinOverride || getSessionTeacherPin() || "").trim();
    if (!activePin) {
      return { ok: false, reason: "auth_required", error: "Cần xác thực mã PIN Giáo viên." };
    }

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    try {
      const chunkSize = 100;
      for (let i = 0; i < rawIds.length; i += chunkSize) {
        const chunk = rawIds.slice(i, i + chunkSize);
        const { error } = await client.rpc("delete_leaderboard_entries_secure", {
          p_pin: activePin,
          p_ids: chunk
        });
        if (error) {
          const msg = String(error.message || error);
          if (/invalid teacher pin/i.test(msg)) {
            clearSessionTeacherPin();
            return { ok: false, reason: "invalid_pin", error: msg };
          }
          return { ok: false, reason: classifyError(error), error: msg };
        }
      }
      removeLocalLeaderboardIds([...(Array.isArray(ids) ? ids : []), ...rawIds]);
      return { ok: true, deletedCount: rawIds.length };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function clearLeaderboard({ grade = null, unit = null, mode = null, pin = null } = {}) {
    const activePin = String(pin || getSessionTeacherPin() || "").trim();
    if (!activePin) {
      return { ok: false, reason: "auth_required", error: "Cần xác thực mã PIN Giáo viên." };
    }

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    const rawGrade = grade == null ? "" : String(grade).trim();
    const isAllGrade = !rawGrade || rawGrade.toLowerCase() === "all";
    const numGrade = isAllGrade ? null : Number(rawGrade);
    const pGrade = numGrade !== null && !Number.isNaN(numGrade) ? numGrade : null;

    const rawUnit = unit == null ? "" : String(unit).trim();
    const pUnit = !rawUnit || rawUnit.toLowerCase() === "all" ? null : rawUnit;

    const rawMode = mode == null ? "" : String(mode).trim();
    const pMode = !rawMode || rawMode.toLowerCase() === "all" ? null : rawMode;

    try {
      const { error } = await client.rpc("clear_leaderboard_secure", {
        p_pin: activePin,
        p_grade: pGrade,
        p_unit: pUnit,
        p_mode: pMode
      });
      if (error) {
        const msg = String(error.message || error);
        if (/invalid teacher pin/i.test(msg)) {
          clearSessionTeacherPin();
          return { ok: false, reason: "invalid_pin", error: msg };
        }
        return { ok: false, reason: classifyError(error), error: msg };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function upsertStudentStreak({
    student_name,
    grade,
    class_name,
    avatar,
    current_streak,
    best_streak,
    last_active_date
  }) {
    const cleanName = normalizeStudentNameDisplay(student_name).slice(0, 60);
    if (!cleanName) return { ok: true, skipped: true };

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    const cleanClass = String(class_name || "").trim().slice(0, 40) || null;
    const payload = {
      student_name: cleanName,
      grade: String(grade || ""),
      class_name: cleanClass,
      avatar: normalizeAvatar(avatar, "🦁"),
      current_streak: Math.max(0, Math.round(Number(current_streak) || 0)),
      best_streak: Math.max(0, Math.round(Number(best_streak) || 0)),
      last_active_date: String(last_active_date || "")
    };

    try {
      const { error } = await client
        .from("student_streaks")
        .upsert([payload], { onConflict: "student_name,grade" });
      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function fetchStudentStreaks({ grade = "all", limit = 200 } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", entries: [] };
    }

    try {
      let query = client
        .from("student_streaks")
        .select("student_name, grade, class_name, avatar, current_streak, best_streak, last_active_date");
      if (grade && grade !== "all") {
        query = query.eq("grade", String(grade));
      }
      const { data, error } = await query
        .order("current_streak", { ascending: false })
        .order("best_streak", { ascending: false })
        .order("last_active_date", { ascending: false })
        .limit(limit);

      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error), entries: [] };
      }

      const entries = (Array.isArray(data) ? data : []).map((row) => ({
        name: normalizeStudentNameDisplay(row.student_name) || "Ẩn danh",
        grade: String(row.grade || ""),
        class_name: String(row.class_name || "").trim() || null,
        avatar: normalizeAvatar(row.avatar, "🎓"),
        current_streak: Math.max(0, Math.round(Number(row.current_streak) || 0)),
        best_streak: Math.max(0, Math.round(Number(row.best_streak) || 0)),
        last_active_date: String(row.last_active_date || "")
      }));

      return { ok: true, entries, source: "cloud" };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err), entries: [] };
    }
  }

  async function fetchStudentStreakSingle({ student_name, grade } = {}) {
    const cleanName = normalizeStudentNameDisplay(student_name).slice(0, 60);
    const cleanGrade = String(grade || "").trim();
    const targetKey = normalizeVietnameseKey(cleanName);
    if (!targetKey || !cleanGrade) {
      return { ok: true, entry: null };
    }

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", entry: null };
    }

    try {
      const { data, error } = await client
        .from("student_streaks")
        .select("student_name, grade, class_name, avatar, current_streak, best_streak, last_active_date")
        .eq("grade", cleanGrade)
        .order("current_streak", { ascending: false })
        .order("best_streak", { ascending: false })
        .limit(200);

      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error), entry: null };
      }

      const matches = (Array.isArray(data) ? data : []).filter(
        (r) => normalizeVietnameseKey(r.student_name) === targetKey
      );
      if (matches.length === 0) {
        return { ok: true, entry: null };
      }

      // Ưu tiên bản ghi có tên có dấu đẹp nhất & chuỗi cao nhất
      const row = matches[0];
      let bestName = normalizeStudentNameDisplay(row.student_name) || cleanName;
      matches.forEach((m) => {
        const cand = normalizeStudentNameDisplay(m.student_name);
        if (countVietnameseDiacritics(cand) > countVietnameseDiacritics(bestName)) {
          bestName = cand;
        }
      });

      return {
        ok: true,
        entry: {
          name: bestName,
          grade: String(row.grade || cleanGrade),
          class_name: String(row.class_name || "").trim() || null,
          avatar: normalizeAvatar(row.avatar, "🎓"),
          current_streak: Math.max(0, Math.round(Number(row.current_streak) || 0)),
          best_streak: Math.max(0, Math.round(Number(row.best_streak) || 0)),
          last_active_date: String(row.last_active_date || "")
        },
        source: "cloud"
      };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err), entry: null };
    }
  }

  async function pushRecordToGoogleSheets(record) {
    if (!GOOGLE_SHEETS_WEBHOOK_URL || !record) {
      return { ok: false, error: "Thiếu cấu hình Webhook Google Sheets." };
    }
    try {
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record)
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message || String(err) };
    }
  }

  async function syncRowsToGoogleSheets(rows) {
    const cleanRows = Array.isArray(rows) ? rows.filter(Boolean) : [];
    if (!GOOGLE_SHEETS_WEBHOOK_URL) {
      return { ok: false, error: "Thiếu cấu hình Webhook Google Sheets." };
    }
    if (cleanRows.length === 0) {
      return { ok: true, count: 0 };
    }
    try {
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ rows: cleanRows })
      });
      return { ok: true, count: cleanRows.length };
    } catch (err) {
      return { ok: false, error: err?.message || String(err) };
    }
  }

  window.VGASupabase = {
    isAvailable,
    getConfig,
    classifyError,
    statusLabel,
    normalizeStudentName: normalizeStudentNameDisplay,
    normalizeStudentNameDisplay,
    normalizeStudentNameKey,
    normalizeVietnameseKey,
    getSessionTeacherPin,
    setSessionTeacherPin,
    clearSessionTeacherPin,
    verifyTeacherPin,
    compareLeaderboardEntries,
    dedupeLeaderboardEntries,
    submitLeaderboardEntry,
    fetchLeaderboard,
    fetchRawLeaderboard,
    deleteLeaderboardEntry,
    deleteLeaderboardEntries,
    clearLeaderboard,
    GOOGLE_SHEETS_WEBHOOK_URL,
    normalizeAvatar,
    formatDateTimeVN,
    pushRecordToGoogleSheets,
    syncRowsToGoogleSheets,
    upsertStudentStreak,
    fetchStudentStreaks,
    fetchStudentStreakSingle
  };
})();
