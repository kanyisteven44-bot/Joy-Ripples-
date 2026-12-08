# Joy Ripples Resort

Responsive static website in the approved Design 21 cinematic style: white, charcoal, restrained champagne accents and authentic resort photography. The compact mobile typography uses readable body text, smaller headings and 44px tap targets.

Run locally: `python3 -m http.server 8000 --directory dist`.

Deploy the `dist/` folder. No build or dependencies required.

The reservation page collects stay dates and guest details and previews the enquiry on the same page. Guests can edit it, copy it or open it in WhatsApp to send to the resort. The general visit enquiry on the Contact page supports prefilled service, date and guest information. The resort confirms availability, rates and arrangements directly. Dining catalogue prices are indicative. The service pages and gallery use client-supplied resort photography.

Validation: `python3 scripts/check-site.py` and `node scripts/check-enquiries.cjs`.
