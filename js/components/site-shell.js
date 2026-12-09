/**
 * Shared page chrome: header (logo, navigation, LipaHub sign up / sign in),
 * footer, mobile menu, back button and service worker registration.
 *
 * Every page has <header id="siteHeader"> and <footer id="siteFooter"> and
 * calls TaskPay.shell.init("<page>") once. Any <a data-lipahub="register">
 * or <a data-lipahub="login"> on a page gets its link from config.js.
 */
(function (TaskPay) {
  "use strict";

  const { icons, qs } = TaskPay.utils;
  const config = TaskPay.config;
  const lipahub = config.lipahub;

  const NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "hotels", label: "Hotels", href: "hotels.html" },
    { id: "apps", label: "Apps", href: "apps.html" },
    { id: "top", label: "Top rated apps", href: "apps.html?sort=top" },
    { id: "latest", label: "Latest reviews", href: "index.html#latest" }
  ];

  const MENU_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h16"></path></svg>';
  const CLOSE_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

  const EXTERNAL = ' target="_blank" rel="noopener noreferrer"';

  function logo() {
    return (
      '<a href="index.html" class="wordmark" aria-label="TaskPay home">' +
        '<img class="wordmark-logo" src="assets/images/brand/logo-mark-96.webp" width="34" height="34" alt="">' +
        '<span>Task<span class="wordmark__pay">Pay</span></span></a>'
    );
  }

  function renderHeader(page) {
    const back =
      page === "home"
        ? ""
        : '<button type="button" id="backButton" class="back-button" aria-label="Go back to the previous page">' +
          icons.arrowLeft + '<span class="back-button__label">Back</span></button>';

    const links = NAV.map(function (item) {
      const current = item.id === page ? ' aria-current="page"' : "";
      return '<a href="' + item.href + '"' + current + ">" + item.label + "</a>";
    }).join("");

    qs("#siteHeader").innerHTML =
      '<div class="container topbar__inner">' +
        logo() + back +
        '<nav class="main-nav" id="mainNav" aria-label="Main navigation">' + links +
          '<a class="main-nav__signin" href="' + lipahub.loginUrl + '" data-lipahub="login"' + EXTERNAL + ">Sign in</a></nav>" +
        '<div class="header-actions">' +
          '<a class="header-link" href="' + lipahub.loginUrl + '" data-lipahub="login"' + EXTERNAL + ">Sign in</a>" +
          '<a class="btn btn--dark btn--sm" href="' + lipahub.registerUrl + '" data-lipahub="register"' + EXTERNAL + ">Sign up</a>" +
          '<button type="button" class="mobile-menu" id="menuButton" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">' + MENU_ICON + "</button>" +
        "</div>" +
      "</div>";

    const backButton = qs("#backButton");
    if (backButton) {
      backButton.addEventListener("click", function () {
        if (window.history.length > 1) window.history.back();
        else window.location.assign("index.html");
      });
    }

    const menuButton = qs("#menuButton");
    const nav = qs("#mainNav");
    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menuButton.innerHTML = open ? CLOSE_ICON : MENU_ICON;
    }
    menuButton.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  function renderFooter() {
    qs("#siteFooter").innerHTML =
      '<div class="container">' +
        '<div class="site-footer__inner">' +
          '<div class="site-footer__brand">' + logo() +
            "<p>Hotel and app ratings &amp; reviews, shared by the TaskPay community.</p></div>" +
          '<nav class="site-footer__col" aria-label="Explore"><h4>Explore</h4>' +
            '<a href="hotels.html">Hotels</a><a href="apps.html">Apps</a>' +
            '<a href="apps.html?sort=top">Top rated apps</a><a href="index.html#latest">Latest reviews</a></nav>' +
          '<nav class="site-footer__col" aria-label="Account"><h4>Account</h4>' +
            '<a href="' + lipahub.registerUrl + '" data-lipahub="register"' + EXTERNAL + ">Sign up</a>" +
            '<a href="' + lipahub.loginUrl + '" data-lipahub="login"' + EXTERNAL + ">Sign in </a></nav>" +
          '<div class="site-footer__col"><h4>Contact</h4>' +
            '<a href="mailto:' + config.supportEmail + '">' + config.supportEmail + "</a>" +
            '<a href="' + config.whatsappUrl + '"' + EXTERNAL + ">WhatsApp support</a></div>" +
        "</div>" +
        '<div class="site-footer__legal"><span>© ' + new Date().getFullYear() + " TaskPay (" + config.domain + ")</span>" +
        "<span>Disclaimer: TaskPay is powered by LipaHub. Accounts are created and managed . Hotel photos are illustrative.</span></div>" +
      "</div>";
  }

  /** Point every [data-lipahub] link on the page at the URLs in config.js. */
  function bindLipahubLinks() {
    document.querySelectorAll("[data-lipahub]").forEach(function (a) {
      a.href = a.dataset.lipahub === "register" ? lipahub.registerUrl : lipahub.loginUrl;
    });
  }

  function init(pageId) {
    renderHeader(pageId);
    renderFooter();
    bindLipahubLinks();

    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }

  TaskPay.shell = { init };
})((window.TaskPay = window.TaskPay || {}));
