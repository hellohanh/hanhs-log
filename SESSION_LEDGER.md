# SESSION LEDGER — Hanh's Log
> Append-only. Never overwrite. One entry per session.

---

## Session 1 — 2026-10-09

**Goal:**
- Start Hanh's Log, the umbrella app for Wanderlog and the new Savorlog.
- Work out logistics and milestones.
- Set up a safer way of shipping than Wanderlog had.
- Build the foundation and the splash page.

**Decisions made:**
- E1–E22 recorded in SKILL.md, including:
  - the name and sections, the stack, the address, the MICHELIN-style look and dark mode;
  - the city search, Savorlog levels, sharing and the 20 km "in city" rule;
  - the PR-and-preview working agreement;
  - the flight path, scroll-driven flight, fade timing and the 1080 × 800 desktop layout;
  - sign-in hardening and the milestone order.

**Built and merged (all through pull requests with previews and green checks):**
- PR #1: build, deploy and pull-request preview pipeline.
- PR #2: database safeguards.
  - numbered migrations and a rules checker;
  - an approval-gated migrations workflow with a backup first;
  - nightly gpg-encrypted backups;
  - a read-only inspect workflow.
- PR #3: live schema snapshot workflow.
- PR #4: tests on every pull request.
  - two-person security tests (34 checks against the real live rules);
  - browser tests at phone, laptop and 150% zoom.
- PR #5: Milestone 1 foundation, plus Milestone 2 splash.
  - foundation: design tokens, light and dark mode, header, routes, sign-in, PWA;
  - splash: plane on Hanh's 66-dot route, hand-over to the painted plane, panels, city search results page.
- PR #6: splash desktop layout to Hanh's spec.
  - 1080 × 800 container, picture 40px down, panel 20px from the left with its bottom at 780px;
  - Where to? section pinned right under the picture, with its dark background fading in on landing.
- PR #7: sign-in switched on via GitHub Secrets.
  - the address is tidied automatically;
  - a mistyped setting can no longer blank the site;
  - errors name the address tried;
  - Hanh tested sign-in and sign-out end to end on the preview.

**Design work:**
- Splash mockup canvas, versions 1–12 (light, dark, phone).
- Inline flight-path editor, used by Hanh to map the 66-point route.
- Inline fade tuner, with dots that can be deleted, used to set the fade timing.

**Lessons:** L1–L13 recorded in SKILL.md.

**Open questions:**
- Q1: the splash phone layout (parked).
- Q2: the milestone 3 checklist.

**Stop Protocol completed:** zip `S001 OCT 9 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** Milestone 3, Wanderlog trips and map inside Hanh's Log. First lay out its checklist (from today's Wanderlog features) for Hanh to approve before any code.

---

## Session 2 — 2026-10-09 to 2026-10-10

**Goal:**
- Get caught up from the S001 zip, then start Milestone 3 (Wanderlog trips and map).
- Design one pin standard for Wanderlog and Savorlog.

**Decisions made:** E23–E34 recorded in SKILL.md (E13 replaced by E33). Highlights:
- Segoe UI on Wanderlog and Savorlog pages only (E23); desktop monitor 2560 × 1440 first (E24).
- M3 plan and order (E25); people by first name, owner-only remove/reset, owner and invite link protected (E26).
- Pin standard (E28–E34): teardrop pins, a 36 px MICHELIN pin with our own flower, Google icons plus Hanh's 43 drawings, a collapsed three-level pinned list, all non-food categories, and Nom-Nom (cuisine › dish, colour by region). Full detail in docs/pin-standard.md.

**Built and merged (all through pull requests with previews and green checks):**
- PR #8: Session 1 Stop Protocol docs.
- PR #9: Segoe UI fonts on Wanderlog and Savorlog pages.
- PR #10: Google Maps key and Map ID passed into builds; "Build settings" check in each run summary.
- PR #11: M3 step 1, the trip list at `/wander`; monitor size added to browser tests; stand-in Supabase for signed-in tests.
- PR #12: M3 step 2a, migration 0001 (first names, people list, owner-only remove and reset, owner/invite guard) with 28 new security checks; applied to the live database through the approval-gated workflow.
- PR #13: M3 step 2b, trip page, edit trip, Share & people, first-name prompt, invite links; people counts on trip cards.
- PR #14: this Stop Protocol (SKILL.md, README.md, SESSION_LEDGER.md, docs/pin-standard.md, 43 pin icons in `src/assets/pin-icons/`).

**Design work:**
- Canvas "Hanh's Log — Wanderlog M3 mockup": trip list and trip/map at 2560 × 1440, Share & people, pin baseline, pin shape options, and a decisions note.
- Inline previews for every pin decision; the "Nom-Nom icon review" page for the dish icons.
- Hanh's icon drawings (three sheets) traced to 43 SVGs.

**Lessons:** L14–L19 recorded in SKILL.md.

**Open questions:** Q1 (phone layout, parked), Q3 (tried it / rating), Q4 (Bib Gourmand box), Q5 (remaining cuisines' dishes), Q6 (five American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S002 OCT 10 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** M3 step 3, the real map on the trip page with the new pin standard, desktop monitor first.


---

## Session 3 — 2026-10-10

**Goal:**
- Rework the splash: start as a paper airplane that fades into the jet, with the same fade values, on a new flight path.

**Decisions made:** E35–E38 recorded in SKILL.md (E15 updated; E17 and E18 reworded). Highlights:
- Paper plane takes off and turns into the jet at 0.68 with the landing's fades (E35); 86-point path from Hanh's editor (E15).
- Hanh's new hero with no plane painted in (E36); the jet lands as itself at 935, 233, 400 wide, tilted 4.75° (E37).
- Page paper #F6EFE2 matched to the new hero, with a soft faded edge (E38).

**Built and merged (all through pull requests with previews and green checks):**
- PR #15: paper plane, new path, new hero, landed jet; splash tests updated.
- PR #16: page paper matched to the new hero and the picture's edge softened.
- PR #14: Stop Protocol docs for sessions 2 and 3 (this entry).

**Design work:**
- Inline flight-path editor (draggable points, Play/scrub, paper-to-jet slider, sizes), then the same editor on the new hero with landed-jet size and tilt.
- Before/after comparison of the hero edge (Hanh chose option B).

**Lessons:** L20–L23 recorded in SKILL.md.

**Open questions:** unchanged: Q1, Q3–Q7.

**Stop Protocol completed:** zip `S003 OCT 10 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** M3 step 3, the real map on the trip page with the new pin standard, desktop monitor first.

---

## Session 4 — 2026-10-10

**Goal:**
- Get caught up from the S003 zip, then M3 step 3: the real map on the trip page.

