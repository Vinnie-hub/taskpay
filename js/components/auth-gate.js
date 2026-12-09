/**
 * LipaHub links and the "Sign up to write a review" prompt shown in the
 * review dialogs.
 */
(function (TaskPay) {
  "use strict";

  const { escapeHtml } = TaskPay.utils;
  const { registerUrl, loginUrl } = TaskPay.config.lipahub;

  function link(href, label, className) {
    return '<a class="' + className + '" href="' + href + '" target="_blank" rel="noopener noreferrer">' + label + "</a>";
  }

  function markup(kind, id, name) {
    return (
      '<div class="auth-prompt">' +
        "<h3>Sign up to write a review</h3>" +
        "<p>Create your account" + (name ? " to review " + escapeHtml(name) : "") + ", or sign in if you already have one.</p>" +
        '<div class="auth-prompt__actions">' +
          link(registerUrl, "Sign up", "btn btn--primary") +
          link(loginUrl, "Sign in", "btn btn--secondary") +
        "</div>" +
      "</div>"
    );
  }

  /** True when review dialogs should show the review form instead of the prompt. */
  function canReview() {
    return TaskPay.config.allowGuestReviews === true;
  }

  TaskPay.authGate = { markup, canReview };
})((window.TaskPay = window.TaskPay || {}));
