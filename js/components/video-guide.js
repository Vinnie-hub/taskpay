/**
 * Optional "Watch a quick guide" section. Set TaskPay.config.videoGuideUrl
 * (js/config.js) to a YouTube link to show it; otherwise the section is removed.
 */
(function (TaskPay) {
  "use strict";

  const { qs, escapeHtml } = TaskPay.utils;

  /** Accepts watch, youtu.be, embed, shorts and live links. Returns an embed URL or null. */
  function toEmbedUrl(value) {
    let url;
    try {
      url = new URL(String(value).trim());
    } catch (e) {
      return null;
    }
    const host = url.hostname.replace(/^www\.|^m\./, "");
    let id = null;
    if (host === "youtu.be") {
      id = url.pathname.slice(1).split("/")[0];
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else if (["embed", "shorts", "live", "v"].includes(parts[0])) id = parts[1];
    }
    return id && /^[\w-]{6,20}$/.test(id) ? "https://www.youtube-nocookie.com/embed/" + id : null;
  }

  function init() {
    const section = qs("#videoGuide");
    if (!section) return;
    const embed = TaskPay.config.videoGuideUrl && toEmbedUrl(TaskPay.config.videoGuideUrl);
    if (!embed) {
      section.remove();
      return;
    }
    qs("#videoFrame").innerHTML =
      '<iframe src="' + escapeHtml(embed + "?rel=0&modestbranding=1&playsinline=1") + '" title="How to use TaskPay" loading="lazy" ' +
      'allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  }

  TaskPay.videoGuide = { init };
})((window.TaskPay = window.TaskPay || {}));