**Decisions made:** E39–E48 recorded in SKILL.md (E22, E25, E27, E33 and E35 updated; Q8 added). Highlights:
- **Own database, clean slate** (E39, E40):
  - Hanh's Log moved to its own Supabase project, leaving live Wanderlog's site and database untouched so the two can be compared.
  - Wanderlog's database was given back exactly as before Hanh's Log.
  - Trips are rebuilt from scratch; old pins come from Hanh's export in step 4b.
- **Trip form** (E41): a New trip popup (also used for Edit trip) with Country and Primary / Secondary / Tertiary City, plus a "✓ Map opens on" check.
- **Opening view** (E42): the map opens on the Primary City's centre at zoom 13.
- **Map controls** (E43–E46):
  - 11 map looks; Google dark is the dark-mode default.
  - Our own 3 × 4 camera control with tilt, rotate and reset.
  - Pins / No pins chip (transit pins stay).
  - The old Wanderlog's coloured HCMC districts, with a chip that shows only while a district is in view.
- **Also** (E47, E48): trip cards count sorted pins only; paper plane v2.

**Built and merged (all through pull requests with previews and green checks):**
- #18, #19: the trip map and city lookup on the shared database (superseded by #20/#22).
- #20: Wanderlog's database given back as it was (migration 0003, now archived).
- #21: Map look panel closes on pick, ×, Escape and click outside.
- #22: Hanh's Log's own database, plus:
  - the new trip form and popup;
  - backups that skip an empty database;
  - a read-only connection check on previews.
- #23: updated paper airplane (`paper-plane-v2.webp`).
- #25: opening view at zoom 13.
- #26: old Wanderlog district overlay and colours.
- #28: camera control with tilt, rotate and reset; Google dark.
- #29: Pins / No pins chip; one Satellite look.
- #30: transit pins stay with No pins; Districts chip only when a district is in view.
- #32: the camera control starts closed.
- #33: map chips (Map look, Pins, Districts) as icons only.
- #35: day tabs wrap; click a time to add an activity, travel or (later) place; activity blocks with handles and drag-to-move (migration 0003, E50).
- #34: itinerary panel on the map (days, day notes, travel legs; migration 0002), replacing the Itinerary tab (E49).
- #31: this Stop Protocol (SKILL.md E39–E48, Q8, L24–L32; README; this entry; CLAUDE.md).
- Preview-only, closed without merging: #17 (map looks side by side), #24 (opening zoom), #27 (tilt test).

**Design work:**
- Trip map mockups v1 and v2.
- New trip form mockup.
- Inline camera-control mockups: 3 × 3, then 3 × 4.
- Inline itinerary-panel mockup; inline wrapped-tabs and click-to-add mockup.
- Live preview pages for map looks, zoom and tilt.

**Lessons:** L24–L34 recorded in SKILL.md.

**Correction to Session 3's entry:** session 3's Stop Protocol docs landed in PR #14, together with session 2's.

**Open questions:** Q1 (phone layout, parked), Q5–Q7, Q8 (Google dark pins/labels need a Google Cloud style, parked). Q3 → E51, Q4 → E52.

**Stop Protocol completed:** zip `S004 OCT 10 2026 Hanhs Log.zip` produced and presented.

---

## Session 5 — 2026-10-10

M3 step 4: adding and editing pins, and scheduling them onto itinerary days. Continued straight on from Session 4's map work.

