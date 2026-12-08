/**
 * ============================================================================
 * LUYỆN TẬP TIẾNG ANH CÙNG THẦY BÌNH v6.4 — FLASHCARD ACTIVE RECALL + NEURAL MP3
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
  let initialCardCount = 0;
  let interactedCardIds = new Set();
  let completionFired = false;

  function checkAndFireCompletion() {
    if (completionFired || initialCardCount <= 0 || !currentUnit) return;
    const threshold = Math.min(10, initialCardCount);
    if (currentIndex >= initialCardCount - 1 || interactedCardIds.size >= threshold) {
      completionFired = true;
      if (typeof ctx?.onComplete === "function") {
        ctx.onComplete(currentUnit, currentGrade);
      }
    }
  }

  function markCardInteracted(card) {
    if (card && card.id) {
      interactedCardIds.add(String(card.id));
    }
    checkAndFireCompletion();
  }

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
        raw: v,
        _requeueCount: 0,
        word: v.word,
        phonetic: v.phonetic || "",
        meaning: v.meaning,
        example: ex,
        exampleVi: matchedSentence ? matchedSentence.meaning : "",
        audio: v.audio || ""
      };
    });
  }

  function updateRatingBarVisibility() {
    const bar = getEl("fc-rating-bar");
    if (bar) {
      bar.classList.toggle("hidden", !isFlipped);
    }
  }

  function setSpeakingUI(isSpeaking) {
    const btn = getEl("btn-fc-speak-word");
    const icon = getEl("fc-speak-icon");
    const badge = getEl("fc-speaking-badge");
    if (btn) btn.classList.toggle("is-speaking", Boolean(isSpeaking));
    if (icon) icon.classList.toggle("speaking-pulse", Boolean(isSpeaking));
    if (badge) badge.classList.toggle("hidden", !isSpeaking);
  }

  function speakCurrentWord({ immediate = true } = {}) {
    const card = cards[currentIndex];
    if (!card || !ctx?.speech) return;
    ctx.speech.speak(card.word, {
      audioUrl: card.audio || "",
      userInitiated: true,
      immediate,
      onStart: () => setSpeakingUI(true),
      onEnd: () => setSpeakingUI(false)
    });
  }

  function renderCard({ autoSpeak = false } = {}) {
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

    setSpeakingUI(false);
    updateRatingBarVisibility();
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
    if (nextIdx >= initialCardCount - 1) {
      checkAndFireCompletion();
    }
  }

  function flipCard() {
    if (!cards.length) return;
    isFlipped = !isFlipped;
    if (ctx?.sound) ctx.sound.playClick();
    const cardInner = getEl("fc-card-inner");
    if (cardInner) cardInner.classList.toggle("is-flipped", isFlipped);
    updateRatingBarVisibility();
    if (!isFlipped) {
      speakCurrentWord({ immediate: true });
    } else {
      markCardInteracted(cards[currentIndex]);
      if (ctx?.speech) {
        ctx.speech.stop();
        setSpeakingUI(false);
      }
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
    const forgotBtn = getEl("btn-fc-forgot");
    const rememberedBtn = getEl("btn-fc-remembered");

    if (forgotBtn) {
      forgotBtn.addEventListener("click", () => {
        forgotBtn.blur();
        const card = cards[currentIndex];
        if (!card || !isFlipped) return;
        if (typeof ctx?.onRateCard === "function") {
          ctx.onRateCard(card, currentGrade, false, { isRequeued: (card._requeueCount || 0) > 0 });
        }
        markCardInteracted(card);
        const curRequeues = card._requeueCount || 0;
        if (curRequeues < 2) {
          cards.push({ ...card, _requeueCount: curRequeues + 1 });
        }
        if (ctx?.sound) ctx.sound.playClick();
        if (currentIndex + 1 < cards.length) {
          goToCard(currentIndex + 1);
        } else {
          isFlipped = false;
          renderCard({ autoSpeak: false });
          if (ctx?.showToast) ctx.showToast("🎉 Con đã xem hết bộ thẻ từ!");
        }
      });
    }

    if (rememberedBtn) {
      rememberedBtn.addEventListener("click", () => {
        rememberedBtn.blur();
        const card = cards[currentIndex];
        if (!card || !isFlipped) return;
        if (typeof ctx?.onRateCard === "function") {
          ctx.onRateCard(card, currentGrade, true, { isRequeued: (card._requeueCount || 0) > 0 });
        }
        markCardInteracted(card);
        if (ctx?.sound?.playCorrect) ctx.sound.playCorrect(1);
        if (currentIndex + 1 < cards.length) {
          goToCard(currentIndex + 1);
        } else {
          isFlipped = false;
          renderCard({ autoSpeak: false });
          if (ctx?.showToast) ctx.showToast("🎉 Tuyệt vời! Con đã hoàn thành bộ thẻ từ!");
        }
      });
    }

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
      if (e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName || ""))) {
        return;
      }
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
    initialCardCount = list.length;
    interactedCardIds = new Set();
    completionFired = false;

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
    setSpeakingUI(false);
    if (ctx?.speech) ctx.speech.stop();
    const modal = getEl("modal-flashcards");
    if (modal) modal.classList.add("hidden");
    if (typeof ctx?.onClose === "function") ctx.onClose();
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
