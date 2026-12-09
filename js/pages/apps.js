/* Apps page */
(function (TaskPay) {
  "use strict";

  TaskPay.shell.init("apps");
  TaskPay.appCatalog.init();
  TaskPay.installRail.init();
})((window.TaskPay = window.TaskPay || {}));
