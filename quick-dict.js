(function (global) {
  "use strict";

  const DICT_CACHE_KEY = "vga_dict_cache_v1";
  const MAX_CACHE_ENTRIES = 300;
  const ALLOWED_CONTAINERS = [
    "#rd-passage-content",
    "#rd-questions-list",
    "#gp-items-list",
    "#arena-stage",
    "#ls-transcript-box"
  ];

  const cfg = {
    getGrade: () => "6",
    getCurrentScreen: () => "lobby",
    getActiveGameMode: () => "",
    isListeningExamLocked: () => {
      if (typeof document === "undefined") return false;
      const badge = document.getElementById("ls-exam-badge");
      return Boolean(badge && !badge.classList.contains("hidden"));
    },
    speak: null,
    onSaveToSrs: null,
    showToast: null
  };

  let tapModeEnabled = false;
  let popupEl = null;
  let currentEntry = null;
  let initialized = false;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeLookupToken(raw) {
    return String(raw || "")
      .replace(/[’‘`´]/g, "'")
      .replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "")
      .trim()
      .toLowerCase();
  }

  function getCandidateStems(word) {
    const w = normalizeLookupToken(word);
    if (!w) return [];
    const set = new Set([w]);
    if (w.endsWith("ies") && w.length > 4) set.add(w.slice(0, -3) + "y");
    if (w.endsWith("es") && w.length > 3) set.add(w.slice(0, -2));
    if (w.endsWith("s") && w.length > 2) set.add(w.slice(0, -1));
    if (w.endsWith("ied") && w.length > 4) set.add(w.slice(0, -3) + "y");
    if (w.endsWith("ed") && w.length > 3) {
      set.add(w.slice(0, -2));
      set.add(w.slice(0, -1));
      if (w.length > 4 && w[w.length - 3] === w[w.length - 4]) set.add(w.slice(0, -3));
    }
    if (w.endsWith("ing") && w.length > 4) {
      const base = w.slice(0, -3);
      set.add(base);
      set.add(base + "e");
      if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) {
        set.add(base.slice(0, -1));
      }
    }
    return Array.from(set);
  }

  function isBlockedContext(targetEl) {
    const screen = String(cfg.getCurrentScreen ? cfg.getCurrentScreen() : "");
    if (screen === "mock-exam") return true;
    if (targetEl && typeof targetEl.closest === "function" && targetEl.closest("#screen-mock-exam")) {
      return true;
    }
    if (screen === "listening" && cfg.isListeningExamLocked && cfg.isListeningExamLocked()) {
      return true;
    }
    if (screen === "arena") {
      const mode = String(cfg.getActiveGameMode ? cfg.getActiveGameMode() : "");
      if (mode === "speed-match" || mode === "audio-spelling") return true;
    }
    return false;
  }

  function isInsideAllowedContainer(targetEl) {
    if (!targetEl || typeof targetEl.closest !== "function") return false;
    // Không kích hoạt tra từ khi chạm vào nút bấm, ô nhập liệu hoặc liên kết (tránh xung đột nút A/B/C/D)
    if (targetEl.closest("input, textarea, select, button, a, label")) return false;
    return ALLOWED_CONTAINERS.some((sel) => Boolean(targetEl.closest(sel)));
  }

  function readDictCache() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(DICT_CACHE_KEY) : null;
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeDictCache(wordKey, entry) {
    try {
      if (!global.localStorage || !wordKey) return;
      const cache = readDictCache();
      cache[wordKey] = {
        word: entry.word,
        meaning: entry.meaning,
        ipa: entry.ipa || "",
        ts: Date.now()
      };
      const keys = Object.keys(cache);
      if (keys.length > MAX_CACHE_ENTRIES) {
        keys
          .sort((a, b) => (cache[a]?.ts || 0) - (cache[b]?.ts || 0))
          .slice(0, keys.length - MAX_CACHE_ENTRIES)
          .forEach((k) => delete cache[k]);
      }
      global.localStorage.setItem(DICT_CACHE_KEY, JSON.stringify(cache));
    } catch {
      // ignore storage quota errors
    }
  }

  function lookupLocal(rawWord, grade) {
    const stems = getCandidateStems(rawWord);
    if (!stems.length) return null;
    const gStr = String(grade || (cfg.getGrade ? cfg.getGrade() : "6"));
    const gradesObj = global.APP_DATA?.grades || {};
    const gradeOrder = [gStr, ...Object.keys(gradesObj).filter((k) => k !== gStr)];

    for (const g of gradeOrder) {
      const units = Array.isArray(gradesObj[g]?.units) ? gradesObj[g].units : [];
      for (const u of units) {
        const vocab = Array.isArray(u?.vocab) ? u.vocab : [];
        for (const v of vocab) {
          const vWord = normalizeLookupToken(v.word || "");
          if (!vWord) continue;
          if (stems.includes(vWord)) {
            return {
              word: v.word,
              ipa: v.ipa || v.phonetic || "",
              meaning: v.meaning || v.vi || "",
              audio: v.audio || "",
              source: "sgk",
              grade: g,
              raw: v
            };
          }
        }
      }
    }
    return null;
  }

  async function lookupWord(rawWord, grade, targetEl) {
    if (isBlockedContext(targetEl)) return null;
    const token = normalizeLookupToken(rawWord);
    if (!token || token.length < 2) return null;

    // Tier 1: Local SGK vocab (0ms offline)
    const localHit = lookupLocal(token, grade);
    if (localHit) return localHit;

    // Tier 2a: LocalStorage cache
    const cache = readDictCache();
    if (cache[token] && cache[token].meaning) {
      return {
        word: cache[token].word || token,
        ipa: cache[token].ipa || "",
        meaning: cache[token].meaning,
        audio: "",
        source: "cache",
        raw: { id: `dict:${token}`, word: token, meaning: cache[token].meaning, ipa: cache[token].ipa || "" }
      };
    }

    // Tier 2b: Online Google Translate endpoint
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return { word: token, error: "Cần kết nối mạng để tra từ ngoài SGK", source: "offline" };
    }

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(token)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const translated = Array.isArray(data?.[0])
        ? data[0].map((part) => (Array.isArray(part) ? part[0] : "")).join("").trim()
        : "";
      if (!translated) {
        return { word: token, error: "Không tìm thấy nghĩa cho từ này", source: "online" };
      }
      const entry = {
        word: token,
        ipa: "",
        meaning: translated,
        audio: "",
        source: "online",
        raw: { id: `dict:${token}`, word: token, meaning: translated, ipa: "" }
      };
      writeDictCache(token, entry);
      return entry;
    } catch {
      return { word: token, error: "Cần kết nối mạng để tra từ ngoài SGK", source: "offline" };
    }
  }

  function extractWordAtPoint(clientX, clientY) {
    if (typeof document === "undefined") return "";
    let range = null;
    if (typeof document.caretRangeFromPoint === "function") {
      range = document.caretRangeFromPoint(clientX, clientY);
    } else if (typeof document.caretPositionFromPoint === "function") {
      const pos = document.caretPositionFromPoint(clientX, clientY);
      if (pos && pos.offsetNode) {
        range = document.createRange();
        range.setStart(pos.offsetNode, pos.offset);
      }
    }
    if (!range || !range.startContainer || range.startContainer.nodeType !== 3) return "";
    const text = range.startContainer.textContent || "";
    const offset = range.startOffset;
    let start = offset;
    let end = offset;
    while (start > 0 && /[A-Za-z'-]/.test(text[start - 1])) start--;
    while (end < text.length && /[A-Za-z'-]/.test(text[end])) end++;
    return normalizeLookupToken(text.slice(start, end));
  }

  function ensurePopupEl() {
    if (popupEl || typeof document === "undefined") return popupEl;
    const el = document.createElement("div");
    el.id = "vga-quick-dict-popup";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Tra từ nhanh");
    el.className =
      "hidden fixed z-[80] w-[min(320px,calc(100vw-24px))] rounded-2xl bg-white border-2 border-indigo-200 shadow-2xl p-3.5 space-y-2.5 text-slate-800";
    document.body.appendChild(el);
    popupEl = el;
    return el;
  }

  function closePopup() {
    if (popupEl) popupEl.classList.add("hidden");
    currentEntry = null;
  }

  function positionPopup(clientX, clientY) {
    const el = ensurePopupEl();
    if (!el) return;
    const vw = window.innerWidth || 390;
    const vh = window.innerHeight || 740;
    const width = Math.min(320, vw - 24);
    const estHeight = 155;
    let left = Math.max(12, Math.min(clientX - width / 2, vw - width - 12));
    let top = clientY + 18;
    if (top + estHeight > vh - 16) {
      top = Math.max(12, clientY - estHeight - 14);
    }
    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
  }

  function speakWord(entry) {
    if (!entry || !entry.word) return;
    if (typeof cfg.speak === "function") {
      cfg.speak(entry.word, entry.audio || "");
      return;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(entry.word);
        u.lang = "en-GB";
        window.speechSynthesis.speak(u);
      } catch {
        // ignore
      }
    }
  }

  function renderPopupContent(entry, loadingWord) {
    const el = ensurePopupEl();
    if (!el) return;

    if (loadingWord) {
      el.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="font-black text-base text-indigo-700">${escapeHtml(loadingWord)}</span>
          <button type="button" data-qd-close class="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 font-black text-xs">✕</button>
        </div>
        <div class="text-xs font-bold text-slate-500">Đang tra nghĩa...</div>`;
      return;
    }

    if (!entry) {
      closePopup();
      return;
    }

    currentEntry = entry;
    const badgeHtml =
      entry.source === "sgk"
        ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">SGK</span>`
        : entry.source === "cache" || entry.source === "online"
        ? `<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-black">Dịch nhanh</span>`
        : "";

    if (entry.error) {
      el.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="font-black text-base text-slate-900">${escapeHtml(entry.word)}</span>
          <button type="button" data-qd-close class="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 font-black text-xs">✕</button>
        </div>
        <div class="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-2">${escapeHtml(entry.error)}</div>`;
      return;
    }

    el.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="font-black text-base text-indigo-700 leading-tight">${escapeHtml(entry.word)}</span>
            ${badgeHtml}
          </div>
          ${entry.ipa ? `<div class="text-xs font-bold text-slate-500 mt-0.5">${escapeHtml(entry.ipa)}</div>` : ""}
        </div>
        <button type="button" data-qd-close aria-label="Đóng" class="shrink-0 w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-black text-xs">✕</button>
      </div>
      <div class="text-sm font-extrabold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 leading-snug">
        ${escapeHtml(entry.meaning)}
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-qd-speak class="btn-game px-3 py-2 min-h-[40px] rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-black text-xs">
          🔊 Nghe
        </button>
        <button type="button" data-qd-srs class="btn-game flex-1 px-3 py-2 min-h-[40px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white border-b-2 border-indigo-800 font-black text-xs">
          ➕ Lưu vào Ôn tập (SRS)
        </button>
      </div>`;
  }

  async function triggerLookupAt(word, clientX, clientY, targetEl) {
    if (isBlockedContext(targetEl)) return;
    const token = normalizeLookupToken(word);
    if (!token || token.length < 2) return;

    const el = ensurePopupEl();
    if (!el) return;
    positionPopup(clientX, clientY);
    el.classList.remove("hidden");
    renderPopupContent(null, token);

    const grade = cfg.getGrade ? cfg.getGrade() : "6";
    const entry = await lookupWord(token, grade, targetEl);
    if (!entry) {
      closePopup();
      return;
    }
    renderPopupContent(entry, null);
    positionPopup(clientX, clientY);
  }

  function syncTapModeButtonsUI() {
    if (typeof document === "undefined") return;
    ["rd-btn-tap-dict", "ls-btn-tap-dict"].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.textContent = tapModeEnabled ? "🔍 Đang bật: Chạm từ để tra" : "🔍 Chạm để tra từ";
      btn.className = `btn-game px-3 py-2 min-h-[44px] rounded-xl border-2 font-black text-xs shadow-sm transition ${
        tapModeEnabled
          ? "bg-indigo-600 text-white border-indigo-700"
          : "bg-white/95 hover:bg-indigo-50 text-indigo-700 border-indigo-200"
      }`;
    });
  }

  function setTapMode(enabled) {
    tapModeEnabled = Boolean(enabled);
    syncTapModeButtonsUI();
    if (!tapModeEnabled) closePopup();
  }

  function init(opts = {}) {
    Object.assign(cfg, opts);
    if (initialized || typeof document === "undefined") {
      syncTapModeButtonsUI();
      return;
    }
    initialized = true;

    // Desktop dblclick
    document.addEventListener("dblclick", (e) => {
      if (!isInsideAllowedContainer(e.target) || isBlockedContext(e.target)) return;
      const sel = window.getSelection ? String(window.getSelection().toString() || "").trim() : "";
      const word = normalizeLookupToken(sel) || extractWordAtPoint(e.clientX, e.clientY);
      if (word && word.length >= 2) {
        triggerLookupAt(word, e.clientX, e.clientY, e.target);
      }
    });

    // Mobile 1-tap mode + popup controls + outside click close
    document.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("#rd-btn-tap-dict, #ls-btn-tap-dict");
      if (toggleBtn) {
        setTapMode(!tapModeEnabled);
        if (tapModeEnabled && typeof cfg.showToast === "function") {
          cfg.showToast("🔍 Chạm vào bất kỳ từ tiếng Anh nào để tra nghĩa nhanh!");
        }
        return;
      }

      if (popupEl && !popupEl.classList.contains("hidden")) {
        if (e.target.closest("[data-qd-close]")) {
          closePopup();
          return;
        }
        if (e.target.closest("[data-qd-speak]")) {
          speakWord(currentEntry);
          return;
        }
        if (e.target.closest("[data-qd-srs]")) {
          if (currentEntry && typeof cfg.onSaveToSrs === "function") {
            const ok = cfg.onSaveToSrs(currentEntry);
            const btn = popupEl.querySelector("[data-qd-srs]");
            if (btn) {
              btn.textContent = ok ? "✅ Đã lưu vào SRS!" : "✅ Đã có trong SRS";
              btn.disabled = true;
            }
          }
          return;
        }
        if (!e.target.closest("#vga-quick-dict-popup")) {
          closePopup();
        }
      }

      if (tapModeEnabled && isInsideAllowedContainer(e.target) && !isBlockedContext(e.target)) {
        const word = extractWordAtPoint(e.clientX, e.clientY);
        if (word && word.length >= 2) {
          e.preventDefault();
          triggerLookupAt(word, e.clientX, e.clientY, e.target);
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePopup();
    });

    syncTapModeButtonsUI();
  }

  global.VGAQuickDict = {
    init,
    lookupLocal,
    lookupWord,
    isBlockedContext,
    setTapMode,
    closePopup,
    normalizeLookupToken
  };
})(typeof window !== "undefined" ? window : globalThis);
