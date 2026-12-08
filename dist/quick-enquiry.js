// Quick enquiry boxes: turn the form into a ready-to-send WhatsApp message.
// Without JavaScript the form still works and opens the contact page.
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
    if (isNaN(d)) return value;
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = new Date();
  var min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  document.querySelectorAll('form[data-whatsapp]').forEach(function (form) {
    form.querySelectorAll('input[type=date]').forEach(function (d) { d.min = min; });
    form.addEventListener('submit', function (e) {
      if (!form.reportValidity()) return;
      e.preventDefault();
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
      lines.push('Thank you.');
      var url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
      var win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url;
    });
  });
})();
