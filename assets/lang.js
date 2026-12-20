// Brother Workly Office: language switch. English is the default; Albanian is the second language.
// Each page sets window.STRINGS = { en: {...}, sq: {...} } before loading this file.
// data-i18n="key" sets the element's content (texts may hold <br>, <b>, <code> or a span);
// data-i18n-attr="attr:key;attr:key" sets attributes. Every key must exist in both languages:
// a missing Albanian text falls back to English, never the other way round.
// A page may set window.onLangChange(lang) to redraw parts that are built in script.
(function () {
  var KEY = "workly-lang";
  var current = "en";
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function remember(lang) { try { localStorage.setItem(KEY, lang); } catch (e) { /* not kept */ } }
  function text(lang, key) {
    var all = window.STRINGS || {};
    var s = (all[lang] || {})[key];
    return s != null ? s : (all.en || {})[key];
  }
  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var t = text(lang, el.getAttribute("data-i18n"));
      if (t != null) el.innerHTML = t;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        var t = text(lang, p[1]);
        if (t != null) el.setAttribute(p[0], t);
      });
    });
    var title = text(lang, "title");
    if (title) document.title = title;
    document.querySelectorAll(".lang-pill button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (typeof window.onLangChange === "function") window.onLangChange(lang);
  }
  window.worklyLang = function () { return current; };
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang-pill button").forEach(function (b) {
      b.addEventListener("click", function () {
        var lang = b.getAttribute("data-lang");
        remember(lang);
        apply(lang);
      });
    });
    var start = saved();
    apply(start === "sq" || start === "en" ? start : "en");
    // Download links and the version shown come from config.js.
    var c = window.WORKLY || {};
    document.querySelectorAll("[data-download]").forEach(function (a) {
      var app = c.apps && c.apps[a.getAttribute("data-app") || "pdfly"];
      var file = app && app.files[a.getAttribute("data-download")];
      if (file) a.href = app.releases + "/download/" + app.tag + "/" + file;
    });
    document.querySelectorAll("[data-version]").forEach(function (el) {
      var app = c.apps && c.apps[el.getAttribute("data-version")];
      if (app) el.textContent = app.version;
    });
  });
})();
