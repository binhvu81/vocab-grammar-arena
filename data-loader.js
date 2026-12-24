(function (global) {
  "use strict";

  const VERSION = "8.0.0";
  const loadedGrades = new Set();
  const pendingGrades = new Map();

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (typeof document === "undefined") {
        resolve();
        return;
      }
      const existing = document.querySelector(`script[data-vga-src="${src}"]`);
      if (existing) {
        if (existing.getAttribute("data-vga-loaded") === "1") {
          resolve();
          return;
        }
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = `${src}?v=${VERSION}`;
      s.async = false;
      s.setAttribute("data-vga-src", src);
      s.addEventListener(
        "load",
        () => {
          s.setAttribute("data-vga-loaded", "1");
          resolve();
        },
        { once: true }
      );
      s.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true });
      document.head.appendChild(s);
    });
  }

  function isGradeLoaded(grade) {
    const g = String(grade || "").trim();
    if (!/^[6-9]$/.test(g)) return false;
    return loadedGrades.has(g) || Boolean(global.APP_DATA?.grades?.[g]?.units?.length);
  }

  function ensureGrade(grade) {
    const g = String(grade || "6").trim();
    if (!/^[6-9]$/.test(g)) return Promise.resolve(false);
    if (loadedGrades.has(g)) return Promise.resolve(true);
    if (pendingGrades.has(g)) return pendingGrades.get(g);

    const files = [
      `data-${g}.js`,
      `data-listening-${g}.js`,
      `data-reading-${g}.js`,
      `data-grammar-pro-${g}.js`
    ];

    const p = Promise.all(files.map(loadScriptOnce))
      .then(() => {
        loadedGrades.add(g);
        pendingGrades.delete(g);
        return true;
      })
      .catch((err) => {
        pendingGrades.delete(g);
        console.warn(`[VGADataLoader] Không tải được dữ liệu Khối ${g}:`, err);
        return false;
      });

    pendingGrades.set(g, p);
    return p;
  }

  function ensureAllGrades() {
    return Promise.all(["6", "7", "8", "9"].map(ensureGrade));
  }

  global.VGADataLoader = {
    VERSION,
    isGradeLoaded,
    ensureGrade,
    ensureAllGrades
  };
})(typeof window !== "undefined" ? window : globalThis);
