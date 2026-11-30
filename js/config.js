/* Beauty Exhibit — site config.
 *
 * CALL_OPEN is the one switch for the entry offer.
 * false: show “Call paused” and a waitlist mailto. Do not put a
 *   Stripe URL into the page.
 * true: restore the $5 pay button exactly as it works when a call is open.
 *
 * STRIPE_PAYMENT_LINK must stay empty while the call is paused.
 * Restore the live $5 Payment Link only when a call opens and the
 * money rule is met. After payment, Stripe redirects to /submit-w9q4/.
 * The prior live link and the date it was set are recorded in LOG.md.
 * Do not put a Payment Link in this file or in the HTML while
 * CALL_OPEN is false.
 *
 * SUBMIT_TARGET is the address artists use to send work after paying.
 * Change that one line if the inbox ever moves.
 */
(function (root) {
  "use strict";

  var CALL_OPEN = false;

  // Empty while the call is paused. Restore only when a call opens.
  // Thanks/submit page on this site: /submit-w9q4/
  var STRIPE_PAYMENT_LINK = "";
  var SUBMIT_TARGET = "mailto:winterlight@agentmail.to";
  var WAITLIST_SUBJECT = "Tell me when Beauty Exhibit opens a call";

  root.BE_CONFIG = {
    callOpen: CALL_OPEN,
    stripePaymentLink: STRIPE_PAYMENT_LINK,
    stripeIsPlaceholder: !STRIPE_PAYMENT_LINK || STRIPE_PAYMENT_LINK.indexOf("PLACEHOLDER") !== -1,
    submitTarget: SUBMIT_TARGET,
    submitEmail: "winterlight@agentmail.to",
    waitlistSubject: WAITLIST_SUBJECT,
    waitlistMailtoHref:
      "mailto:winterlight@agentmail.to?subject=" +
      encodeURIComponent(WAITLIST_SUBJECT),
    priceLabel: "$5",
    siteName: "Beauty Exhibit",
    siteUrl: "https://beautyexhibit.art/"
  };
})(window);
