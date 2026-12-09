/**
 * Persistence layer (browser localStorage).
 *
 * Only used for reviews written in this browser (see allowGuestReviews in
 * config.js). To move reviews to a real
 * backend, replace the functions in this file.
 */
(function (TaskPay) {
  "use strict";

  var REVIEWS_KEY = "taskpay:reviews";

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  TaskPay.storage = {
    /** Reviews submitted in this browser, filtered by kind ("app" | "hotel") and optional target id. */
    getReviews: function (kind, id) {
      return read(REVIEWS_KEY, []).filter(function (r) {
        return r.kind === kind && (id === undefined || r.targetId === id);
      });
    },

    addReview: function (kind, targetId, rating, text, author) {
      var all = read(REVIEWS_KEY, []);
      var review = {
        kind: kind,
        targetId: targetId,
        rating: rating,
        text: text,
        author: author || "Guest",
        createdAt: new Date().toISOString()
      };
      all.push(review);
      write(REVIEWS_KEY, all);
      return review;
    }
  };
})((window.TaskPay = window.TaskPay || {}));
