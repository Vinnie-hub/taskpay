/* Home page */
(function (TaskPay) {
  "use strict";

  const { qs } = TaskPay.utils;

  TaskPay.shell.init("home");
  TaskPay.hotelGrid.init({ limit: TaskPay.config.homeHotels });
  TaskPay.appCatalog.initFeatured(TaskPay.config.homeApps);
  TaskPay.latestReviews.init();
  TaskPay.videoGuide.init();
  TaskPay.installRail.init();
  qs("#communityLink").href = TaskPay.config.communityUrl;
})((window.TaskPay = window.TaskPay || {}));
