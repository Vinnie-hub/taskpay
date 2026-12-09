/**
 * Application state and derived rating summaries.
 * Components read from here and call `TaskPay.state.on("change", fn)` to re-render.
 */
(function (TaskPay) {
  "use strict";

  const listeners = [];

  const state = {
    view: "hotels", // "hotels" | "apps"
    sort: "popular", // "popular" | "top"
    category: "All apps",
    query: "",

    on(fn) {
      listeners.push(fn);
    },

    set(patch) {
      Object.assign(state, patch);
      listeners.forEach((fn) => fn(state));
    },

    /** Seed totals plus anything the visitor has rated in this browser. */
    getSummary(appId) {
      const seed = (TaskPay.config.showSeedRatings && TaskPay.data.seedSummaries[appId]) || { count: 0, average: 0 };
      let count = seed.count;
      let total = seed.average * seed.count;
      TaskPay.storage.getReviews("app", appId).forEach((review) => {
        count += 1;
        total += review.rating;
      });
      return { count, average: count ? total / count : 0 };
    },

    /** Weighted average across every app, or null when nothing is rated. */
    getCommunityScore() {
      let count = 0;
      let total = 0;
      TaskPay.data.apps.forEach((app) => {
        const s = state.getSummary(app.id);
        count += s.count;
        total += s.average * s.count;
      });
      return count ? total / count : null;
    },

    /** Apps matching the current category + search, ordered by the current sort. */
    getVisibleApps() {
      const query = state.query.toLowerCase();
      const apps = TaskPay.data.apps.filter(
        (app) =>
          (state.category === "All apps" || app.category === state.category) &&
          (app.name + " " + app.category + " " + app.summary).toLowerCase().includes(query)
      );
      if (state.sort === "top") {
        apps.sort((a, b) => {
          const sa = state.getSummary(a.id);
          const sb = state.getSummary(b.id);
          return sb.average - sa.average || sb.count - sa.count;
        });
      }
      return apps;
    }
  };

  TaskPay.state = state;
})((window.TaskPay = window.TaskPay || {}));
