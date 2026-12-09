/**
 * Generic dialog: backdrop, close on outside click / Escape, focus handling.
 */
(function (TaskPay) {
  "use strict";

  const { html, icons } = TaskPay.utils;

  /**
   * @param {Object} options
   * @param {string} options.className  extra classes for the dialog section
   * @param {string} options.labelId    id of the heading that labels the dialog
   * @param {string} options.closeLabel aria-label for the close button
   * @param {string} options.body       inner HTML below the close button
   * @param {Function} [options.onClose]
   * @returns {{ root: HTMLElement, dialog: HTMLElement, close: Function }}
   */
  function openModal(options) {
    const previouslyFocused = document.activeElement;

    const root = html(
      '<div class="modal-backdrop" role="presentation">' +
        '<section class="review-modal ' + (options.className || "") + '" role="dialog" aria-modal="true" aria-labelledby="' + options.labelId + '">' +
          '<button type="button" class="modal-close" aria-label="' + options.closeLabel + '">' + icons.x + "</button>" +
          options.body +
        "</section>" +
      "</div>"
    );
    const dialog = root.firstElementChild;

    function onKeyDown(event) {
      if (event.key === "Escape") close();
    }

    function close() {
      if (!root.isConnected) return;
      document.removeEventListener("keydown", onKeyDown);
      root.remove();
      if (options.onClose) options.onClose();
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    }

    root.addEventListener("mousedown", (event) => {
      if (event.target === root) close();
    });
    dialog.querySelector(".modal-close").addEventListener("click", close);
    document.addEventListener("keydown", onKeyDown);

    document.body.appendChild(root);
    dialog.querySelector(".modal-close").focus();

    return { root, dialog, close };
  }

  /** Interactive 1–5 star picker. Returns an object exposing the current value. */
  function createRatingPicker(container, initial) {
    let value = initial || 5;
    const { star } = TaskPay.utils;

    function render() {
      container.innerHTML = [1, 2, 3, 4, 5]
        .map(
          (n) =>
            '<button type="button" role="radio" aria-checked="' + (value === n) +
            '" aria-label="' + n + " star" + (n > 1 ? "s" : "") + '" class="' +
            (n <= value ? "chosen" : "") + '" data-value="' + n + '">' + star(n <= value) + "</button>"
        )
        .join("");
    }

    container.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-value]");
      if (!button) return;
      value = Number(button.dataset.value);
      render();
    });

    render();
    return {
      get value() {
        return value;
      }
    };
  }

  TaskPay.modal = { open: openModal, createRatingPicker };
})((window.TaskPay = window.TaskPay || {}));
