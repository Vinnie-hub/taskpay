/**
 * App logo tile. If the icon file is missing, the first letter is shown instead.
 */
(function (TaskPay) {
  "use strict";

  const { escapeHtml } = TaskPay.utils;

  function brandMark(app) {
    const hasLogo = (TaskPay.config.appLogos || []).indexOf(app.id) !== -1;
    const src = "assets/icons/apps/" + app.id + "." + (app.logoFormat || "svg");
    return (
      '<div class="brand-mark' + (hasLogo ? "" : " logo-fallback") + '" style="--brand-color: #' + app.color + '">' +
        (hasLogo ? '<img src="' + src + '" alt="" width="32" height="32" loading="lazy" decoding="async">' : "") +
        '<span aria-hidden="true">' + escapeHtml(app.name.slice(0, 1)) + "</span>" +
      "</div>"
    );
  }

  // "error" does not bubble, so listen in the capture phase once for all logos.
  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (img.tagName === "IMG" && img.parentElement && img.parentElement.classList.contains("brand-mark")) {
        img.style.display = "none";
        img.parentElement.classList.add("logo-fallback");
      }
    },
    true
  );

  TaskPay.brandMark = brandMark;
})((window.TaskPay = window.TaskPay || {}));
