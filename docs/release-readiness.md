# Guest website readiness — 26 November 2026

## Verified in this pass

- Clear direct navigation for Home, Dining, Catering, Gatherings, Gallery and Contact. Experiences remain linked from Home and the footer.
- Four service shortcuts on Home and a grouped footer on every main page.
- All page links, anchors, image paths, scripts, unique IDs and main headings checked with `python scripts/check-site.py`.
- General, cart and catering enquiry recipients and message encoding checked with `node scripts/check-enquiries.cjs`.
- Invalid visible cart quantities block the WhatsApp handoff. Editing a general enquiry or cart form hides the previous handoff link.
- Phone-sized browser checks at 320 and 390 CSS pixel iframe widths covered navigation, Home/Catering/Contact overflow, guest estimates and cart access. This is browser emulation, not a physical-device certification.
- Custom missing-page screen and direct-call fallback when JavaScript is unavailable.

## What the website currently does

It presents the resort and prepares WhatsApp enquiries for visitors to review and send. It does not process payments, confirm bookings, check live availability or create a resort-managed order record. Cart selections are stored locally on the visitor's device; guest contact and event fields are not stored by these scripts.

## Outstanding resort approval

The catalogue is a sample. Research-based estimate prices are not official Joy Ripples prices. A customer-ready operational menu requires approved dishes, variants, prices, ingredients and availability. Catering requires confirmed inclusions, service areas, minimums and fees. Accurate visiting information needs a verified location/map link and opening hours. Accommodation needs room photographs and details. Booking, deposit and cancellation terms must come from the resort.

These gaps prevent calling the website fully ready for taking confirmed orders or bookings. It remains a live enquiry website pending approved business content.

## 26 November: camping and stay journeys

Added dedicated accommodation, camping and team-building pages; consistent nine-link navigation; six homepage shortcuts; regional arrival guidance with entrance-pin request; camping and directions enquiry types. One clearly labelled stock bedroom image is illustrative only. No official star rating or unverified room facility is claimed.

Checks: all 11 HTML pages pass local links, headings, IDs and asset checks; contact/cart/catering WhatsApp preparation regression checks pass for both recipients; browser confirms camping preselection and helper text; ten phone iframe layouts (320/390 px for home, stay, camping, team building and contact) have no horizontal overflow. Expanded phone navigation reaches all pages. No WhatsApp messages sent.

Still needed from the resort: exact entrance pin, opening hours, actual room photos/details, approved menu and prices, package inclusions, tent availability and site facilities, booking/deposit/cancellation terms.

## International and investor enquiry presentation

Added About, Investment & Partnerships and printable Resort Overview pages. Added shared utility links, homepage partnership introduction and international phone/time-zone guidance. Dedicated introduction form supports investment, commercial and group enquiries, country, organisation and preferred meeting time, with WhatsApp preparation for either contact. No automatic messages or financial transactions; no visitor details stored.

Validation: 14 pages pass local headings, IDs, links and asset checks. Existing contact/cart/catering regression checks pass. New partnership tests pass for both recipients, international text encoding, required fields and stale result invalidation. Browser verifies enquiry-topic selection and phone layout at 320/390 px for Home, About, Investment and Overview (eight combinations), with no horizontal overflow. Print action and print-specific layout are implemented; actual PDF output was not visually inspected.

This is an investor introduction website, not an evidence-backed investment prospectus. Owner-verified legal identity, operating evidence, funding ask and use of funds remain required for a substantive investment case.

## Guest-first hospitality refinement

Removed the off-brief investment page, public links, introduction script and its test/checklist. Retained a guest-focused About page and printable resort overview. Rebuilt the homepage around an enquiry planner, editorial resort welcome, camping/dining/celebration cards, stay and team stories, catering feature, actual-photo gallery and practical arrival FAQs. Shared grouped navigation reduces top-level choices and supports keyboard disclosure/escape. Added sitemap and robots declarations for the actual public guest pages.

Checks: 13 pages pass headings, links, IDs and assets. Existing enquiry regression checks pass. Browser verifies planner service/date/guest handoff, desktop and phone submenu navigation; Home, Camping, Dining and Contact fit 320/390px iframe widths without horizontal overflow. No WhatsApp messages sent.

## Photographic visual refinement

Added a dedicated visual stylesheet: photographic dining, contact and gallery mastheads; image-backed closing sections; layered home welcome photographs; larger story images; refined typography, crops and subtle backgrounds. Preserved the approved brown/ivory/copper palette and real resort photographs. Phone dining tabs now wrap instead of showing a horizontal scrollbar.

