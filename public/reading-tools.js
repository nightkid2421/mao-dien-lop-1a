// Printing stays on this device; no answers or learner data are sent anywhere.
for (const button of document.querySelectorAll('[data-print-lesson]')) {
  button.hidden = false;
  button.addEventListener('click', () => window.print());
}
