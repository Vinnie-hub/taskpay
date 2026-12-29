/**
 * Site-wide settings. Edit this file to change contact links, the LipaHub
 * links, the video guide and how many items the home page features.
 */
(function (TaskPay) {
  "use strict";

  TaskPay.config = {
    siteName: "TaskPay",
    domain: "taskpay.co.ke",
    supportEmail: "taskchatpay@gmail.com",
    whatsappUrl: "https://wa.me/254725125473",
    communityUrl: "https://whatsapp.com/channel/0029VbD0NZf0VycJyk85mq16",

    // TaskPay is powered by LipaHub: accounts are created and used there.
    // Every "Sign up" / "Sign in" link on the site comes from these two URLs.
    lipahub: {
      registerUrl: "https://lipahub.com/register.php?ref=millionairemax",
      loginUrl: "https://lipahub.com/login.php"
    },
    // TaskPay cannot see whether someone is signed in, so review
    // dialogs send visitors to LipaHub. Set to true to show the review form to
    // everyone instead (reviews are then saved in the visitor's own browser).
    allowGuestReviews: false,

    // Paste a YouTube link here to show the "Watch a quick guide" section on the home page.
    // Leave empty to hide the section.
    videoGuideUrl: "",
    // The starting rating counts in js/data/apps.js were copied from the old RemoteRate site.
    // Keep this false so the site only shows ratings submitted on TaskPay.
    showSeedRatings: false,
    // App logo files that exist in assets/icons/apps/ (other apps show a letter tile).
    // Add an app id here after dropping <id>.svg (or .jpg) into that folder.
    appLogos: ["whatsapp", "google", "instagram"],
    homeHotels: 6,
    homeApps: 6,
    hotelsPerPage: 12,

    // How the "price" in js/data/hotels.js and apps.js is shown.
    currency: "$",
    priceUnit: "per review"
  };
})((window.TaskPay = window.TaskPay || {}));