Checks: all 13 pages and local photo assets pass. Browser inspected dining masthead and phone photo/text treatment. Home, Dining, Contact and Gallery fit 320/390px iframe widths without horizontal page overflow. No business content or enquiry logic changed.

## 3 December: page-by-page guest journey and map refinement

Reviewed all twelve guest pages plus the missing-page screen. Added Home and Directions to shared navigation, exact-page indicators, footer arrival links, and tailored closing enquiries for About, Stay, Camping and Team Building. Moved the Gatherings closing invitation after its outdoor options. Improved form spacing, button targets, text contrast, print treatment and phone/tablet layout while retaining resort photographs and existing enquiry behaviour.

Replaced the inline map styling with a responsive map card on Contact and Home. The Google Maps embed visibly resolves to Joy Ripples in Karandi. This remains a provider search result, not an owner-verified entrance pin; arrival-pin requests and the explicit qualification remain visible.

Validation: existing structural checks pass for all 13 pages; contact/cart/catering regression checks pass for both recipients; JavaScript syntax and whitespace checks pass. Browser inspection confirms the desktop homepage and arrival map. All 12 guest pages fit 320, 390 and 768px iframe widths without horizontal overflow (36 combinations). Tested phone navigation through its Stay & Camp disclosure to Camping. Supplied image paths pass static checks; the empty gallery dialog image has no source until a photograph is opened. No messages sent, bookings made or payments taken.

Business readiness remains dependent on approved menu/rates, actual room details/photos, opening hours, booking terms and a confirmed entrance pin. This release does not add online booking inventory or payments.

## 3 December: researched photographic upgrade

Added two sourced, licensed Unsplash photographs (camping by Elijah Austin, dining by Pavel Gromov), local WebP assets and smaller responsive derivatives. Visible captions distinguish every new stock use from real resort photographs. Added photography credits, an experience ribbon, asymmetric homepage cards, a real-garden interlude, a camping hero and dining/catering/experiences editorials. Source research, asset provenance, rejected sources and verification are recorded in photographic-design-research.md. Existing gallery and enquiry behavior are preserved.

Validation: 14-page structural checks and both-recipient enquiry regression checks pass. Browser inspected the desktop redesign and verified 36 width/page combinations without horizontal overflow. Vercel publication is verified separately against the resulting commit.

## 3 December: supplied group-day footage

Extracted three selected still photographs at 3, 58 and 101 seconds from the newly supplied 117.94-second portrait video. Added optimized WebP images to Home, Team Building, Gatherings and the gallery, with honest video-still captions and portrait framing. The original video and its audio are not published. The team-building hero now uses supplied footage instead of the older posed group photo.

Checks: all 14 pages pass headings/IDs/links/assets/scripts validation; contact/cart/catering regression checks pass. Browser checks confirm the hero crop and gallery dialog with the new image/caption. Four changed visual pages fit 320/390/768px iframe widths without horizontal overflow (12 combinations). No messages sent or bookings made.

Custom domain status was checked separately: joyripples.co.ke is not attached to the Vercel project, and the provider configuration check reports misconfigured DNS. Production remains joyripples.vercel.app. Canonical links remain on the working production domain until the custom domain is verified.

## 3 December: guest-facing page and photography refresh

- Updated headings and introductory copy across every page, with clear service-specific calls to action. Simplified the homepage and made actual resort photos the primary imagery, including the gardens, real food and group gatherings. Illustrative camping and room imagery stays clearly identified.
- Added two newly selected, optimized WebP frames from the supplied group-activity video (18 and 82 seconds) to the gallery and relevant service pages. No video/audio was published. Added an accessible live gallery photograph count.
- Improved responsive navigation at tablet sizes, image crops, cards, booking-enquiry framing and visual hierarchy using the established warm palette with a restrained garden-green accent. Added a real resort-sign arrival photo and enquiry action.
- Localized page titles, descriptions, sharing photographs and lodging-business structured data using known public details only. Vercel now reports the custom apex domain attached and verified. A public Nyandarua County Government post independently places Joy Ripples Resort in Karandi, Laikipia County, but an exact entrance pin is still not verified.
- All 14 pages passed structural and enquiry checks. No rooms, facilities, ratings, prices, check-in times or exact coordinates have been invented. The website remains an enquiry service, not a confirmed reservation or payment system.

