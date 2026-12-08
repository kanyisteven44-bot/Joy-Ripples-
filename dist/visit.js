/* Joy Ripples visit planner: a private, editable enquiry brief before WhatsApp. */
(function () {
  'use strict';

  const services = {
    'Food & drinks': {
      hint: 'Plan a table, garden meal or group refreshments with the team.',
      fields: [
        { id: 'meal', label: 'Meal or occasion', type: 'select', options: ['Breakfast / refreshments', 'Lunch', 'Dinner', 'Family or group meal', 'Discuss options'] },
        { id: 'time', label: 'Preferred meal time', type: 'time' },
        { id: 'diet', label: 'Dietary requirements', type: 'text', placeholder: 'e.g. vegetarian meals or allergies' },
      ],
    },
    'Accommodation': {
      hint: 'Share the dates and preferred room arrangements so the resort can confirm availability.',
      fields: [
        { id: 'departure', label: 'Departure date', type: 'date' },
        { id: 'rooms', label: 'Rooms requested', type: 'number', min: 1, max: 1000 },
        { id: 'children', label: 'Children in your group', type: 'number', min: 0, max: 10000 },
        { id: 'meals', label: 'Meal preferences', type: 'select', options: ['Room only', 'Breakfast', 'Breakfast and dinner', 'All meals', 'Discuss options'] },
      ],
    },
    'Camping': {
      hint: 'Tell us how you plan to camp so the resort can confirm the site, equipment and facilities.',
      fields: [
        { id: 'departure', label: 'Departure date', type: 'date' },
        { id: 'tent', label: 'Tent arrangements', type: 'select', options: ['Bringing my own tent', 'Ask about tent arrangements', 'Organised group camping', 'Discuss options'] },
        { id: 'tents', label: 'Number of tents', type: 'number', min: 1, max: 1000 },
        { id: 'meals', label: 'Meal preferences', type: 'select', options: ['Arrange our own meals', 'Request meals from the resort', 'Discuss options'] },
      ],
    },
    'Venue hire for events': {
      hint: 'Share the type of occasion, preferred times and arrangements you would like to discuss.',
      fields: [
        { id: 'occasion', label: 'Type of occasion', type: 'select', options: ['Wedding enquiry', 'Birthday or anniversary', 'Graduation', 'Family gathering', 'Church or community gathering', 'Corporate meeting or retreat', 'Other occasion'] },
        { id: 'time', label: 'Preferred start time', type: 'time' },
        { id: 'duration', label: 'Expected duration', type: 'select', options: ['Half day', 'Full day', 'Evening', 'Multiple days', 'Flexible'] },
        { id: 'setup', label: 'Setup and catering needs', type: 'text', placeholder: 'e.g. marquee, seating, meals' },
      ],
    },
    'Outside catering': {
      hint: 'Request a tailored food and service quotation for the venue of your choice.',
      fields: [
        { id: 'location', label: 'Event location', type: 'text', placeholder: 'Venue or town' },
        { id: 'occasion', label: 'Type of occasion', type: 'select', options: ['Private celebration', 'Wedding enquiry', 'Meeting or corporate event', 'Church or community gathering', 'Other occasion'] },
        { id: 'time', label: 'Preferred serving time', type: 'time' },
        { id: 'service-style', label: 'Service preference', type: 'select', options: ['Buffet request', 'Plated meal request', 'Refreshments', 'Discuss options'] },
      ],
    },
    'Team building': {
      hint: 'Plan around the purpose of your group, the time available and the arrangements you need.',
      fields: [
        { id: 'group', label: 'Group type', type: 'select', options: ['Workplace or corporate team', 'Church or community group', 'Family or friends', 'School or organised group', 'Other group'] },
        { id: 'duration', label: 'Preferred duration', type: 'select', options: ['Half day', 'Full day', 'Overnight retreat', 'Multiple days', 'Flexible'] },
        { id: 'goals', label: 'Goals or activity preferences', type: 'text', placeholder: 'e.g. teamwork, fellowship or reflection' },
        { id: 'meals', label: 'Refreshments and meals', type: 'select', options: ['Refreshments', 'Lunch', 'Meals and refreshments', 'Discuss options'] },
      ],
    },
    'Directions & arrival': {
      hint: 'Ask for local road or gate access guidance, or confirm your expected arrival.',
      fields: [
        { id: 'origin', label: 'Travelling from', type: 'text', placeholder: 'Town or area' },
        { id: 'time', label: 'Expected arrival time', type: 'time' },
      ],
    },
  };
  const recipients = {
    isaac: { name: 'Isaac', full: 'Isaac Kinyanjui', phone: '254722693407' },
    joyce: { name: 'Joyce', full: 'Joyce Kinyanjui', phone: '254722165863' },
  };
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const clean = value => String(value ?? '').trim();
  const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
  const localToday = (now = new Date()) => [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  function followingDay(value) {
    if (!validDate(value)) return '';
    const date = new Date(`${value}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + 1);
    return date.toISOString().slice(0, 10);
  }
  function displayDate(value) {
    if (!value) return 'To be discussed';
    return new Intl.DateTimeFormat('en-KE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
  }
  function valueFor(field, raw, date, today) {
    const value = clean(raw);
    if (!value) return '';
    if (field.type === 'select' && !field.options.includes(value)) throw new Error(`Choose a valid ${field.label.toLowerCase()}.`);
    if (field.type === 'number' && (!/^\d+$/.test(value) || Number(value) < field.min || Number(value) > field.max)) throw new Error(`Check ${field.label.toLowerCase()}.`);
    if (field.type === 'date') {
      if (!validDate(value) || value < today || (date && value <= date)) throw new Error('Departure must be after the arrival date and cannot be in the past.');
      return displayDate(value);
    }
    if (field.type === 'time' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new Error(`Check ${field.label.toLowerCase()}.`);
    return value.slice(0, 300);
  }
  function buildVisitEnquiry(input, today = localToday()) {
    const recipient = recipients[own(recipients, input.recipient) ? input.recipient : 'isaac'];
    const service = clean(input.service);
    if (!own(services, service)) throw new Error('Choose a valid experience.');
    const name = clean(input.name).slice(0, 100);
    if (!name) throw new Error('Please enter your name.');
    const date = clean(input.date);
    if (date && (!validDate(date) || date < today)) throw new Error('Choose a valid date that is not in the past.');
    const guests = clean(input.guests);
    if ((service !== 'Directions & arrival' || guests) && (!/^\d+$/.test(guests) || Number(guests) < 1 || Number(guests) > 10000)) throw new Error('Enter a valid number of guests.');
    const arrival = service === 'Accommodation' || service === 'Camping' ? 'Arrival date' : 'Preferred date';
    const rows = [ ['Name', name], ['Experience', service], [arrival, displayDate(date)] ];
    if (guests) rows.push(['Guests', guests]);
    for (const field of services[service].fields) {
      const value = valueFor(field, input.extras?.[field.id], date, today);
      if (value) rows.push([field.label, value]);
    }
    const details = clean(input.details).slice(0, 2000);
    if (details) rows.push(['Additional details', details]);
    const message = `Hello ${recipient.name}, I would like to enquire about Joy Ripples Resort.\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nPlease confirm availability, arrangements and rates. Thank you.`;
    return { rows, message, recipient, href: `https://wa.me/${recipient.phone}?text=${encodeURIComponent(message)}` };
  }

  function bindReview(form, makeBrief, editField) {
    const q = selector => form.querySelector(selector);
    const result = q('#result'), copy = q('#copy'), reviewText = q('#review-message');
    const reviewRows = q('#review-rows'), reviewContact = q('#review-contact');
    const reviewLink = q('#review-whatsapp'), reviewError = q('#visit-error');
    let draft = '';

    function invalidateReview() {
      result.hidden = true;
      copy.textContent = 'Copy enquiry';
      reviewLink.removeAttribute('href');
      reviewError.hidden = true;
      draft = '';
    }
    form.addEventListener('input', invalidateReview);
    form.addEventListener('change', invalidateReview);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      try {
        const brief = makeBrief();
        draft = brief.message;
        reviewRows.replaceChildren();
        for (const [label, value] of brief.rows) {
          const term = document.createElement('dt'); term.textContent = label;
          const description = document.createElement('dd'); description.textContent = value;
          reviewRows.append(term, description);
        }
        reviewContact.textContent = `To ${brief.recipient.full}`;
        reviewText.textContent = draft;
        reviewLink.href = brief.href;
        result.hidden = false;
        reviewError.hidden = true;
        result.focus({ preventScroll: true });
        result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      } catch (error) {
        invalidateReview();
        reviewError.textContent = error.message;
        reviewError.hidden = false;
        reviewError.focus();
      }
    });
    q('#review-edit').addEventListener('click', () => { invalidateReview(); editField.focus(); });
    copy.addEventListener('click', async () => {
      if (!draft) return;
      try { await navigator.clipboard.writeText(draft); copy.textContent = 'Enquiry copied'; }
      catch { copy.textContent = 'Select the message to copy'; q('#review-plain').open = true; reviewText.focus(); }
    });
  }

  function initVisit() {
    const form = document.querySelector('#enquiry');
    if (!form) return;
    const q = selector => form.querySelector(selector);
    const service = q('#service'), date = q('#date'), guests = q('#guests'), name = q('#name'), details = q('#details');
    const extras = q('#visit-extra-fields');
    const params = new URLSearchParams(location.search);
    const requested = params.get('service');
    if (own(services, requested)) service.value = requested;
    const today = localToday();
    date.min = today;
    const preferred = params.get('date');
    if (validDate(preferred || '') && preferred >= today) date.value = preferred;
    const count = Number(params.get('guests'));
    if (Number.isInteger(count) && count >= 1 && count <= 10000) guests.value = String(count);
    let currentService = '';
    const savedExtras = new Map();
    const requestedDeparture = params.get('departure');
    if ((requested === 'Accommodation' || requested === 'Camping') && validDate(requestedDeparture || '') && requestedDeparture >= today && (!date.value || requestedDeparture > date.value)) {
      savedExtras.set(requested, { departure: requestedDeparture });
    }
    function collectExtras() {
      return Object.fromEntries([...extras.querySelectorAll('[data-visit-field]')].map(el => [el.dataset.visitField, el.value]));
    }
    function updateDeparture() {
      const departure = extras.querySelector('[data-visit-field="departure"]');
      if (!departure) return;
      departure.min = date.value ? followingDay(date.value) : today;
      departure.setCustomValidity(departure.value && date.value && departure.value <= date.value ? 'Departure must be after arrival.' : '');
    }
    function renderExtras() {
      if (currentService) savedExtras.set(currentService, collectExtras());
      currentService = service.value;
      if (!own(services, currentService)) return;
      const config = services[currentService];
      q('#service-hint').textContent = config.hint;
      const arrival = currentService === 'Accommodation' || currentService === 'Camping';
      q('#visit-date-label').textContent = arrival ? 'Arrival date (optional)' : 'Preferred date (optional)';
      guests.required = currentService !== 'Directions & arrival';
      q('#visit-guests-label').textContent = guests.required ? 'Number of guests' : 'Number of guests (optional)';
      extras.replaceChildren();
      const saved = savedExtras.get(currentService) || {};
      for (const field of config.fields) {
        const wrapper = document.createElement('div');
        wrapper.className = 'field visit-extra-field';
        const id = `visit-extra-${field.id}`;
        const label = document.createElement('label');
        label.htmlFor = id; label.textContent = field.label;
        const el = document.createElement(field.type === 'select' ? 'select' : 'input');
        el.id = id; el.dataset.visitField = field.id;
        if (field.type === 'select') {
          const blank = document.createElement('option'); blank.value = ''; blank.textContent = 'Select if known'; el.append(blank);
          for (const item of field.options) {
            const option = document.createElement('option'); option.value = item; option.textContent = item; el.append(option);
          }
        } else {
          el.type = field.type;
          if (field.type === 'number') { el.min = String(field.min); el.max = String(field.max); el.step = '1'; el.inputMode = 'numeric'; }
          if (field.type === 'text') { el.maxLength = 300; el.placeholder = field.placeholder || ''; }
        }
        if (saved[field.id]) el.value = saved[field.id];
        wrapper.append(label, el); extras.append(wrapper);
        if (field.id === 'departure') el.addEventListener('change', updateDeparture);
      }
      updateDeparture();
    }
    service.addEventListener('change', renderExtras);
    date.addEventListener('input', updateDeparture);
    renderExtras();
    bindReview(form, () => buildVisitEnquiry({
      service: service.value, name: name.value, date: date.value, guests: guests.value,
      recipient: q('#recipient').value, details: details.value, extras: collectExtras(),
    }), service);
  }

  function initStay() {
    const form = document.querySelector('#reserve-form');
    if (!form) return;
    const q = selector => form.querySelector(selector);
    const arrival = q('#arrival-date'), departure = q('#departure-date'), guests = q('#reserve-guests');
    const name = q('#name'), duration = q('#stay-duration');
    const today = localToday();
    arrival.min = today;

    function updateDates() {
      departure.min = followingDay(arrival.value) || today;
      const datesInOrder = validDate(arrival.value) && validDate(departure.value) && departure.value > arrival.value;
      const nights = datesInOrder ? (Date.parse(departure.value) - Date.parse(arrival.value)) / 86400000 : 0;
      duration.textContent = nights ? `${nights} ${nights === 1 ? 'night' : 'nights'}` : '';
      departure.setCustomValidity(departure.value && arrival.value && departure.value <= arrival.value ? 'Check-out must be after check-in.' : '');
    }
    arrival.addEventListener('input', updateDates);
    departure.addEventListener('input', updateDates);
    updateDates();
    bindReview(form, () => buildVisitEnquiry({
      service: 'Accommodation', name: name.value, date: arrival.value, guests: guests.value,
      recipient: q('#recipient').value, details: q('#details').value, extras: { departure: departure.value },
    }), arrival);
    name.disabled = false;
    q('#stay-name-field').hidden = false;
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { buildVisitEnquiry, localToday, followingDay, services };
  if (typeof document !== 'undefined') {
    initVisit();
    initStay();
  }
})();