**Decisions settled:** Q3 → E51 (WTG/VIS: status, verdict, half-star rating, badge colours; anyone's status shows, most recent VIS wins, average in the card only). Q4 → E52 (no Bib Gourmand box/chip — Bib places are "Mentioned"; one MICHELIN filter chip). Plus E53 (pins added only from the Google search box, category by hand), E54 (Show-all-pins / OTD Pins model), E55 (import order), E56 (places on days: four add methods), E57 (OTD Pins fade rule, `pinFaded`).

**Shipped (all merged to main):**
- #37: No-pins keeps park names.
- #38: Pins add/edit — migration `0004_pins` (pins + pin_reviews), the Places panel, the add/edit card, pins drawn on the map, Show-all-pins and MICHELIN chips. Trip cards count pins. (E51–E55)
- #39: CI — deploy/preview emit a "Map" annotation saying whether the vector Map ID reached the build.
- #40: Places on itinerary days — migration `0005_itinerary_stops`, stops as time blocks, four ways to add (drag → day tab / timeline slot, the Add popup's Place picker, a + on each list row, the card's Add to day), OTD Pins. (E56–E57)

**Design work:** inline mockups for the WTG/VIS badges (re-shown with Hanh's colours), the MICHELIN pin levels, the add-pin form, places-on-days timeline blocks, the Add-to-day button placements.

**Diagnosed (not a code bug):** greyed tilt/rotate on Google's own looks — `VITE_GOOGLE_MAP_ID` is set and the Maps key is accepted, so the fix is a **Vector** Map ID in the **same Google Cloud project** as the key (Console change). The #39 annotation now surfaces this on every run.

**Lessons:** L35–L38 recorded in SKILL.md.

**New standing preference:** always show the merge link when something is ready to merge, without being asked.

**Open questions:** Q1 (phone layout, parked), Q5 (remaining cuisines' dishes), Q6 (five American icon names), Q7 (no lobster icon), Q8 (Google-dark pins/labels need a Google Cloud style, parked).

**Stop Protocol completed:** zip `S005 OCT 10 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** the itinerary's connectors between stops (walk/drive/Grab/transit/bike with Google times) and the day's route on the map + route popup; then step 5 (the collapsed three-level pinned list tree). Then M4 Savorlog, M5, the old-pin import (after Savorlog), M7 switch-over.

---

## Session 6 — 2026-10-11

**Goal:**
- Finish M3 (the itinerary's connectors + day route, and the pinned-list tree).
- Build all of M4 Savorlog: the shared eatery catalogue, its page, add/edit, and the family invite.

**Decisions made:**
- E58–E68 recorded in SKILL.md, including:
  - connectors between a day's stops and the day's route drawn on the map (E58, E59);
  - Savorlog = one shared, trip-independent eatery catalogue held by a single family circle, surfaced on a trip within 20 km of its cities; non-food pins stay trip-scoped; "one store", catalogue starts empty (E60);
  - anyone who can see an eatery can add/edit it; two-stage delete (a pending-deletion queue the owner confirms); all three trip cities get coordinates (E61–E63);
  - the Savorlog page (country → dish tree + map), a required location gate (country→mainland / city→zoom 13), the add/edit card with price $–$$$$ and photos (uploads → Google photo → placeholder), and the signed-in-family-only invite (E64–E68).
- Q9 (price scale) and Q10 (photos) resolved → E67.

**Built and merged (all through pull requests with previews and green checks):**
- #42: Connectors between stops — migration `0006_stop_connectors`.
- #43: Day route on the map (retired OTD Pins).
- #44: Pinned list as a collapsible tree (M3 step 5) + formal title-case on save.
- #45: Savorlog 4b data model — migration `0007_eateries` (catalogue, one circle, 20 km surfacing, two-stage delete, RLS).
- #46: Savorlog 4c — the catalogue page + the required location gate.
- #47: Savorlog 4d — add/edit eatery; migration `0008_eatery_photos` (metadata); price, photos, review, Remove→queue.
- #48: Savorlog 4e — the family invite; migration `0009_savorlog`.
- #49: Landed 4d+4e on `main` (the stacked PRs #47/#48 had merged into intermediate branches, not main).

**Design work:** inline mockups for the dashed-C connectors (heavily iterated), the day-route overlay, the Savorlog page (two directions + an interactive version), the location gate, and the add/edit eatery card with the photo fallback states.

**Lessons:** L39 (non-ASCII `\b` in Playwright name regexes; diacritic-stripping test stubs) and L40 (keep Supabase Storage buckets as one-time dashboard setup; migrate only the metadata table) recorded in SKILL.md.

**Process note:** stacked PRs merge into their base branch, not `main` — a chain targeting intermediate branches needs a final PR to `main` (that was #49). Go straight to a single land-on-main PR next time.

**Still manual on Hanh's side (not code):** run the Database-migrations workflow + approve to apply **0007, 0008, 0009**; make the public **`eatery-photos`** Storage bucket (docs/database.md) so eatery photo uploads work.

**Open questions:** Q1 (phone layout, parked), Q5 (remaining cuisines' dishes), Q6 (five American icon names), Q7 (no lobster icon), Q8 (Google-dark pins/labels, parked).

**Stop Protocol completed:** zip `S006 OCT 11 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** M5 — Savorlog on trips (surface catalogue eateries on a trip's map/Places by city; route trip food-adds into the catalogue). Then the old-Wanderlog pin import, M6 itinerary polish, M7 switch-over.

---

## Session 7 — 2026-10-11 to 2026-10-12

**Goal:**
- Build all of **M5 — Savorlog on trips**: show the catalogue's eateries on a Wanderlog trip by city, route trip food-adds into the shared catalogue, and let an eatery be scheduled onto an itinerary day.

**Decisions settled (all under E69, plan recorded in session 6):**
- Picking the **Nom-Nom** category in a trip's add card hands off to the full Savorlog add panel, saving to the shared catalogue, not a trip pin.
- A trip **shows** the catalogue's eateries within 20 km of its cities (`trip_eateries`) alongside its non-food pins; opening one uses the Savorlog edit card.
- An itinerary stop can be a trip **pin or** a Savorlog **eatery** (exactly one); a scheduled eatery must be within 20 km of a trip city.
- Pins and eateries are flattened to one `StopItem` so the whole stop UI (timeline block, edit/retime/remove, drag-and-drop, Add-popup Place picker, connectors, Day route) handles both.
- **Deferred:** M5.2b — a migration forbidding *new* food pins in `pins` — left to land with its own test rework.

**Built and merged (all through pull requests with previews and green checks):**
- #51: **M5.1 schema** — migration `0010_eatery_stops` (`itinerary_stops` references a pin **or** an eatery; 20 km rule for eatery stops; trigger `stop_pin_matches_day()` rewritten).
- #52: **M5.2 add-switch + M5.3 show-on-trip** — `PinForm.onFood` hands dining off to `SavorForm`; the trip Places panel's "Nom-Nom · from Savorlog" section (`fetchTripEateries`) and eateries drawn on the trip map; shared `EateryTree`; the map pin overlay extracted to `mapPinLayer.ts` (shared by `TripMap` and `SavorMap`).
- #53: **M5.4 schedule eateries on days** — `StopItem` / `StopKind` / `stopRef` / `parseStopRef` / `stopTarget` in `lib/itinerary.ts`; `ItineraryPanel`, `StopBlock`/`StopEdit`, the Add popup picker, drag-and-drop, connectors and the Day route all resolve a pin or an eatery; `EateryTree` rows draggable + an "Add to day" + on a trip.

**Tests:** `tests/browser/savor-trip.spec.ts` extended (trip shows eateries; Nom-Nom add-switch saves to the catalogue, not a pin; an eatery schedules onto a day carrying `eatery_id`, not `pin_id`). No new `tests/db` test this session — migration 0010 shipped in #51 with its own test; #52/#53 are front-end only. Suite green at phone / laptop / 150% zoom / monitor.

**Lessons:** none new (M5.4 landed clean; the stale-`dist` and non-ASCII-regex pitfalls were already L35/L39 from session 6).

**Still manual on Hanh's side (not code):** run the Database-migrations workflow + approve to apply **0007, 0008, 0009, 0010**; make the public **`eatery-photos`** Storage bucket (docs/database.md) so eatery photo uploads work.

**Open questions:** Q1 (phone layout, parked), Q5 (remaining cuisines' dishes), Q6 (five American icon names), Q7 (no lobster icon), Q8 (Google-dark pins/labels, parked).

**Stop Protocol completed:** zip `S007 OCT 11 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** the **old Wanderlog pin import** (E55) — Hanh provides the export; sort the pins in city by city. Then M5.2b (migration 0011 forbidding new food pins), M6 itinerary polish, M7 switch-over.

---

## Session 8 — 2026-10-12

**Goal:**
- Get caught up from the S007 zip; clear the one-time setup; settle Q5 before the old-pin import.

**Decisions made:**
- **Q5 → E70**: top-5 dishes for every remaining cuisine (Japanese, Korean, Chinese, Taiwanese, Cantonese / HK, Indian, Italian, French, Spanish, Greek, Mediterranean, American, Southern / soul food, Cajun / Creole, Tex-Mex, Mexican) and Café, Bakery / dessert, Bar / drinks, approved as drafted; **Fusion has no dish list**.
- Hanh doesn't want red build runs left as "harmless": fix them (L41, L42).

**Built and merged (all through pull requests with previews and green checks):**
- #54: Session 7 Stop Protocol docs.
- #55: **Q5 / E70** — the dish lists in `pinCatalog.ts`, 18 Material Symbols added to `materialIcons.ts`, a test that every catalogue icon is shipped; docs/pin-standard.md.
- #56: **Pages publish guard** — `scripts/pages-guard.sh` in Deploy site and PR preview (wait for any running Pages job; confirm GitHub published; on a hiccup request a fresh build and delete the failed run). L41.
- #57: **Node 24** — checkout / setup-node / upload-artifact v4 → v6; `rossjrw/pr-preview-action` replaced by our own publish/remove steps (`JamesIves/github-pages-deploy-action@v4`) and `scripts/preview-comment.sh` (same link and hidden marker, QR kept, posted after Pages publishes). L42.

**Done outside code:**
- Confirmed migrations 0001–0010 were already applied (approved runs after #45, #49, #51; the preview connection check lists them).
- Hanh created the public `eatery-photos` bucket: INSERT, DELETE, SELECT policies for `authenticated`, definition `bucket_id = 'eatery-photos'` (not `true`).
- Deleted two red Actions runs: #159 (GitHub's Pages job, "Multiple artifacts named github-pages"; re-runs can never pass) and a session-1 Checks run (Oct 9). Actions has 0 failed runs.
- Explained ownership: Savorlog's owner is the first signed-in visitor of `/savor` (Family → Owner + Reset link); Wanderlog ownership is per trip ("You own this" badge; Share & people → Owner).

**Lessons:** L41 (overlapping gh-pages publishes; the guard), L42 (Node 24 actions; check `runs.using` before bumping).

**Open questions:** Q1 (phone layout, parked), Q6 (American icon names: chicken bucket, curly fries, chili bowl, side bowl), Q7 (no lobster icon), Q8 (Google-dark pins/labels, parked).

**Stop Protocol completed:** zip `S008 OCT 12 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** the **old Wanderlog pin import** (E55) — first ask Hanh how: sort with Claude from the export, Hanh adds them in the app, or a bulk importer. Then M5.2b (migration 0011), Q6/Q7, M6, M7. After Oct 19, 2026 check a run on Ubuntu 26.

---

## Session 9 — 2026-10-13

**Goal:**
- Get caught up from the S008 zip; start the old Wanderlog pin import (E55).

**Decisions made:**
- **E71** old-pin import queue: Claude prepares the export (real city, English : Local, category guess, MICHELIN check for every food place, merged copies); Hanh loads it once and goes city → trip → category (standard order) → prefilled add card; Save and next / Skip for good / Back; progress in the database; Savorlog owner only; pins only (no itineraries).
- **E72** naming standard `English : Local` (Japan: native script + romaji in brackets), two name boxes; small words lower-case in title case.
- **E73** travel legs: Title first for every mode; blocks show `CITY (CODE)`, time zones (US short name + offset, elsewhere offset), `•••🛬•••` (🚆, 🚌 and 🚗 mirrored), no logo square.
- **E74** linked travel legs: copy icon → pick a trip; one leg on both trips, read only on the other, delete removes everywhere.
- **E75** edit a trip from its card.
- M5.2b (forbid new food pins) moves to migration **0013**.

**Built and merged (all through pull requests with previews and green checks):**
- #58: Session 8 Stop Protocol docs.
- #59: migration **0011** `pin_import_items` (+13 security checks) — applied.
- #60: two name boxes, English : Local (E72).
- #61: travel Title first for every mode, shown on the block.
- #62: the import queue `/wander/import` (E71).
- #63: Pages guard — a job cancelled for a newer publish counts as published (L43).
- #64: travel block look (E73).
- #65: migration **0012** `travel_leg_links` + copy-to-another-trip (E74, +14 security checks) — applied.
- #66: ✎ Edit trip on each trip card (E75).

**Done outside code:**
- Prepared `hanhs-log-import-2026-10-13.json` from the 236-pin export: 227 places, 14 cities; 15 MICHELIN matches (★ Ănăn Saigon, Gia, Tầm Vị; 12 Mentioned); Nha Trang / Hội An / Huế / Đà Lạt aren't in the guide. Sent to Hanh (not in the repo).
- Deleted stale Pages run #172 (re-runs can never pass, L43). Actions has 0 failed runs.

**Design work:** inline mockups for the import queue, the name boxes, the travel block (time-zone style, per-mode emoji flips, plane choice), linked legs, and the edit pencil.

**Lessons:** L43 (superseded Pages jobs; never re-run one), L44 (no blanket `git checkout -- .` with uncommitted work).

**Open questions:** Q1 (phone layout, parked), Q6 (American icon names), Q7 (no lobster icon), Q8 (Google-dark pins/labels, parked).

**Stop Protocol completed:** zip `S009 OCT 13 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** helping Hanh through the import queue; then M5.2b (migration 0013), Q6/Q7, M6, M7. After Oct 19, 2026 check a run on Ubuntu 26.

---

## Session 10 — 2026-10-14

**Goal:**
- Make every map control work on Google's looks with GPins ON and OFF; check GitHub health; fix the computer slowing down on the site.
- Then (same day): 24-hour times and flights across the date line, no duplicate pins, a closable Savorlog place popup, eyes on Places rows, a map pin popup, badges inside pins, centring beside the itinerary panel, Title Case A–Z lists.

**Decisions made:** E76 (GPins chip + no-pins Map ID; Q8 resolved), E77 (Map check), E78 (package majors), E79 (splash edge baked in; replaced maps cleaned up), E80 (date-line repeat day), E81 (24-hour time menus), E82 (one pin per place per trip), E83 (closable Savorlog place popup; updates E66), E84 (eyes on Places rows; drive line #1A8CFF), E85 (map pin popup), E86 (badge inside the pin), E87 (centring beside the itinerary panel), E88 (Title Case labels, A–Z lists).

**Built and merged (all through pull requests with previews and green checks):**
- #67: Session 9 Stop Protocol docs.
- #68: GPins ON / OFF chip, no-pins Map ID path, Map check, builds report the new secret.
- #69: React Router 7, vite 8, PWA plugin 2, React plugin 5.2, Playwright 1.64, Maps types 3.66 — `npm audit` 5 → 0.
- #70: splash soft edge baked into `hero-feathered.webp` (2,151 → 325 ms raster per 4 s scroll); replaced Google maps removed instead of piling up.
- #72: migration **0013** repeat days + date-line split, city lines on tabs; 24-hour time picker; fix for editing a flight from its landing day — applied.
- #73: minute menu 00–59.
- #74: repeat day only when a flight lands earlier by the clock (Seoul → Saigon wrongly got one).
- #75: migration **0014** one pin per Google place per trip + plain duplicate messages + import auto-tick — applied.
- #76: closable Savorlog place popup; list follows the map view.
- #77: eyes on trip Places and Savorlog rows; Savorlog uses the shared EateryTree; drive line #1A8CFF.
- #78: map pin popup (trip + Savorlog); status badge inside the pin (placed by Hanh with an interactive positioner).
- #79: popup Segoe, no sideways scroll, website, closes on outside click; centring beside the itinerary panel.
- #80: popup name bold; Title Case labels (keys unchanged); A–Z lists.
- #71: this Session 10 Stop Protocol docs (held open and extended at the second stop).

**Done outside code:**
- Google Cloud (project chord-book-tts): styles **Hanh's Log – no pins** (Hanh's JSON) and **Hanh's Log – no pins (dark)**, Map ID **Hanh's Log no pins** `1d7efe6a09082e4f21979b9e` (Vector, both styles attached, Buildings → 3D). The secret first held the style ID (L46); corrected and the live site redeployed. Hanh confirmed GPins OFF hides pins with tilt and 3D buildings on Google standard and dark.
- GitHub check-up: 0 failed runs, migrations 0001–0012 applied, nightly backup ran (late). Branch deletion blocked by the session proxy (L47) — left to Hanh.
- Performance audit: every page idle-tested signed in (no loops, timers, leaks or repeated requests); the splash blur mask was the cost.

**Design work:** inline mockups for the date-line tabs (city lines), the closable Savorlog popup, the eyes, the pin popup; an interactive badge positioner (with centre guides) Hanh used to place the badge.

**Lessons:** L45 (live SVG blur mask re-rasterises per frame), L46 (Map Style ID ≠ Map ID; default style slots; 3D not in JSON), L47 (proxy limits; pkill self-kill), L48 (test builds need the stand-in Supabase settings), L49 (row-named buttons break loose test regexes), L50 (old version until the deploy finishes and a full refresh), L51 (Google InfoWindow thins bold, scrolls sideways, auto-pans blind to panels).

**Open questions:** Q1 (phone layout, parked), Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S010 OCT 14 2026 Hanhs Log.zip` produced and presented (remade at the second stop to include #72–#80).

**Next session starts at:** the Map check results (Terrain / Satellite), then the old-pin import, M5.2b (migration 0015), Q6/Q7, M6, M7. After Oct 19, 2026 check a run on Ubuntu 26.

---

## Session 11 — 2026-10-15

**Goal:**
- Tidy the Nom-Nom row in a trip's Places list.
- Start the phone layout without changing the monitor layout: talk it through, mockups at Galaxy S25 Ultra size (412 × 891), then build in steps.
- Add a City/Country field to Savorlog.

**Decisions made:** E89 (Nom-Nom as an A–Z category, no chip), E90 (phone layout steps 1–2), E91 (phone Day route fade), E92 (Savorlog City/Country field). Q1 now sits in phone step 4.

**Built and merged (all through pull requests with previews and green checks):**
- #81: "from Savorlog" chip removed; Nom-Nom an A–Z category in the trip Places tree.
- #82: phone layout steps 1–2: slim header + ☰ menu, trip title bar, map button column, Places / Itinerary bottom sheets, today's day, tap-to-edit times, back-gesture steps. Monitor, laptop and 150% zoom proved unchanged by before/after screenshots.
- #83: on phones the Day route button fades the other pins and keeps the day's pins at 100%.
- #84: Savorlog City/Country field in the left panel; map frame memoised so the map no longer snaps back after a pan.
- #85: this Session 11 Stop Protocol docs.

**Done outside code:** Hanh's report that the day's pins were faded on the phone was the phone's cached old version (L54); a refresh fixed it, no code change.

**Design work:** talked the phone layout through first (what opens and closes each screen); inline mockups at 412 × 891 for step 1 (title bar, map buttons) and step 2 (Itinerary sheet, tap to edit times); mockup of the Savorlog City/Country field (typing, after a pick).

**Lessons:** L52 (stand-in Google Maps for tests), L53 (before/after screenshots prove a layout unchanged), L54 (phone keeps the old version until refreshed), L55 (memoise the map frame or it snaps back).

**Open questions:** Q1 (splash on phones, step 4), Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S011 OCT 15 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:** phone step 3 (add/edit forms, mockup first), then steps 4–5; or the Map check results, the old-pin import, M5.2b (migration 0015), Q6/Q7, M6, M7. Optional: the site switching to a new version on its own after a merge. After Oct 19, 2026 check a run on Ubuntu 26.

---

## Session 12 — 2026-10-16

**Goal:**
- Small Savorlog fixes (cuisine order, a new name).
- Make the Savorlog map explorable without typing, with pin bubbles.
- Bring Hanh's own category icons into the pins and redesign the pin popup.

**Decisions made:** E93 (cuisine menu A–Z), E94 (Munch List), E95 (Savorlog pins follow the map), E96 (numbered bubbles), E97 (smooth fly-over), E98 (line-art icons), E99 (pin icon size 12 px), E100 (pin popup layout).

**Built and merged (all through pull requests with previews and green checks):**
- #86: cuisine menu A–Z in the add/edit eatery card.
- #87: Savorlog title Eateries → Munch List.
- #88: Savorlog pins follow the map; numbered bubbles on Savorlog and trip maps; smooth fly-over.
- #89: Hanh's Icon Set 1 (46 line-art icons) in the pins, the add-card preview and the pin popup (65 / 52 / 12 px).
- #90: pin icons at 70% (12 px).
- #91: pin popup 350 px, buttons down the right (yellow pencil), English over the local name in red italic.
- #92: this Session 12 Stop Protocol docs.

**Done outside code:**
- Word ideas for "eateries" (Hanh chose Munch List).
- The full category / sub-category / dish list (233) as a clean copyable list in sets of 25; Bubble Tea sits under Café / Coffee and Taiwanese (no boba category).
- Icon Sets 1 and 2 extracted to white transparent PNGs (checkerboard and labels removed); Set 2's printed labels were off by one row; Hanh chose Set 1.

**Design work:**
- Mockups for the bubbles, the follow-the-map plan and the icons in the app.
- Line-weight comparison and a real-size pin test.
- Interactive tuners for the popup icon size, the name and icon positions, the button column and the card width.

**Lessons:** L56 (printed checkerboards, shifted labels), L57 (even line weight before small sizes), L58 (web Segoe italic is 900 only), L59 (stand-in map can't show Google's popup box; measure popup layout in an effect).

**Open questions:** Q1 (splash on phones, step 4), Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S012 OCT 16 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Phone step 3 (add/edit forms, mockup first), then steps 4–5.
- Line-art icons for Nom-Nom if Hanh draws them.
- Or: the Map check results, the old-pin import, M5.2b (migration 0015), Q6/Q7, M6, M7.
- Optional: the site switching to a new version on its own.
- After Oct 19, 2026, check a run on Ubuntu 26.

---

## Session 13 — 2026-10-16

**Goal:**
- Get caught up from the S012 zip and bring every doc up to date with the code.
- Show eateries on trips the way Munch List does; a button for the day's city; dark-mode popup fix; a new-version notice.
- Walk through the whole phone journey screen by screen, approve each stage, and build the approved set together.

**Decisions made:** E101 (whole catalogue on trips, migration 0015), E102 (day's-city button, Reset goes there), E103 (new-version notice), E104 (phone sheets: closed / half / full, cherry-red / mustard handle, one-line bottom bar), E105 (phone splash; Q1 resolved), E106 (GPins icon everywhere), E107 (Munch List on phones), E108 (no Munch List startup popup). Approved unchanged on phones: Your trips list, Itinerary and Places contents. M5.2b moves to migration **0016**.

**Built and merged (all through pull requests with previews and green checks):**
- #92: Session 12 Stop Protocol docs, plus a doc tidy-up against the code (migration numbers, icon counts, badge position, Q6 names, latest zip, own database).
- #93: migration **0015** `trip_members_see_catalogue` (+ new `trip_catalogue` security test; `eateries` / `eatery_stops` tests updated) — applied; trip map draws every eatery; Nom-Nom list follows the map (`onScreen`).
- #94: `home_pin` day's-city button; Reset to the day's city; `lib/dayCity.ts` + tests.
- #95: pin popup note box and buttons readable in dark mode (also Munch List).
- #96: "new version ready · Reload" notice (checked end to end locally: old version open → new deploy → return → notice → Reload); lowered for the new phone bar.
- #99: the day's-city button on phones, under Day route (E102).
- #97: phone set 1 (E104–E108): sheets and handles, one-line bottom bar, phone splash, Munch List on phones with top search and bottom Catalogue handles, GPins icon, no startup popup; new `savor-phone.spec.ts`.

**Done outside code:**
- Read past chats for the Vietnam trip's legs (no live data access); phone mockups used sample Saigon places.
- Screenshots of every phone stage at 412 × 891 (splash, sign in, ☰ menu, Your trips, trip sheets, ⋯ menu, Munch List) in light and dark; mockups rendered as images with Hanh's real hero and plane.
- GPins icon options (six, on/off, light/dark); Hanh chose A.
- Actions: 0 failed runs.

**Design work:** mockups for eateries following the map on trips, the day's-city icon list (Hanh chose `home_pin`), the update notice, stage 1 splash, the trip opening screen, the handle and bottom bar (light/dark, open/closed), and Munch List on phones.

**Lessons:** L60 (S25 Ultra size, not "Note 25"), L61 (Playwright browser version mismatch: symlink, don't install), L62 (`const top` blanks a mockup page).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S013 OCT 16 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- After merging #96 once: Ctrl+Shift+R on the computer and fully reopen the phone app; afterwards the notice handles new versions.
- Phone step 3 (add/edit forms, mockup first at 412 × 891).
- Or: the Map check results, the old-pin import, M5.2b (migration 0016), Q6/Q7, M6, M7.
- After Oct 19, 2026, check a run on Ubuntu 26.

## Session 14 — 2026-10-19

**Goal:**
- Get caught up from the S013 zip.
- MICHELIN reference for Vietnam; rework the MICHELIN chips (Selected, Bib) and the eatery ticks into a Vibe box.
- A run of trip and Savorlog improvements: Google spelling, double-click to edit, MICHELIN-only, new dishes, Bib badge, copy pins, block notes, one invite link for several trips.
- Add a third section for non-eatery places: **Roaminglog** (Spot List).

**Decisions made:** E109 (MICHELIN chips on two lines, Selected, Bib with the smiling face; replaces E52), E110 (Vibe box, 9 ticks; replaces E34), E111 (Google spelling suggestion, BBQ), E112 (double-click to edit), E113 (MICHELIN chip hides others; dish menu A–Z), E114 (new main dishes per cuisine, "+ Add" at the top), E115 (copy pins), E116 (notes on time blocks), E117 (one link for several trips), E118 (MICHELIN Guide reference sheet), E119 (Roaminglog: own catalogue, all spots on every trip, removal to the owner), E120 (the move and its merge rules), E121 (Spot List page, links, splash card).

**Built and merged (all through pull requests with previews and green checks):**
- #100: migration **0016** (Bib level, 7 Vibe columns) — applied.
- #101: MICHELIN chips on two lines + Bib, the Vibe box, vibes in the popup.
- #102: Google spelling suggestion under the name boxes; BBQ in capitals.
- #103: double-click a left-list place to edit (computer).
- #104: MICHELIN chip hides non-MICHELIN pins; Main dish menu A–Z.
- #105: type a new main dish (migration **0017** `custom_dishes`) — applied.
- #106: Bib smiling-face chip on pins and in the lists.
- #107: Copy pins between trips (migration **0018**) — applied.
- #108: "+ Add a new dish…" at the top of the menu.
- #109: notes on itinerary time blocks (migration **0019**) — applied.
- #110: one invite link for several trips (migration **0020** `trip_bundles`, `/wander/join-trips/<token>`) — applied.
- #111: Roaminglog step 1, migration **0021** `spots` + `spot_reviews` — applied.
- #112: Inspect database prints the Roaminglog move preview (counts only).
- #113: Roaminglog steps 2–3: migration **0022** moved 77 non-food pins into 65 spots and re-pointed 4 itinerary blocks (applied; Inspect showed 0 non-food pins left); trips read spots; new `spot_stops` and `roam_move` db tests, `roam-spots` browser test.
- #114: Roaminglog step 4: `/roam` Spot List, header / ☰ / footer links, third splash card (`card-roam.webp`); `roam-page` browser test and a smoke line.

**Done outside code:**
- MICHELIN Guide spreadsheet of Vietnam's 190 places (Vietnamese cuisine with subcategories first, then other cuisines).
- Sortable table of the 14 MICHELIN places in the import file.
- Monetization notes parked in the project doc `claude/monetization-notes.md`.
- Actions: every run green (304 db checks, 434 browser tests at the end).

**Design work:** MICHELIN chip previews, the Vibe drag-and-drop layout editor (Hanh's two-column layout), Bib face options (A), the Roaminglog name and page title, and a movable-box crop editor on the hero for the card picture (x 379, y 697, 480 × 300).

**Lessons:** L63 (temp tables in a migration need one transaction), L64 (move data with the reading code in the same release; preview counts first), L65 (stand-in Supabase needs new tables), L66 (expand every tree level in tests).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S014 OCT 19 2026 Hanhs Log.zip` produced and presented (its docs PR #115 was merged in session 15 as part of #122).

**Next session starts at:**
- Check the Spot List and a trip on the live site after a full refresh (Ctrl+Shift+R; fully reopen the phone app).
- The import queue: tap Bib on Bib places (E118 sheet).
- Phone step 3 (add/edit forms, mockup first at 412 × 891), the Map check results, M5.2b (now migration 0023 or later), Q6/Q7, M6, M7.
- Parked: monetization (project doc).

## Session 15 — 2026-10-20

**Goal:**
- Use the site with spotty or no signal: see what you've opened, change it offline, and sort out clashes when the signal returns.
- A how-to page for the site, in dark mode with screenshots, at /how-to.
- Tidy the Your trips header into a ☰.

**Decisions made:** E122 (offline saved copy: trips you've opened), E123 (changes wait and send later), E124 ("which one stays?": ask; migration 0023), E125 (How-to page at /how-to, dark, Huong as the second person), E126 (Your trips ☰ beside + New trip; phone ☰ holds those items and How-to).

**Built and merged (all through pull requests with previews and green checks):**
- #116: offline step 1, the saved copy and the dark Offline line; the map retries on reconnect; `offline.spec.ts`.
- #117: offline step 2, waiting changes with "waiting to send", the yellow and red lines; `offline-queue.spec.ts`.
- #118: offline step 3, the picker; migration **0023** `row_changes` (applied); `row_changes` db test, `offline-clash.spec.ts`; fix: an offline edit never sends an id; the dashed outline drawn inside the block.
- #119: How-to page (`public/how-to/`, 10 chapters, 19 screenshots, offline too); `how-to.spec.ts`; the Munch List removal test made reliable; failures shown as GitHub run notes.
- #120: Huong in place of Mai in the guide (text and screenshots).
- #121: Your trips ☰ (computer) and page items + How-to in the phone ☰; `trips-menu.spec.ts`.
- Plus this PR: the session 14 docs (#115, never merged, folded in and closed) and the session 15 docs.

**Done outside code:**
- Explained the offline options (read-only vs changes later) and the two decisions (what's saved, what happens on a clash).
- Answered who gets what from a several-trips link (joined trips + the whole Munch List and Spot List, not the Family circle).
- Screenshots for the guide taken against the stand-in database with a small stand-in Google Maps (a simplified map drawing), in dark mode.
- Actions: every run green at the end (312 db checks, 468 browser tests).

**Design work:** offline mockup (saved copy, waiting to send, the picker) at 412 × 891; the Your trips ☰ mockup (Hanh chose ☰ to the right of + New trip; phones use the existing ☰, plus How-to).

**Lessons:** L67 (parallel CI races; reproduce with workers 4), L68 (GitHub logs unreadable; run notes via the github reporter), L69 (branch from main misses fixes in open PRs), L70 (an offline queue gives ids only to new rows), L71 (check the last docs PR merged).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S015 OCT 20 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Try offline on the phone (airplane mode, change a note, back online) and the picker with a second device; close and reopen the phone app once so it picks up the How-to page.
- Phone step 3 (add/edit forms, mockup first at 412 × 891), the Map check results, the import queue (Bib places), M5.2b (now migration 0024 or later), Q6/Q7, M6, M7.
- Parked: monetization (project doc).

## Session 16 — 2026-10-20 to 2026-10-30

**Goal:**
- Fix family members not seeing their trips after opening a shared link.
- Rate and badge places straight from the popup.
- Keep the Supabase project from pausing.
- Stop accidental drags on a phone held sideways; room under the day's end.
- Editable address, phone and website on every edit panel.

**Decisions made:** E127 (several-trips link without email; updates E117), E128 (Join with a link), E129 (popup stars and badge chips), E130 (database heartbeat), E131 (day lock: shared, starts locked, stops moves only), E132 (100 px under 11:59 pm), E133 (address / phone / website: saved, else Google; cleared = hidden).

**Built and merged (all through pull requests with previews and green checks):**
- #123: several-trips link joins without an email; migration **0024** `bundle_guests` (applied).
- #124: Join with a link (☰), `JoinLinkDialog.tsx`, `lib/inviteLink.ts`; `join-with-link.spec.ts`.
- #125: popup stars, badge overlay and Revisit / 2nd try / No go chips (trips, Munch List, Spot List); `afterVerdict` / `afterRating` tests.
- #126: `db-heartbeat.yml`, daily API pings (the PR's first heartbeat failed on the expected "permission denied"; fixed to accept 42501).
- #127: day lock, migration **0025** `day_lock` (applied); 100 px under 11:59 pm; `day-lock.spec.ts`.
- #128: address / phone / website, migration **0026** `place_contact` (applied); `lib/contact.ts`, `components/ContactFields.tsx`; `place-contact.spec.ts`.
- Plus this PR: the session 16 docs added to the open sessions 14–15 docs PR (#122).

**Done outside code:**
- Found why family members didn't see trips: the email sign-in landed on the home page or in another browser; on iPhones the home-screen app keeps its own sign-in apart from Safari.
- Checked the nightly backup (green every night) and explained why it may not count as activity.
- Actions: every run green at the end (313 db checks, 507 browser tests); migrations 0024–0026 approved and applied.

**Design work:** popup stars / badge previews (stars under the name, badge on the icon, chips behind a circle under the bin); day-lock mockup (phone held sideways); address / phone / website edit-panel mockup with the from Google / edited / hidden tags.

**Lessons:** L72 (email links and home-screen apps: join inside the app), L73 (heartbeat: 42501 means awake), L74 (migration numbers in open PRs: stack and merge in order), L75 (L71 again: docs PR still open).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S016 OCT 30 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Try session 16 on the phone: hold it sideways over a locked day, rate from a popup, add a phone number.
- Try offline on the phone; phone step 3 (add/edit forms, mockup first at 412 × 891); the Map check results; the import queue (Bib places); M5.2b (now migration 0027 or later); Q6/Q7; M6; M7.
- Parked: monetization (project doc).

## Session 17 — 2026-10-31

**Goal:** a text size control for the itinerary panel, modelled on the TNCFL tracker's chip.

**Decisions made:** E134 (text size chip: block text only, 9–21 px in 2 px steps, default 13, not remembered, before the lock, computer and phone).

**Built and merged (through a pull request with a preview and green checks):**
- #129: `TextSizeChip` in `ItineraryPanel.tsx`, `--bfs` block text sizes and `.fz` chip styles in `Itinerary.module.css` (the chip and buttons stay together on the narrow computer panel); `text-size.spec.ts`; `block-notes.spec.ts` clicks inside a slot.
- Plus this PR: the session 17 docs added to the still-open sessions 14–16 docs PR (#122).

**Done outside code:** read the TNCFL tracker's chip (Entry 417: − | reset | +, 2 px steps) to model it.

**Design work:** the chip preview; four side-by-side previews (default first; block text only; block text + hour labels; everything in the panel) with a size picker from 11 to 23. Hanh chose block text only, 9–21.

**Lessons:** L76 (click inside a time slot, not on its line).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S017 OCT 31 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Merge #122 (sessions 14–17 docs).
- Try sessions 16–17 on the phone: locked day held sideways, text size chip, rating from a popup, a phone number from an edit panel.
- Try offline on the phone; phone step 3 (add/edit forms, mockup first at 412 × 891); the Map check results; the import queue (Bib places); M5.2b (migration 0027 or later); Q6/Q7; M6; M7.
- Parked: monetization (project doc).

## Session 18 — 2026-11-01 to 2026-11-10

**Goal:**
- Replace the H site icon with the splash page's red plane, then make it transparent.
- Make the site work well on Hanh's Galaxy Z Fold8 (the wide model).

**Decisions made:**
- E135: site icon, the red paper plane, transparent where allowed.
- E136: short touch screens get the phone layout.
- E137: Itinerary sheet on phones: taller half, tabs fixed, timeline from 6:00.

**Built and merged (through pull requests with previews and green checks):**
- #130: plane icon on dark, chosen from options A–D (C); new file names.
- #131: transparent icon wherever allowed; Android's shaped icon keeps the dark square.

**Built, waiting to merge:**
- #132: the Fold8 work: `PHONE_QUERY` and the phone style rules; `BottomSheet` `tallHalf` and `fill`; the 6:00 start for the phone Itinerary; `fold8.spec.ts`. All checks green.
- Plus this PR: the session 18 docs.

**Done outside code:**
- Looked up the Fold8 line-up: the wide Fold8 has a 5.5" cover at about 416 × 657 and a 7.6" landscape inner screen at about 816 × 616; the Fold8 Ultra is the other model.
- Took screenshots of every main screen at the cover, opened and upright sizes, with and without the browser bar.
- Explained how a transparent icon behaves on each device.

**Design work:**
- Site icon options A–D (cream, white, dark, plane alone).
- Fold8 before / after screenshots.
- Three ways to handle the opened screen; Hanh picked A, the phone layout.

**Lessons:**
- L77: check a new device's size in CSS pixels first.
- L78: check which element actually scrolls.
- L79: blank screenshots mean the test build didn't finish.

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S018 NOV 10 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Merge #132 and try it on the Fold8, folded and opened.
- Re-add the home-screen app to get the new icon.
- Try sessions 16–17 on the phone.
- Then: offline on the phone; phone step 3; the Map check results; the import queue; M5.2b (migration 0027 or later); Q6/Q7; M6; M7.
- Parked: monetization (project doc).

## Session 19 — 2026-11-20

**Goal:**
- Trim the map looks and add Open in Apple Maps.
- Rename the eatery page to Foodie Finds.
- Keep the phone Search sheet's handle off the bottom of the screen.
- A desktop / mobile layout toggle for tablets and the Z Fold 8 in landscape.
- A My location button on the Foodie Finds map, like Wanderlog's.

**Decisions made:** E138 (six map looks: Google standard, Google dark, Terrain, Satellite, Silver, Dark), E139 (Open in Apple Maps beside View in Google Maps; clearer My-location help), E140 (Munch List → Foodie Finds, display name only; Savorlog eyebrow and /savor stay), E141 (top Search sheet capped at two-thirds of the room so its handle stays off the bottom), E142 (per-device desktop / mobile layout toggle — floating lower-left icon + ☰ text item, touch devices only, remembered per device), E143 (My location button on the Foodie Finds map, phone and computer, below GPins).

**Built and merged (all through pull requests with previews and green checks):**
- #134: six map looks; Open in Apple Maps (`lib/placeDetails.ts`, `PlacePopup.tsx`); clearer trip-map My-location help.
- #135: rename Munch List → Foodie Finds (display name; `/savor` and the Savorlog eyebrow unchanged).
- #136: cap the top Search sheet's height (`topCap` in `BottomSheet.tsx`) so the handle never reaches the bottom; a longer list scrolls inside.
- #137: desktop / mobile layout toggle (`LayoutToggle.tsx`, `lib/usePhone.ts` override, `App.tsx`, `PhoneMenu.tsx`); `layout-toggle.spec.ts`.
- #138: My location button on the Foodie Finds map (`SavorMap.tsx`), phone and computer, below GPins.
- Plus this PR: the session 19 docs.

**Done outside code:**
- Confirmed #122 (sessions 14–17 docs) is merged and session 18's docs landed; no open PRs before this one.
- Rebuilt the screenshot pipeline (maps stub + system Chrome) after the container was swapped; CI stays the authoritative gate.

**Design work:** the Foodie Finds rename shown on the Savorlog mobile layout; the layout-toggle icon (arrow → the target device's glyph) and its ☰ text item; the My-location button placement below GPins.

**Lessons:** L80 (a PR left open on a base branch that was merged and deleted never reaches main — retarget it; the search-cap fix was missing from the live site until #136 was retargeted).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S019 NOV 20 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Try session 19 on the phone and the Z Fold 8: the layout toggle (icon + ☰), the capped Search sheet, My location on Foodie Finds, Open in Apple Maps.
- Try sessions 16–18 on the phone still outstanding; re-add the home-screen app for the icon.
- Then: offline on the phone; phone step 3 (add/edit forms, mockup first at 412 × 891); the Map check results on the six looks; the import queue; M5.2b (migration 0027 or later); Q6/Q7; M6; M7.
- Parked: monetization (project doc).

## Session 20 — 2026-11-22

**Goal:** tidy the phone controls (layout button, Reload, sheets), add a currency Conversion page, and carry overnight travel into the next trip.

**Decisions made:** E144 (layout toggle is a round map button, first in each set; floating pill removed), E145 (`/convert` page, trip currency over USD, daily-cached rates), E146 (overnight travel shows on the next-leg trip from 00:00, read only, "Continues from"), E147 (44 px Reload pill, bigger handle touch area), E148 (closed sheets leave no handle, trips open closed, Search / list bar on Foodie Finds and Spot List; Foodie List and Spot List names).

**Built and merged (pull requests with previews and green checks):**
- #140, #141: layout button in the map buttons (`LayoutToggle.tsx`, `TripMap.tsx`, `SavorMap.tsx`).
- #142: Conversion page (`ConvertPage.tsx`, `lib/currency.ts`, `lib/rates.ts`, `PhoneMenu.tsx`, `TripList.tsx`); `conversion.spec.ts`.
- #143: overnight travel into the next trip (`itineraryDays.ts`, `ItineraryPanel.tsx`, `TripPage.tsx`); `overnight-next-trip.spec.ts`.
- #144: Reload pill and sheet handle.
- #145: sheets vanish when closed; Search / list bar; renames.

**Lessons:** L81 (run the full browser suite before pushing; #142 went red on two older ☰ tests, then was fixed).

**Stop Protocol:** not run at the time; documented in session 21's Stop Protocol (L71/L75).

## Session 21 — 2026-12-01

**Goal:** add Vietjet (flying it within Vietnam) to Wanderlog's airline picker.

**Decisions made:** E149 (Vietjet in the airline picker, with Hanh's tail logo at 50 × 50).

**Built and merged:**
- #146: `Vietjet` in `AIRLINES` (`lib/airports.ts`) and `public/airlines/vietjet.png`.
- Plus this PR: the session 20 and 21 docs, and SKILL.md's stale migration numbers corrected (next free is **0027**).

**Done outside code:** deleted the two oldest chats in the Claude project ("M3 next item", "Site font update"). Hanh supplied the Vietjet tail image (the first logo source was wrong).

**Lessons:** L82 (check an uploaded image's transparency before processing).

**Open questions:** Q6 (American icon names), Q7 (no lobster icon).

**Stop Protocol completed:** zip `S021 DEC 1 2026 Hanhs Log.zip` produced and presented.

**Next session starts at:**
- Try sessions 19–21 on the phone and the Z Fold 8 (README What's next 1), including a Vietjet flight on the Vietnam trip.
- Then: offline on the phone; phone step 3 (add/edit forms, mockup first); the import queue; M5.2b (migration 0027); Q6/Q7; M6; M7.
- Tidy-up for Hanh: delete merged branches on GitHub; tick "Automatically delete head branches".
- Parked: monetization (project doc).
