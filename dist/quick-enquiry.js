// Preview each quick enquiry locally. Guests can edit the message before choosing to open WhatsApp.
// Without JavaScript, the named service still opens the contact planner.
(function () {
  function label(field) {
    var l = field.closest('label');
    if (!l) return field.name;
    var text = '';
    l.childNodes.forEach(function (n) { if (n.nodeType === 3) text += n.textContent; });
    return text.trim() || field.name;
  }
  function niceDate(value) {
    var d = new Date(value + 'T00:00:00');
    return isNaN(d) ? value : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = new Date();
  var min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  document.querySelectorAll('form[data-whatsapp]').forEach(function (form, index) {
    var review = document.createElement('div');
    review.className = 'jr-quick-review';
    review.hidden = true;
    var id = 'jr-message-' + index;
    review.innerHTML = '<label for="' + id + '">Your message<textarea id="' + id + '" rows="7" maxlength="2000"></textarea></label><p class="jr-quick-note">Nothing has been sent. Check the details, then open WhatsApp to send the message yourself.</p><a class="button" target="_blank" rel="noopener noreferrer">Open WhatsApp</a><button class="jr-review-edit" type="button">Edit enquiry details</button>';
    form.appendChild(review);
    var message = review.querySelector('textarea'), send = review.querySelector('a');
    var submit = form.querySelector('button[type=submit]');
    function updateLink() {
      var value = message.value.trim();
      if (value) {
        send.href = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(value);
        send.removeAttribute('aria-disabled');
      } else {
        send.removeAttribute('href');
        send.setAttribute('aria-disabled','true');
      }
    }
    function clearReview() { review.hidden = true; message.value = ''; send.removeAttribute('href'); submit.setAttribute('aria-expanded','false'); }
    submit.setAttribute('aria-expanded','false');
    form.querySelectorAll('input, select').forEach(function (field) {
      if (field.type === 'date') field.min = min;
      field.addEventListener('input', clearReview);
      field.addEventListener('change', clearReview);
    });
    message.addEventListener('input', updateLink);
    review.querySelector('button').addEventListener('click', function () {clearReview();submit.focus();});
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [form.dataset.intro || 'Hello Joy Ripples,'];
      var extras = [];
      form.querySelectorAll('input, select').forEach(function (field) {
        if (field.type === 'hidden' || field.type === 'submit') return;
        if (field.type === 'checkbox') { if (field.checked) extras.push(field.value); return; }
        var v = (field.value || '').trim();
        if (!v) return;
        if (field.type === 'date') v = niceDate(v);
        lines.push('• ' + label(field) + ': ' + v);
      });
      if (extras.length) lines.push('• Also interested in: ' + extras.join(', '));
      lines.push('Please confirm availability and a written quote. Thank you.');
      message.value = lines.join('\n');
      updateLink();
      review.hidden = false;
      submit.setAttribute('aria-expanded','true');
      message.focus();
    });
  });
})();
