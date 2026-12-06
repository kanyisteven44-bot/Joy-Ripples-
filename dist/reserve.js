/* Date validation for the reservation enquiry; the contact page completes the request. */
(() => {
  const form = document.querySelector('#reserve-form');
  if (!form) return;
  const arrival = document.querySelector('#arrival-date');
  const departure = document.querySelector('#departure-date');
  const today = new Date();
  const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  arrival.min = localDate;
  function validateDates() {
    if (arrival.value) {
      const next = new Date(`${arrival.value}T00:00:00Z`);
      next.setUTCDate(next.getUTCDate() + 1);
      departure.min = next.toISOString().slice(0, 10);
    } else departure.min = localDate;
    departure.setCustomValidity(departure.value && arrival.value && departure.value <= arrival.value ? 'Check-out must be after check-in.' : '');
  }
  arrival.addEventListener('input', validateDates);
  departure.addEventListener('input', validateDates);
  form.addEventListener('submit', event => { validateDates(); if (!form.reportValidity()) event.preventDefault(); });
  validateDates();
})();
