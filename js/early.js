// Runs in <head> before the page paints (loaded without defer). Kept in a file, not inline, so the site's
// Content-Security-Policy can allow scripts from this site only.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");
  root.classList.toggle("reduce-motion", reduce);
  // Season by fixed US Eastern dates (the class keeps its old name, "is-january", for the stylesheet):
  // Christmas look 1 Nov to 25 Dec; New Year look from 26 Dec 00:00 ET onward. js/ui.js re-checks with the
  // server's clock after load, so a wrong device clock can't show the wrong season for long.
  window.idxNewYear = function (date) {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "numeric", day: "numeric" }).formatToParts(date);
      var m = 0;
      var d = 0;
      for (var i = 0; i < parts.length; i += 1) {
        if (parts[i].type === "month") m = Number(parts[i].value);
        if (parts[i].type === "day") d = Number(parts[i].value);
      }
      return !(m === 11 || (m === 12 && d <= 25));
    } catch (e) {
      return date.getMonth() === 0;
    }
  };
  root.classList.toggle("is-january", window.idxNewYear(new Date()));
})();
