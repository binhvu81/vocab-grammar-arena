/* ============================================================================
 * Vocab & Grammar Arena — Supabase Cloud Sync Module (v4.1)
 * Thương hiệu: by Tiếng Anh cùng thầy Bình
 * Cung cấp window.VGASupabase cho đồng bộ Bảng xếp hạng (leaderboard).
 * Tự động chuẩn hóa tên học sinh, lọc điểm cao nhất và dự phòng localStorage.
 * ========================================================================== */
(function initVGASupabase() {
  "use strict";

  const RAW_SUPABASE_URL = "https://xhyisqbcgbovwuppttwy.supabase.co/rest/v1/";
  const SUPABASE_URL = RAW_SUPABASE_URL.replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "");
  const SUPABASE_ANON_KEY = "sb_publishable_33HILVxE_MNvszVv9NQf5Q_6_8GJcLP";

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

  function normalizeStudentNameDisplay(name) {
    return String(name || "").trim().replace(/\s+/g, " ");
  }

  function normalizeStudentNameKey(name) {
    return normalizeStudentNameDisplay(name).toLowerCase();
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
      name: displayName,
      grade: String(row.grade || fallbackGrade || ""),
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

  function dedupeLeaderboardEntries(entries, limit = 10) {
    const cleanLimit = Math.max(1, Math.min(50, Number(limit) || 10));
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
        score: Math.round(Number(rawEntry.score) || 0),
        accuracy: Math.max(0, Math.min(100, Math.round(Number(rawEntry.accuracy) || 0))),
        durationSec: Number.isFinite(parsedDuration) ? Math.max(0, Math.round(parsedDuration)) : null
      };

      const prev = bestByStudent.get(nameKey);
      if (!prev || compareLeaderboardEntries(normalized, prev) < 0) {
        bestByStudent.set(nameKey, normalized);
      }
    });

    return Array.from(bestByStudent.values())
      .sort(compareLeaderboardEntries)
      .slice(0, cleanLimit);
  }

  async function submitLeaderboardEntry({ student_name, grade, unit, mode, score, accuracy, time_seconds }) {
    const cleanName = String(student_name || "").trim().replace(/\s+/g, " ").slice(0, 60);
    const cleanScore = Math.round(Number(score) || 0);
    if (!cleanName || cleanScore <= 0) {
      return { ok: true, skipped: true };
    }

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    const payload = {
      student_name: cleanName,
      grade: String(grade || ""),
      unit: String(unit || ""),
      mode: String(mode || ""),
      score: cleanScore,
      accuracy: Math.max(0, Math.min(100, Math.round(Number(accuracy) || 0))),
      time_seconds: Math.max(0, Math.round(Number(time_seconds) || 0))
    };

    try {
      const { error } = await client.from("leaderboard").insert([payload]);
      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function fetchLeaderboard({ grade, unit = "all", mode = "all", limit = 10 } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", entries: [] };
    }

    const cleanLimit = Math.max(1, Math.min(50, Number(limit) || 10));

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

      const { data, error } = await query
        .order("score", { ascending: false })
        .order("time_seconds", { ascending: true })
        .limit(Math.max(cleanLimit * 30, 300));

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

  async function clearLeaderboard({ grade = "all", unit = "all", mode = "all" } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    try {
      let query = client.from("leaderboard").delete();
      let hasFilter = false;

      if (grade && grade !== "all") {
        query = query.eq("grade", String(grade));
        hasFilter = true;
      }
      if (unit && unit !== "all") {
        query = query.eq("unit", String(unit));
        hasFilter = true;
      }
      if (mode && mode !== "all") {
        query = query.eq("mode", String(mode));
        hasFilter = true;
      }
      if (!hasFilter) {
        query = query.neq("mode", "__never_match__");
      }

      const { error } = await query;
      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  window.VGASupabase = {
    isAvailable,
    getConfig,
    classifyError,
    statusLabel,
    normalizeStudentNameKey,
    dedupeLeaderboardEntries,
    submitLeaderboardEntry,
    fetchLeaderboard,
    clearLeaderboard
  };
})();
