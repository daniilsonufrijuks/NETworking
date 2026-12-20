window.NET = window.NET || { topics: [] };

(() => {
  "use strict";

  const LANGS = ["en", "lv"];
  let lang = "en";
  try {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    const saved = (JSON.parse(localStorage.getItem("netlingo:v1") || "{}").settings || {}).lang;
    if (LANGS.includes(fromUrl)) lang = fromUrl;
    else if (LANGS.includes(saved)) lang = saved;
    else {
      const preferred = (navigator.languages || [navigator.language])
        .map((l) => String(l || "").slice(0, 2).toLowerCase())
        .find((l) => LANGS.includes(l));
      if (preferred) lang = preferred;
    }
  } catch {
    /* storage disabled */
  }
  document.documentElement.lang = lang;

  NET.lang = lang;
  NET.langs = LANGS;
  NET.locales = NET.locales || {};

  /** Get (or create) the translation bucket for a language. Locale files fill these. */
  NET.locale = (code) =>
    (NET.locales[code] = NET.locales[code] || { ui: {}, units: {}, layers: {}, topics: {} });

  /**
   * Translate a UI string. The English text is the key, so a missing translation falls back to English.
   * `{name}` placeholders are filled from `vars`.
   */
  NET.t = (text, vars) => {
    const dict = lang === "en" ? null : NET.locales[lang] && NET.locales[lang].ui;
    let out = (dict && dict[text]) || text;
    if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return out;
  };

  /**
   * Merge a translation into content data. Only strings are replaced, arrays merge by index and
   * everything else (answer indexes, ids, numbers) is kept, so translations can't change answers.
   * Accepted typed answers (`a: [...]`) are extended instead of replaced.
   */
  function overlay(base, tr) {
    if (tr === undefined || tr === null) return base;
    if (typeof base === "string") return typeof tr === "string" && tr ? tr : base;
    if (Array.isArray(base)) return Array.isArray(tr) ? base.map((b, i) => overlay(b, tr[i])) : base;
    if (base && typeof base === "object" && typeof tr === "object") {
      for (const k of Object.keys(tr)) {
        if (!(k in base)) continue;
        if (k === "a" && Array.isArray(base.a) && Array.isArray(tr.a)) base.a = [...new Set([...base.a, ...tr.a])];
        else base[k] = overlay(base[k], tr[k]);
      }
    }
    return base;
  }
  NET.overlay = overlay;

  /** Apply the active language to units, layers and topics. `alt` holds the name in the other language. */
  NET.localize = () => {
    const L = lang === "en" ? null : NET.locales[lang];
    NET.units.forEach((u) => {
      u.alt = L ? u.title : u.lv;
      if (L) overlay(u, L.units[u.id]);
    });
    NET.layers.forEach((l) => {
      l.alt = L ? l.name : l.lv;
      if (L) overlay(l, L.layers[l.n]);
    });
    NET.topics.forEach((t) => {
      t.alt = L ? t.title : t.lv;
      if (L) overlay(t, L.topics[t.id]);
    });
  };
})();
