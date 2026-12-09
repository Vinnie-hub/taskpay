/**
 * "Latest reviews": three reviews from the review data.
 */
(function (TaskPay) {
  "use strict";

  const { starLine, escapeHtml, qs } = TaskPay.utils;

  function init() {
    qs("#reviewStrip").innerHTML = TaskPay.data.apps
      .slice(0, 3)
      .map((app) => {
        const review = TaskPay.data.getAppReviews(app)[1];
        return (
          '<article class="latest-review">' +
            '<div class="latest-review-app">' + TaskPay.brandMark(app) +
              "<span>" + escapeHtml(app.name) + "</span>" + starLine(review.rating, true) + "</div>" +
            "<p>“" + escapeHtml(review.text) + "”</p>" +
            (review.author ? '<span class="review-author">' + escapeHtml(review.author) + "</span>" : "") +
          "</article>"
        );
      })
      .join("");
  }

  TaskPay.latestReviews = { init };
})((window.TaskPay = window.TaskPay || {}));
