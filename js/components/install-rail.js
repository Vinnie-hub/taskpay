/**
 * "Install app" button (PWA install prompt). It only appears when the browser
 * says TaskPay can be installed, and never once it is installed.
 */
(function (TaskPay) {
  "use strict";

  const { icons, qs } = TaskPay.utils;

  function init() {
    const root = qs("#installRoot");
    let deferredPrompt = null;
    let dismissed = false;

    function render() {
      if (!deferredPrompt || dismissed) {
        root.innerHTML = "";
        return;
      }
      root.innerHTML =
        '<aside class="install-pill" aria-label="Install TaskPay">' +
          '<button class="install-pill__button" type="button" data-install>' + icons.download + "Install app</button>" +
          '<button class="install-pill__close" type="button" data-dismiss aria-label="Hide install button">' + icons.x + "</button>" +
        "</aside>";
    }

    async function install() {
      const promptEvent = deferredPrompt;
      if (!promptEvent) return;
      deferredPrompt = null;
      try {
        await promptEvent.prompt();
        await promptEvent.userChoice;
      } catch (e) {
        /* the browser refused to show the prompt; nothing to do */
      }
      render();
    }

    root.addEventListener("click", (event) => {
      if (event.target.closest("[data-install]")) install();
      else if (event.target.closest("[data-dismiss]")) {
        dismissed = true;
        render();
      }
    });

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      render();
    });
    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      render();
    });
  }

  TaskPay.installRail = { init };
})((window.TaskPay = window.TaskPay || {}));
