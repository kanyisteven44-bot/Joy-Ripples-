# Joy Ripples Resort

Responsive static website in the approved forest-green, copper and cream design.

Run locally: `python3 -m http.server 8000 --directory dist`.

Deploy the `dist/` folder. No build or dependencies required.

The enquiry forms prepare a reviewable request which visitors can explicitly send to the resort through WhatsApp; submitting the form does not transmit the enquiry automatically. Pricing in the dining catalogue is indicative, not an approved Joy Ripples rate card. The service pages and gallery use client-supplied resort photography. Current bedroom photographs, accommodation rates and visit arrangements must be confirmed directly with the resort.

Validation: `python3 scripts/check-site.py` and `node scripts/check-enquiries.cjs`.
