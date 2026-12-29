/**
 * Shared helpers: SVG icons, tiny DOM utilities and formatters.
 */
(function (TaskPay) {
  "use strict";

  var SVG_OPEN =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="FILL" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  function icon(name, paths, fill) {
    return SVG_OPEN.replace("FILL", fill || "none") + ' class="lucide lucide-' + name + '">' + paths + "</svg>";
  }

  /** Lucide icon set (only the icons this site uses). */
  var icons = {
    arrowRight: icon("arrow-right", '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>'),
    arrowLeft: icon("arrow-left", '<path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path>'),
    arrowDownUp: icon("arrow-down-up", '<path d="m3 16 4 4 4-4"></path><path d="M7 20V4"></path><path d="m21 8-4-4-4 4"></path><path d="M17 4v16"></path>'),
    chevronDown: icon("chevron-down", '<path d="m6 9 6 6 6-6"></path>'),
    check: icon("check", '<path d="M20 6 9 17l-5-5"></path>'),
    download: icon("download", '<path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path>'),
    grid: icon("grid-2x2", '<path d="M12 3v18"></path><path d="M3 12h18"></path><rect x="3" y="3" width="18" height="18" rx="2"></rect>'),
    mapPin: icon("map-pin", '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle>'),
    search: icon("search", '<path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle>'),
    sliders: icon("sliders-horizontal", '<path d="M10 5H3"></path><path d="M12 19H3"></path><path d="M14 3v4"></path><path d="M16 17v4"></path><path d="M21 12h-9"></path><path d="M21 19h-5"></path><path d="M21 5h-7"></path><path d="M8 10v4"></path><path d="M8 12H3"></path>'),
    video: icon("video", '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"></path><rect x="2" y="6" width="14" height="12" rx="2"></rect>'),
    x: icon("x", '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>')
  };

  var STAR_PATH =
    '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>';

  /** A single star icon, filled or outlined. */
  function star(filled) {
    return icon("star", STAR_PATH, filled ? "currentColor" : "none");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** Five-star display, rounded to the nearest whole star. */
  function starLine(value, small) {
    var html = "";
    for (var i = 1; i <= 5; i++) html += star(i <= Math.round(value));
    return (
      '<span class="star-line' + (small ? " star-line-small" : "") +
      '" aria-label="' + value.toFixed(1) + ' out of 5 stars">' + html + "</span>"
    );
  }

  /** "12 Rates", "1 Rate", "3K+ Rates". */
  function formatRateCount(n) {
    if (n >= 1000) return Math.floor(n / 1000) + "K+ Rates";
    return n + " " + (n === 1 ? "Rate" : "Rates");
  }

  /** Price block, e.g. "$8 per review". Empty when there is no price. */
  function priceMarkup(price) {
    if (typeof price !== "number") return "";
    const { currency, priceUnit } = TaskPay.config;
    return (
      '<span class="price"><span class="price-amount">' + escapeHtml(currency + price.toLocaleString("en-US")) +
      '</span> <span class="price-unit">' + escapeHtml(priceUnit) + "</span></span>"
    );
  }

  /** Parse an HTML string into a single element. */
  function html(markup) {
    var tpl = document.createElement("template");
    tpl.innerHTML = markup.trim();
    return tpl.content.firstElementChild;
  }

  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }

  function scrollToSelector(selector) {
    var target = qs(selector);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  TaskPay.utils = {
    icons: icons,
    star: star,
    starLine: starLine,
    priceMarkup: priceMarkup,
    escapeHtml: escapeHtml,
    formatRateCount: formatRateCount,
    html: html,
    qs: qs,
    scrollToSelector: scrollToSelector
  };
})((window.TaskPay = window.TaskPay || {}));
