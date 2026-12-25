// Brother Workly Office: puts each page's texts, download links and versions in place.
// Each page sets window.STRINGS = { en: {...} } before loading this file.
// data-i18n="key" sets the element's content (texts may hold <br>, <b>, <code> or a span);
// data-i18n-attr="attr:key;attr:key" sets attributes.
// A page may set window.onTexts() to draw the parts that are built in script.
document.addEventListener("DOMContentLoaded", function () {
  var texts = (window.STRINGS || {}).en || {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var t = texts[el.getAttribute("data-i18n")];
    if (t != null) el.innerHTML = t;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":");
      if (texts[p[1]] != null) el.setAttribute(p[0], texts[p[1]]);
    });
  });
  if (texts.title) document.title = texts.title;
  if (typeof window.onTexts === "function") window.onTexts();
  // Download links and the version shown come from config.js.
  var c = window.WORKLY || {};
  document.querySelectorAll("[data-download]").forEach(function (a) {
    var app = c.apps && c.apps[a.getAttribute("data-app") || "pdfly"];
    var kind = a.getAttribute("data-download");
    var file = app && app.files[kind];
    var older = app && app.older && app.older[kind];
    if (file) a.href = app.releases + "/download/" + (older ? "v" + older : app.tag) + "/" + file;
    if (file && older) a.textContent += " (" + older + ")";
  });
  document.querySelectorAll("[data-version]").forEach(function (el) {
    var app = c.apps && c.apps[el.getAttribute("data-version")];
    if (app) el.textContent = app.version;
  });
});
