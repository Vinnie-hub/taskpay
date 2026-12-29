/**
 * App cards. Used on the home page (a few top-rated apps) and on the Apps page
 * (search, sort, category chips and the full grid).
 */
(function (TaskPay) {
  "use strict";

  const { state } = TaskPay;
  const { starLine, formatRateCount, escapeHtml, priceMarkup, qs } = TaskPay.utils;

  function cardMarkup(app, index) {
    const summary = state.getSummary(app.id);
    const rating = summary.count > 0
      ? '<span class="rating-value">' + summary.average.toFixed(1) + "</span>" +
        starLine(summary.average, true) +
        '<span class="rating-count">' + formatRateCount(summary.count) + "</span>"
      : "";
    return (
      '<button type="button" class="app-card" data-app="' + app.id + '" aria-label="Rate ' + escapeHtml(app.name) +
        (typeof app.price === "number" ? ", " + escapeHtml(TaskPay.config.currency + app.price + " " + TaskPay.config.priceUnit) : "") + '">' +
        '<div class="app-card-top">' + TaskPay.brandMark(app) + priceMarkup(app.price) + "</div>" +
        "<h3>" + escapeHtml(app.name) + "</h3>" +
        '<p class="app-category">' + escapeHtml(app.category) + "</p>" +
        '<p class="app-summary">' + escapeHtml(app.summary) + "</p>" +
        '<div class="rating-row">' + rating +
          '<span class="rate-now-cta">Rate now</span></div>' +
      "</button>"
    );
  }

  function openApp(id) {
    const app = TaskPay.data.apps.find((a) => a.id === id);
    if (app) TaskPay.appReviewModal.open(app);
  }

  function bindGrid() {
    qs("#appGrid").addEventListener("click", (event) => {
      const card = event.target.closest("[data-app]");
      if (card) openApp(card.dataset.app);
    });
  }

  /* ---------- Apps page ---------- */

  function renderCategories() {
    qs("#categoryList").innerHTML = TaskPay.data.categories
      .map(
        (name) =>
          '<button type="button" class="category-chip' + (state.category === name ? " selected" : "") +
          '" aria-pressed="' + (state.category === name) + '" data-category="' + escapeHtml(name) + '">' +
          escapeHtml(name) + "</button>"
      )
      .join("");
  }

  function renderSort() {
    qs("#sortButton").classList.toggle("is-active", state.sort === "top");
    qs("#sortLabel").textContent = state.sort === "top" ? "Top rated" : "Popular";
  }

  function renderPage() {
    const apps = state.getVisibleApps();
    qs("#appCount").firstChild.textContent = apps.length + " apps ";
    qs("#appGrid").innerHTML = apps.map(cardMarkup).join("");
    qs("#emptyResults").hidden = apps.length > 0;
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("sort") === "top") state.sort = "top";
    if (params.get("q")) state.query = params.get("q");
    qs("#appSearch").value = state.query;

    qs("#appSearch").addEventListener("input", (event) => state.set({ query: event.target.value }));
    qs("#sortButton").addEventListener("click", () => state.set({ sort: state.sort === "top" ? "popular" : "top" }));
    qs("#categoryList").addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (chip) state.set({ category: chip.dataset.category });
    });
    bindGrid();

    // Ctrl/Cmd + K focuses the search box.
    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        qs("#appSearch").focus();
      }
    });

    state.on(() => {
      renderCategories();
      renderSort();
      renderPage();
    });
    renderCategories();
    renderSort();
    renderPage();

  }

  /* ---------- Home page: top-rated apps ---------- */

  function initFeatured(limit) {
    const render = () => {
      const apps = TaskPay.data.apps.slice().sort((a, b) => {
        const sa = state.getSummary(a.id);
        const sb = state.getSummary(b.id);
        return sb.average - sa.average || sb.count - sa.count;
      });
      qs("#appGrid").innerHTML = apps.slice(0, limit).map(cardMarkup).join("");
    };
    bindGrid();
    state.on(render);
    render();
  }

  TaskPay.appCatalog = { init, initFeatured };
})((window.TaskPay = window.TaskPay || {}));
