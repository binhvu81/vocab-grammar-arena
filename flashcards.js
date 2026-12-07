/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v5.2 — ÔN TẬP TRƯỚC GIỜ G (FLASHCARDS ẢNH THẬT / THẺ CHỮ TẬP TRUNG + NEURAL MP3)
 * Hệ thống Luyện tập Độc quyền — Tiếng Anh cùng thầy Bình
 * ============================================================================
 */
(() => {
  "use strict";

  let ctx = null;
  let cards = [];
  let currentIndex = 0;
  let isFlipped = false;
  let currentGrade = "";
  let currentUnit = null;
  let eventsBound = false;

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  function buildEmojiFallbackSvg(emoji) {
    const glyph = String(emoji || "📘").trim() || "📘";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#eef2ff"/><text x="50%" y="54%" dominant-baseline="central" text-anchor="middle" font-size="68">${glyph}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function buildCardsFromUnit(unit) {
    const vocab = Array.isArray(unit?.vocab) ? unit.vocab : [];
    const sentences = Array.isArray(unit?.sentences) ? unit.sentences : [];

    return vocab.map((v, idx) => {
      const ex = String(v.example || "").trim();
      const matchedSentence =
        sentences.find((s) => String(s.sentence || "").trim() === ex) ||
        sentences[idx] ||
        null;
      return {
        id: v.id || `fc-${idx + 1}`,
        word: v.word,
        phonetic: v.phonetic || "",
        meaning: v.meaning,
        example: ex,
        exampleVi: matchedSentence ? matchedSentence.meaning : "",
        visual: v.visual || "📘",
        image: v.image || "",
        audio: v.audio || "",
        visualDirect: Boolean(v.visualDirect)
      };
    });
  }

  function speakCurrentWord({ immediate = true } = {}) {
    const card = cards[currentIndex];
    if (!card || !ctx?.speech) return;
    ctx.speech.speak(card.word, {
      audioUrl: card.audio || "",
      userInitiated: true,
      immediate
    });
  }

  function applyCardImage(imgEl, card) {
    if (!imgEl || !card) return;
    const fallbackSrc = buildEmojiFallbackSvg(card.visual);
    imgEl.dataset.fallbackApplied = "";
    imgEl.onerror = () => {
      if (imgEl.dataset.fallbackApplied === "1") return;
      imgEl.dataset.fallbackApplied = "1";
      imgEl.src = fallbackSrc;
    };
    imgEl.alt = card.word || "Từ vựng minh họa";
    imgEl.src = card.image || fallbackSrc;
  }

  function renderCard({ autoSpeak = false } = {}) {
    const card = cards[currentIndex];
    if (!card) return;

    const cardInner = getEl("fc-card-inner");
    const frontFace = getEl("fc-front-face");
    const photoWrap = getEl("fc-photo-wrap");
    const imgEl = getEl("fc-image");
    const wordEl = getEl("fc-word");
    const phonEl = getEl("fc-phonetic");
    const meaningEl = getEl("fc-meaning");
    const exEl = getEl("fc-example");
    const exViEl = getEl("fc-example-vi");
    const progressEl = getEl("fc-progress-text");
    const progressBar = getEl("fc-progress-bar");
    const prevBtn = getEl("btn-fc-prev");
    const nextBtn = getEl("btn-fc-next");

    const hasImage = Boolean(String(card.image || "").trim());

    if (cardInner) cardInner.classList.toggle("is-flipped", isFlipped);
    if (frontFace) frontFace.classList.toggle("fc-typography-mode", !hasImage);
    if (photoWrap) photoWrap.classList.toggle("hidden", !hasImage);

    if (hasImage) {
      applyCardImage(imgEl, card);
    } else if (imgEl) {
      imgEl.onerror = null;
      imgEl.dataset.fallbackApplied = "";
      imgEl.removeAttribute("src");
      imgEl.alt = "";
    }

    if (wordEl) {
      wordEl.textContent = card.word;
      wordEl.className = hasImage
        ? "text-2xl sm:text-4xl font-black text-slate-900 break-words leading-tight text-balance"
        : "text-3xl sm:text-4xl font-black text-slate-900 break-words leading-tight text-balance";
    }
    if (phonEl) {
      phonEl.textContent = card.phonetic || "";
      phonEl.classList.toggle("hidden", !card.phonetic);
    }
    if (meaningEl) meaningEl.textContent = card.meaning;
    if (exEl) exEl.textContent = card.example ? `"${card.example}"` : "(Chưa có câu ví dụ)";
    if (exViEl) {
      exViEl.textContent = card.exampleVi || "";
      exViEl.classList.toggle("hidden", !card.exampleVi);
    }
    if (progressEl) progressEl.textContent = `Thẻ ${currentIndex + 1} / ${cards.length}`;
    if (progressBar) {
      const pct = cards.length > 0 ? Math.round(((currentIndex + 1) / cards.length) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= cards.length - 1;

    if (autoSpeak && !isFlipped) {
      speakCurrentWord({ immediate: true });
    }
  }

  function goToCard(nextIdx) {
    if (nextIdx < 0 || nextIdx >= cards.length) return;
    currentIndex = nextIdx;
    isFlipped = false;
    if (ctx?.sound) ctx.sound.playClick();
    renderCard({ autoSpeak: true });
  }

  function flipCard() {
    if (!cards.length) return;
    isFlipped = !isFlipped;
    if (ctx?.sound) ctx.sound.playClick();
    const cardInner = getEl("fc-card-inner");
    if (cardInner) cardInner.classList.toggle("is-flipped", isFlipped);
    if (!isFlipped) {
      speakCurrentWord({ immediate: true });
    }
  }

  function bindEventsOnce() {
    if (eventsBound) return;
    eventsBound = true;

    const modal = getEl("modal-flashcards");
    const closeBtn = getEl("btn-close-flashcards");
    const sceneEl = modal ? modal.querySelector(".fc-scene") : null;
    const cardInner = getEl("fc-card-inner");
    const speakWordBtn = getEl("btn-fc-speak-word");
    const prevBtn = getEl("btn-fc-prev");
    const nextBtn = getEl("btn-fc-next");
    const flipBtn = getEl("btn-fc-flip");
    const shuffleBtn = getEl("btn-fc-shuffle");
    const startArenaBtn = getEl("btn-fc-start-arena");

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) close();
      });
    }

    if (cardInner) {
      cardInner.addEventListener("click", (e) => {
        if (e.target.closest("#btn-fc-speak-word") || e.target.closest("button")) return;
        flipCard();
      });
    }

    if (speakWordBtn) {
      speakWordBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        speakCurrentWord({ immediate: true });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevBtn.blur();
        goToCard(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextBtn.blur();
        goToCard(currentIndex + 1);
      });
    }

    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        flipBtn.blur();
        flipCard();
      });
    }

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        shuffleBtn.blur();
        cards = shuffleArray(cards);
        currentIndex = 0;
        isFlipped = false;
        if (ctx?.sound) ctx.sound.playClick();
        renderCard({ autoSpeak: true });
      });
    }

    if (startArenaBtn) {
      startArenaBtn.addEventListener("click", () => {
        close();
        if (typeof ctx?.onStartFromFlashcards === "function") {
          ctx.onStartFromFlashcards();
        }
      });
    }

    // Hỗ trợ vuốt trái / phải trên điện thoại để chuyển thẻ và tự đọc từ mới
    if (sceneEl) {
      let touchStartX = 0;
      let touchStartY = 0;
      sceneEl.addEventListener(
        "touchstart",
        (e) => {
          const t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          touchStartX = t.clientX;
          touchStartY = t.clientY;
        },
        { passive: true }
      );
      sceneEl.addEventListener(
        "touchend",
        (e) => {
          const t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          const dx = t.clientX - touchStartX;
          const dy = t.clientY - touchStartY;
          if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
            if (dx < 0 && currentIndex < cards.length - 1) {
              goToCard(currentIndex + 1);
            } else if (dx > 0 && currentIndex > 0) {
              goToCard(currentIndex - 1);
            }
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        speakCurrentWord({ immediate: true });
        return;
      }
      if (e.key === "Enter") {
        if (document.activeElement === startArenaBtn) return;
        e.preventDefault();
        e.stopPropagation();
        flipCard();
        return;
      }
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        e.preventDefault();
        goToCard(currentIndex - 1);
      } else if (e.key === "ArrowRight" && currentIndex < cards.length - 1) {
        e.preventDefault();
        goToCard(currentIndex + 1);
      }
    });
  }

  function init(options) {
    ctx = options || {};
    bindEventsOnce();
  }

  function open(unit, grade) {
    bindEventsOnce();
    const list = buildCardsFromUnit(unit);
    if (list.length === 0) {
      if (ctx?.showToast) ctx.showToast("Unit này chưa có từ vựng để ôn tập Flashcard!");
      return;
    }

    currentUnit = unit;
    currentGrade = grade;
    cards = list;
    currentIndex = 0;
    isFlipped = false;

    const metaEl = getEl("fc-unit-meta");
    if (metaEl) {
      metaEl.textContent = `Khối ${currentGrade} • ${currentUnit.title} (${cards.length} từ vựng)`;
    }

    const modal = getEl("modal-flashcards");
    if (modal) {
      modal.classList.remove("hidden");
      if (typeof ctx?.renderIcons === "function") ctx.renderIcons(modal);
    }

    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }

    renderCard({ autoSpeak: true });
  }

  function close() {
    if (ctx?.speech) ctx.speech.stop();
    const modal = getEl("modal-flashcards");
    if (modal) modal.classList.add("hidden");
  }

  function isOpen() {
    const modal = getEl("modal-flashcards");
    return Boolean(modal && !modal.classList.contains("hidden"));
  }

  window.VGAFlashcards = {
    init,
    open,
    close,
    isOpen
  };
})();
