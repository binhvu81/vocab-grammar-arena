/**
 * ============================================================================
 * VOCAB & GRAMMAR ARENA v3.1 — ÔN TẬP TRƯỚC GIỜ G (FLASHCARDS KHÔNG GIỚI HẠN)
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
        exampleVi: matchedSentence ? matchedSentence.meaning : ""
      };
    });
  }

  function renderCard() {
    const card = cards[currentIndex];
    if (!card) return;

    const cardInner = getEl("fc-card-inner");
    const wordEl = getEl("fc-word");
    const phonEl = getEl("fc-phonetic");
    const meaningEl = getEl("fc-meaning");
    const exEl = getEl("fc-example");
    const exViEl = getEl("fc-example-vi");
    const progressEl = getEl("fc-progress-text");
    const progressBar = getEl("fc-progress-bar");
    const prevBtn = getEl("btn-fc-prev");
    const nextBtn = getEl("btn-fc-next");

    if (cardInner) cardInner.classList.toggle("is-flipped", isFlipped);
    if (wordEl) wordEl.textContent = card.word;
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
  }

  function flipCard() {
    if (!cards.length) return;
    isFlipped = !isFlipped;
    if (ctx?.sound) ctx.sound.playClick();
    const cardInner = getEl("fc-card-inner");
    if (cardInner) cardInner.classList.toggle("is-flipped", isFlipped);
  }

  function speakCurrentSide(userInitiated = true) {
    const card = cards[currentIndex];
    if (!card || !ctx?.speech) return;
    const text = isFlipped && card.example ? card.example : card.word;
    ctx.speech.speak(text, { userInitiated });
  }

  function bindEventsOnce() {
    if (eventsBound) return;
    eventsBound = true;

    const modal = getEl("modal-flashcards");
    const closeBtn = getEl("btn-close-flashcards");
    const cardInner = getEl("fc-card-inner");
    const speakWordBtn = getEl("btn-fc-speak-word");
    const speakExBtn = getEl("btn-fc-speak-example");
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
        if (e.target.closest("button")) return;
        flipCard();
      });
    }

    if (speakWordBtn) {
      speakWordBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const card = cards[currentIndex];
        if (card && ctx?.speech) ctx.speech.speak(card.word, { userInitiated: true });
      });
    }

    if (speakExBtn) {
      speakExBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const card = cards[currentIndex];
        if (card && ctx?.speech) ctx.speech.speak(card.example || card.word, { userInitiated: true });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevBtn.blur();
        if (currentIndex <= 0) return;
        currentIndex -= 1;
        isFlipped = false;
        if (ctx?.sound) ctx.sound.playClick();
        renderCard();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextBtn.blur();
        if (currentIndex >= cards.length - 1) return;
        currentIndex += 1;
        isFlipped = false;
        if (ctx?.sound) ctx.sound.playClick();
        renderCard();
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
        renderCard();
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
        speakCurrentSide(true);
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
        currentIndex -= 1;
        isFlipped = false;
        if (ctx?.sound) ctx.sound.playClick();
        renderCard();
      } else if (e.key === "ArrowRight" && currentIndex < cards.length - 1) {
        e.preventDefault();
        currentIndex += 1;
        isFlipped = false;
        if (ctx?.sound) ctx.sound.playClick();
        renderCard();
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

    renderCard();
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
