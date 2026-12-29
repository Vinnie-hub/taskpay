/**
 * Hotel cards. Used on the home page (a few featured hotels) and on the
 * Hotels page (all hotels, with search, country filter and "show more").
 */
(function (TaskPay) {
  "use strict";

  const { icons, escapeHtml, priceMarkup, qs } = TaskPay.utils;

  const view = { query: "", country: "", shown: 0 };
  let options = {};

  function countryOf(location) {
    return location.split(",").pop().trim();
  }

  /** Location line with a country flag when we have one. */
  function locationMarkup(location) {
    const code = TaskPay.data.countryFlags[countryOf(location)];
    const flag = code
      ? '<img class="hotel-country-flag" src="assets/images/flags/' + code + '.png" alt="" aria-hidden="true" width="20" height="15" loading="lazy">'
      : "";
    return '<span class="hotel-location">' + icons.mapPin + flag + escapeHtml(location) + "</span>";
  }

  function cardMarkup(hotel) {
    const alt = hotel.name + (hotel.scene ? " — " + hotel.scene : " destination") + " (illustrative photo)";
    return (
      '<article class="hotel-card">' +
        '<div class="hotel-card-photo">' +
          '<img src="' + hotel.image + '" alt="' + escapeHtml(alt) + '" loading="lazy" width="900" height="506">' +
          (hotel.scene ? '<span class="hotel-photo-scene">' + escapeHtml(hotel.scene) + "</span>" : "") +
        "</div>" +
        '<div class="hotel-card-copy">' +
          locationMarkup(hotel.location) +
          "<h3>" + escapeHtml(hotel.name) + "</h3>" +
          "<p>" + escapeHtml(hotel.description) + "</p>" +
          '<div class="hotel-card-foot">' + priceMarkup(hotel.price) +
            '<button type="button" class="rate-now-cta" data-hotel="' + hotel.id + '">Write a review</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function filtered() {
    const query = view.query.trim().toLowerCase();
    return TaskPay.data.hotels.filter(function (hotel) {
      if (view.country && countryOf(hotel.location) !== view.country) return false;
      return !query || (hotel.name + " " + hotel.location + " " + hotel.description).toLowerCase().includes(query);
    });
  }

  function render() {
    const all = filtered();
    const limit = options.limit || all.length;
    const list = all.slice(0, options.paged ? view.shown : limit);

    qs("#hotelGrid").innerHTML = list.map(cardMarkup).join("");

    const count = qs("#hotelCount");
    if (count) {
      count.textContent = options.paged
        ? "Showing " + list.length + " of " + all.length + " hotels"
        : TaskPay.data.hotels.length + " luxury stays · rooms, pools & dining";
    }
    const more = qs("#hotelMore");
    if (more) more.hidden = !options.paged || list.length >= all.length;
    const empty = qs("#hotelEmpty");
    if (empty) empty.hidden = all.length > 0;
  }

  function openHotel(id) {
    const hotel = TaskPay.data.hotels.find(function (h) {
      return h.id === id;
    });
    if (hotel) TaskPay.hotelReviewModal.open(hotel);
  }

  /**
   * @param {Object} opts
   * @param {number} [opts.limit]   show only the first N hotels (home page)
   * @param {boolean} [opts.paged]  enable filters and "show more" (Hotels page)
   */
  function init(opts) {
    options = opts || {};
    view.shown = TaskPay.config.hotelsPerPage;

    if (options.paged) {
      const select = qs("#countryFilter");
      const countries = Array.from(new Set(TaskPay.data.hotels.map((h) => countryOf(h.location)))).sort();
      select.innerHTML =
        '<option value="">All countries</option>' +
        countries.map((c) => '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + "</option>").join("");

      qs("#hotelSearch").addEventListener("input", (event) => {
        view.query = event.target.value;
        view.shown = TaskPay.config.hotelsPerPage;
        render();
      });
      select.addEventListener("change", (event) => {
        view.country = event.target.value;
        view.shown = TaskPay.config.hotelsPerPage;
        render();
      });
      qs("#hotelMore").addEventListener("click", () => {
        view.shown += TaskPay.config.hotelsPerPage;
        render();
      });
    }

    qs("#hotelGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-hotel]");
      if (button) openHotel(button.dataset.hotel);
    });

    render();
  }

  TaskPay.hotelGrid = { init, locationMarkup };
})((window.TaskPay = window.TaskPay || {}));
