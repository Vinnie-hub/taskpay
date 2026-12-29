/**
 * Dialog for a hotel: its reviews plus the review form (only when guest reviews are on; otherwise a LipaHub sign-up prompt).
 */
(function (TaskPay) {
  "use strict";

  const { icons, star, escapeHtml, priceMarkup } = TaskPay.utils;

  function stars(rating) {
    let out = "";
    for (let i = 0; i < 5; i++) out += star(i < rating);
    return '<span class="hotel-stars" aria-label="' + rating + ' out of 5 stars">' + out + "</span>";
  }

  function entry(review) {
    return (
      '<article class="hotel-review-entry"><strong>' + escapeHtml(review.author) + "</strong>" +
      stars(review.rating) + "<p>" + escapeHtml(review.text) + "</p></article>"
    );
  }

  function formMarkup() {
    return (
      '<form class="review-form">' +
        "<h3>Write your review</h3>" +
        '<span class="form-label">Your rating</span>' +
        '<div class="rating-picker" role="radiogroup" aria-label="Your rating"></div>' +
        '<label class="form-label" for="hotel-review-text">Your experience</label>' +
        '<textarea id="hotel-review-text" minlength="8" maxlength="1200" rows="3" placeholder="What made your stay memorable?" required></textarea>' +
        '<p class="form-error" role="alert" hidden></p>' +
        '<button class="btn btn--primary submit-review" type="submit">Submit review</button>' +
      "</form>"
    );
  }

  function open(hotel) {
    const canReview = TaskPay.authGate.canReview();
    const mine = TaskPay.storage.getReviews("hotel", hotel.id).map((r) => ({
      author: r.author || "You",
      rating: r.rating,
      text: r.text
    }));
    const reviews = mine.reverse();
    const samples = TaskPay.data.getHotelReviews(hotel);

    const modal = TaskPay.modal.open({
      className: "hotel-review-modal",
      labelId: "hotel-review-title",
      closeLabel: "Close hotel review",
      body:
        '<p class="modal-kicker">Hotel review</p>' +
        '<h2 id="hotel-review-title">' + escapeHtml(hotel.name) + "</h2>" +
        TaskPay.hotelGrid.locationMarkup(hotel.location) +
        priceMarkup(hotel.price) +
        '<div class="hotel-review-list"><h3>Reviews</h3><div data-list></div>' +
        '<button type="button" class="text-link" data-more hidden></button>' +
        '</div>' +
        (canReview ? formMarkup() : TaskPay.authGate.markup("hotel", hotel.id, hotel.name))
    });

    const dialog = modal.dialog;
    const list = dialog.querySelector("[data-list]");
    const moreButton = dialog.querySelector("[data-more]");
    const PREVIEW = 2;
    let expanded = false;
    const renderList = () => {
      const all = reviews.concat(samples);
      const shown = expanded ? all : all.slice(0, PREVIEW);
      list.innerHTML = shown.map(entry).join("");
      moreButton.hidden = all.length <= PREVIEW;
      moreButton.textContent = expanded ? "Show fewer reviews" : "Show " + (all.length - PREVIEW) + " more reviews";
    };
    moreButton.addEventListener("click", () => {
      expanded = !expanded;
      renderList();
    });
    renderList();

    const form = dialog.querySelector("form");
    if (!form) return;

    const picker = TaskPay.modal.createRatingPicker(dialog.querySelector(".rating-picker"), 5);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = form.querySelector("textarea").value.trim();
      if (text.length < 8) return;
      TaskPay.storage.addReview("hotel", hotel.id, picker.value, text, "Guest");
      reviews.unshift({ author: "Guest", rating: picker.value, text });
      renderList();
      form.innerHTML =
        '<h3>Thank you!</h3><p class="form-success" role="status">' + icons.check +
        " Your review of " + escapeHtml(hotel.name) + " was saved.</p>";
    });
  }

  TaskPay.hotelReviewModal = { open };
})((window.TaskPay = window.TaskPay || {}));