### Confirmed map listing

Google Maps resolved the named Joy Ripples resort listing at Jikaze Drive, off Maringat Road, Karandi, Kenya, with matching public contact number +254 722 693 407. The listing shows plus code 77QJ+8P Karandi and location 0.2882758, 36.2818103. Updated Home, Contact, About and Overview with the listed address, a property-specific official Google Maps embed and direct link, and geographic structured data. The map identifies the property; guests can still request gate access and local arrival guidance. The Google listing currently does not show a website link; the owner should add the canonical website to their Business Profile.

### Restored design and authentic photograph curation

Restored the established full-bleed photographic homepage, navigation, page hierarchy and forms from the previous published website. Retained the confirmed location and existing enquiry/cart functionality. Curated eight of the newly supplied original photographs and one carefully selected event-video still. The gallery now includes these alongside its existing 16 images, with the sharper original photos shown first. The new garden, rose, seating, marquee and celebration photographs replace repeated or illustrative photos where appropriate. The original lawn JPEG and a lighter graduated hero shading preserve the original design while keeping the background clear. The team hero uses the larger real group photograph instead of a stretched video frame. No new unverified services, rates, facilities, reviews or room images were published; the lower-quality night photograph, redundant lawn photograph and raw videos were not used as prominent marketing assets.

### Professional visit planning and enquiry review

Kept the established full-bleed design, navigation, restored original welcome photograph and real property gallery. Replaced the basic general contact enquiry with a service-aware planner covering dining, accommodation, camping, venue hire, catering, team building and arrival questions. Service-specific optional fields collect appropriate details such as arrival/departure dates, rooms requested, guest requirements, meal preferences, tent arrangements, event location or occasion, setup and group objectives. Guests choose Isaac or Joyce, review the exact brief in the website, edit it, copy it or explicitly continue to WhatsApp. No message is sent or externally opened automatically, no personal information is stored by the website, and availability/rates are not presented as confirmed. Dates are validated against the guest's local day; optional departure dates must be after arrival. Directions can be requested without a date or guest count.

Improved the contact section's visual hierarchy using the existing typography and palette, and made the first hero text immediately visible. Prioritised the correct hero image on each page instead of preloading unrelated photographs. The first gallery row loads without lazy placeholders. Structural validation now includes stylesheets, preloads, responsive image sources and full-size gallery asset paths. Enquiry regression tests cover all seven services for both contact recipients, invalid dates/options/counts, message encoding and no automatic external navigation; the cart and catering tests remain intact.

## 8 December: packages, nearby, privacy, WhatsApp, events production, speed

- **Faster pages:** 32 large photos resized/recompressed (same names and dimensions where already ≤1600px; about 3.3 MB lighter). Logo reduced from 60 KB to 14 KB (it loads on every page).
- **Getaways & packages** (`packages.html`): weekend getaway, garden day out, team retreat, camping weekend and garden celebrations, each with "Rates on request · confirmed by the resort" and a button that prefills the matching enquiry. Resort photos only. No prices are claimed.
- **Things to do nearby** (`nearby.html`): Thomson's Falls, Lake Ol Bolossat, Nyahururu and the Laikipia countryside, without travel-time claims; a slow-day itinerary at the resort.
- **Privacy notice** (`privacy.html`) describing what the forms do (prepare WhatsApp messages on the device, nothing stored by the site), the dining cart in local storage, anonymous visit statistics and how to ask for correction or deletion (Kenya Data Protection Act, 2019).
- **WhatsApp button** on every page (above the phone visit bar; raised on Dining and Catering where the cart bar sits).
- **Events:** "Sound, stage & lighting" section on Gatherings introducing Sound Fusion Ltd as event production partner.
- **Visit statistics:** Vercel Web Analytics script on every page. It counts visits only after Web Analytics is enabled for the project in the Vercel dashboard; until then the script returns 404 harmlessly. `check-site.py` now skips `/_vercel/` paths.
- Menu (Experience group), footer and sitemap link the new pages; phone visit-bar labels set per new page.

Checks: 18 pages pass headings, IDs, links, anchors and assets; enquiry regression checks pass; 144 rendered-layout checks (18 pages × 8 widths) flag nothing. Browser screenshots reviewed for Packages, Events and Dining on desktop and phone.

Still needed from the resort: approved prices for the packages, room photos/details, opening hours, exact entrance pin and booking/deposit terms. Confirm the Sound Fusion partnership wording with the resort before publishing.
