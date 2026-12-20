// Brother Workly Office: English by default, Albanian as the second language.
// Each page sets window.STRINGS = { en: {...}, sq: {...} } before loading this file.
// Elements carry data-i18n="key" (text) or data-i18n-attr="attr:key" (an attribute).
(function () {
  var KEY = "workly-lang";
  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: not kept */ }
  }
  function apply(lang) {
    var strings = (window.STRINGS || {})[lang] || {};
    var fallback = (window.STRINGS || {}).en || {};
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var text = strings[key] != null ? strings[key] : fallback[key];
      if (text != null) el.innerHTML = text;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var text = strings[parts[1]] != null ? strings[parts[1]] : fallback[parts[1]];
        if (text != null) el.setAttribute(parts[0], text);
      });
    });
    if (strings.title) document.title = strings.title;
    document.querySelectorAll(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  var start = saved() || "en";
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        var lang = b.getAttribute("data-lang");
        remember(lang);
        apply(lang);
      });
    });
    apply(start);
    // Download links: the release version and file names live in one place (config.js).
    var c = window.WORKLY || {};
    document.querySelectorAll("[data-download]").forEach(function (a) {
      var app = c.apps && c.apps[a.getAttribute("data-app") || "pdfly"];
      if (!app) return;
      var file = app.files[a.getAttribute("data-download")];
      if (file) a.href = app.releases + "/download/" + app.tag + "/" + file;
    });
    document.querySelectorAll("[data-version]").forEach(function (el) {
      var app = c.apps && c.apps[el.getAttribute("data-version")];
      if (app) el.textContent = app.version;
    });
  });
})();
