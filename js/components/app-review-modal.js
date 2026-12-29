/**
 * Dialog for rating an app: score, a rotating review and the review form
 * (only when guest reviews are on; otherwise a LipaHub sign-up prompt).
 */
(function (TaskPay) {
  "use strict";

  const { state } = TaskPay;
  const { icons, starLine, escapeHtml, formatRateCount, priceMarkup } = TaskPay.utils;

  function reviewMarkup(review) {
    return (
      "<div><strong>" + escapeHtml(review.author) + "</strong>" + starLine(review.rating, true) + "</div>" +
      "<p>" + escapeHtml(review.text) + "</p>"
    );
  }

  function formMarkup() {
    return (
      '<form class="review-form">' +
        "<h3>Share your experience</h3>" +
        '<label class="form-label">Your rating</label>' +
        '<div class="rating-picker" role="radiogroup" aria-label="Your rating"></div>' +
        '<label class="form-label" for="review-text">Your review</label>' +
        '<textarea id="review-text" minlength="8" maxlength="1200" rows="3" placeholder="What do you like or wish was different?" required></textarea>' +
        '<p class="form-error" role="alert" hidden></p>' +
        '<button class="btn btn--primary submit-review" type="submit">Submit review</button>' +
      "</form>"
    );
  }

  function open(app) {
    const canReview = TaskPay.authGate.canReview();
    const summary = state.getSummary(app.id);
    const reviews = TaskPay.data.getAppReviews(app);
    const timers = [];

    const modal = TaskPay.modal.open({
      labelId: "review-title",
      closeLabel: "Close review dialog",
      onClose: () => timers.forEach(clearInterval),
      body:
        '<div class="modal-app">' + TaskPay.brandMark(app) +
          '<div><h2 id="review-title">' + escapeHtml(app.name) + "</h2><p>" + escapeHtml(app.category) + "</p></div></div>" +
        priceMarkup(app.price) +
        '<div class="modal-score">' +
          "<strong>" + (summary.count ? summary.average.toFixed(1) : "—") + "</strong>" +
          "<div>" + starLine(summary.average) + "<span>" +
            (summary.count ? formatRateCount(summary.count) : "No ratings yet") + "</span></div></div>" +
        '<div class="modal-reviews"><h3>Reviews</h3>' +
          '<article class="modal-review" aria-live="polite" data-review></article>' +
        '</div>' +
        (canReview ? formMarkup() : TaskPay.authGate.markup("app", app.id, app.name))
    });

    const dialog = modal.dialog;

    let index = 0;
    const reviewEl = dialog.querySelector("[data-review]");
    const renderReview = () => (reviewEl.innerHTML = reviewMarkup(reviews[index]));
    renderReview();
    timers.push(
      setInterval(() => {
        index = (index + 1) % reviews.length;
        renderReview();
      }, 7000)
    );

    const form = dialog.querySelector("form");
    if (!form) return;

    const picker = TaskPay.modal.createRatingPicker(dialog.querySelector(".rating-picker"), 5);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = form.querySelector("textarea").value.trim();
      if (text.length < 8) return;
      TaskPay.storage.addReview("app", app.id, picker.value, text, "Guest");
      state.set({}); // refresh totals everywhere
      form.innerHTML =
        '<h3>Thank you!</h3><p class="form-success" role="status">' + icons.check +
        " Your review of " + escapeHtml(app.name) + " was saved.</p>";
    });
  }

  TaskPay.appReviewModal = { open };
})((window.TaskPay = window.TaskPay || {}));
