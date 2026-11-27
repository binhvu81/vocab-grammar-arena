/* ============================================================================
 * Vocab & Grammar Arena — Supabase Cloud Sync Module (v3.3)
 * Thương hiệu: by Tiếng Anh cùng thầy Bình
 * Cung cấp window.VGASupabase cho đồng bộ Bảng xếp hạng & Thống kê Điểm yếu.
 * Tự động chuẩn hóa URL và dự phòng an toàn sang localStorage khi mất mạng.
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

  function normalizeLeaderboardRow(row, idx = 0, fallbackGrade = "") {
    const score = Math.round(Number(row.score) || 0);
    const accuracy = Math.max(0, Math.min(100, Math.round(Number(row.accuracy) || 0)));
    const parsedTime = Number(row.time_seconds);
    const durationSec = Number.isFinite(parsedTime) ? Math.max(0, Math.round(parsedTime)) : null;
    const createdAt = row.created_at ? Date.parse(row.created_at) || Date.now() : Date.now();

    return {
      id: row.id != null ? `sb-${row.id}` : `sb-${idx}-${createdAt}`,
      name: String(row.student_name || "Ẩn danh").trim() || "Ẩn danh",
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
        .limit(Math.max(cleanLimit * 5, 60));

      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error), entries: [] };
      }

      const normalized = (Array.isArray(data) ? data : []).map((row, idx) =>
        normalizeLeaderboardRow(row, idx, grade)
      );

      // Giữ kỷ lục tốt nhất của mỗi học sinh theo (tên, unit, mode)
      const bestByStudent = new Map();
      normalized.forEach((entry) => {
        const key = `${entry.name.toLowerCase()}::${entry.unitId}::${entry.mode}`;
        const prev = bestByStudent.get(key);
        if (!prev || compareLeaderboardEntries(entry, prev) < 0) {
          bestByStudent.set(key, entry);
        }
      });

      const entries = Array.from(bestByStudent.values())
        .sort(compareLeaderboardEntries)
        .slice(0, cleanLimit);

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

  async function recordMistakeAttempt({ grade, unit, mode, question_id, question_text, is_correct }) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    const payload = {
      grade: String(grade || ""),
      unit: String(unit || ""),
      mode: String(mode || ""),
      question_id: String(question_id || ""),
      question_text: String(question_text || "").trim().slice(0, 500),
      is_correct: Boolean(is_correct)
    };

    if (!payload.grade || !payload.unit || !payload.mode || !payload.question_id) {
      return { ok: false, reason: "invalid", error: "Thiếu dữ liệu câu hỏi." };
    }

    try {
      const { error } = await client.from("mistake_analytics").insert([payload]);
      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err) };
    }
  }

  async function fetchMistakeAnalytics({ grade = "all", unit = "all", mode = "all" } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", rows: [] };
    }

    const PAGE_SIZE = 1000;
    const MAX_PAGES = 5;
    const allRows = [];

    try {
      for (let page = 0; page < MAX_PAGES; page += 1) {
        const from = page * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;

        let query = client
          .from("mistake_analytics")
          .select("grade, unit, mode, question_id, question_text, is_correct");

        if (grade && grade !== "all") {
          query = query.eq("grade", String(grade));
        }
        if (unit && unit !== "all") {
          query = query.eq("unit", String(unit));
        }
        if (mode && mode !== "all") {
          query = query.eq("mode", String(mode));
        }

        const { data, error } = await query.range(from, to);
        if (error) {
          return { ok: false, reason: classifyError(error), error: error.message || String(error), rows: [] };
        }

        const chunk = Array.isArray(data) ? data : [];
        allRows.push(...chunk);
        if (chunk.length < PAGE_SIZE) {
          break;
        }
      }

      return { ok: true, rows: allRows, source: "cloud" };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err), rows: [] };
    }
  }

  async function clearMistakeAnalytics({ grade = "all", unit = "all", mode = "all" } = {}) {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    try {
      let query = client.from("mistake_analytics").delete();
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

  async function fetchTeacherPin() {
    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng.", pin: null };
    }

    try {
      const { data, error } = await client
        .from("app_settings")
        .select("value")
        .eq("key", "teacher_pin")
        .maybeSingle();

      if (error) {
        return { ok: false, reason: classifyError(error), error: error.message || String(error), pin: null };
      }

      const rawPin = data && data.value != null ? String(data.value).trim() : "";
      return { ok: true, pin: rawPin || null };
    } catch (err) {
      return { ok: false, reason: classifyError(err), error: err?.message || String(err), pin: null };
    }
  }

  async function upsertTeacherPin(newPin) {
    const cleanPin = String(newPin || "").trim();
    if (!cleanPin) {
      return { ok: false, reason: "invalid", error: "Mã PIN không hợp lệ." };
    }

    const client = getClient();
    if (!client) {
      return { ok: false, reason: "unavailable", error: "Supabase SDK chưa sẵn sàng." };
    }

    try {
      const { error } = await client.from("app_settings").upsert(
        [
          {
            key: "teacher_pin",
            value: cleanPin,
            updated_at: new Date().toISOString()
          }
        ],
        { onConflict: "key" }
      );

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
    submitLeaderboardEntry,
    fetchLeaderboard,
    clearLeaderboard,
    recordMistakeAttempt,
    fetchMistakeAnalytics,
    clearMistakeAnalytics,
    fetchTeacherPin,
    upsertTeacherPin
  };
})();
