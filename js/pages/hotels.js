/* Hotels page */
(function (TaskPay) {
  "use strict";

  TaskPay.shell.init("hotels");
  TaskPay.hotelGrid.init({ paged: true });
  TaskPay.installRail.init();
})((window.TaskPay = window.TaskPay || {}));
