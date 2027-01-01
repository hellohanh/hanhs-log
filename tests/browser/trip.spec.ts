import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { fakeSupabase, FRIEND, setTime, expectTime } from './fake-supabase'

// The desktop trip layout. On the phone size the trip page is the map with
// bottom sheets (session 10), covered in phone.spec.ts.
test.beforeEach(({}, info) => { test.skip(info.project.name === 'phone', 'desktop trip layout; phone layout in phone.spec.ts') })

// The trip page, Share & people, the first-name prompt and invite links,
// against the stand-in Supabase in fake-supabase.ts.

test('trip page shows the trip, its dates and the people on it', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Christmas in Saigon')
  await expect(page.getByText('Hồ Chí Minh City · Vietnam · Dec 18 – Jan 2, 2027')).toBeVisible()
  await expect(page.getByRole('button', { name: '3 people on this trip' })).toBeVisible()
  // The itinerary is a panel on the map now; no Map / Itinerary tabs.
  await expect(page.getByRole('tab', { name: 'Map' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Open the itinerary' })).toBeVisible()
})

test('a trip you are not on says so instead of breaking', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/not-mine')
  await expect(page.getByText("Can't open this trip")).toBeVisible()
})

test('edit trip saves name, Country, cities and dates with the same form as New trip', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await expect(page.getByText('Hồ Chí Minh City · Vietnam · Dec 18 – Jan 2, 2027')).toBeVisible()
  await page.getByRole('button', { name: 'Edit trip' }).click()
  const form = page.getByRole('form', { name: 'Edit trip' })
  await expect(form.getByLabel('Country')).toHaveValue('Vietnam')
  await expect(form.getByLabel('Primary City')).toHaveValue('Hồ Chí Minh City')
  await form.getByLabel('Trip name').fill('Tết in Saigon')
  await form.getByLabel('Primary City').fill('')
  await form.getByRole('button', { name: 'Save' }).click()
  await expect(form.getByRole('alert')).toHaveText('Add a Country and a Primary City.')
  await form.getByLabel('Primary City').fill('Hồ Chí Minh City')
  await form.getByLabel('Tertiary City').fill('Vũng Tàu')
  await form.getByLabel('End').fill('2026-12-01')
  await form.getByRole('button', { name: 'Save' }).click()
  await expect(form.getByRole('alert')).toHaveText('The end date is before the start date.')
  await form.getByLabel('End').fill('2027-02-20')
  await form.getByRole('button', { name: 'Save' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tết in Saigon')
  await expect(page.getByText('Hồ Chí Minh City, Vũng Tàu · Vietnam', { exact: false })).toBeVisible()
  const patch = db.calls.find(c => c.method === 'PATCH')
  expect(JSON.parse(patch!.body!)).toEqual({
    name: 'Tết in Saigon', country: 'Vietnam', city_primary: 'Hồ Chí Minh City', city_secondary: null, city_tertiary: 'Vũng Tàu',
    start_date: '2026-12-18', end_date: '2027-02-20'
  })
  expect(patch!.url).toContain('id=eq.trip-saigon')
})

test('owner: share & people shows the link, names, remove and reset', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Share & people' }).click()
  const dialog = page.getByRole('dialog', { name: 'Share & people' })
  await expect(dialog).toBeVisible()

  await expect(dialog.getByLabel('Invite link')).toHaveValue(/\/wander\/join\/tok-saigon$/)
  const people = dialog.getByTestId('person')
  await expect(people).toHaveCount(3)
  await expect(people.nth(0)).toContainText('Hanh (you)')
  await expect(people.nth(0)).toContainText('Owner')
  await expect(people.nth(1)).toContainText('Mai')
  await expect(people.nth(1)).toContainText('Joined Oct 2')
  await expect(people.nth(2)).toContainText('No name yet')
  await expect(people.nth(0).getByRole('button', { name: 'Remove' })).toHaveCount(0)

  // Remove asks first.
  page.once('dialog', d => d.accept())
  await people.nth(1).getByRole('button', { name: 'Remove' }).click()
  await expect(dialog.getByText('Removed Mai.')).toBeVisible()
  await expect(people).toHaveCount(2)
  const removal = db.calls.find(c => c.path.endsWith('/rpc/remove_trip_member'))
  expect(JSON.parse(removal!.body!)).toEqual({ _trip: 'trip-saigon', _user: FRIEND })

  // Reset makes a new link.
  page.once('dialog', d => d.accept())
  await dialog.getByRole('button', { name: /Reset link/ }).click()
  await expect(dialog.getByLabel('Invite link')).toHaveValue(/\/wander\/join\/tok-reset$/)
  await expect(dialog.getByText('New invite link made.')).toBeVisible()

  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})

test('member: no remove or reset buttons, but can change their own name', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-rome')
  await page.getByRole('button', { name: 'Share & people' }).click()
  const dialog = page.getByRole('dialog', { name: 'Share & people' })
  await expect(dialog.getByTestId('person')).toHaveCount(2)
  await expect(dialog.getByRole('button', { name: 'Remove' })).toHaveCount(0)
  await expect(dialog.getByRole('button', { name: /Reset link/ })).toHaveCount(0)

  await dialog.getByRole('button', { name: 'change your name' }).click()
  await dialog.getByLabel('Your first name').fill('Hạnh')
  await dialog.getByRole('button', { name: 'Save' }).click()
  await expect(dialog.getByTestId('person').filter({ hasText: '(you)' })).toContainText('Hạnh (you)')
  expect(db.myName).toBe('Hạnh')
})

test('someone without a first name is asked for one', async ({ page }) => {
  const db = await fakeSupabase(page, { myName: null })
  await page.goto('./wander/trip/trip-saigon')
  const prompt = page.getByRole('dialog', { name: 'What should people call you?' })
  await expect(prompt).toBeVisible()
  await prompt.getByRole('button', { name: 'Save' }).click()
  await expect(prompt.getByRole('alert')).toHaveText('Type a first name.')
  await prompt.getByLabel('First name').fill('Hanh')
  await prompt.getByRole('button', { name: 'Save' }).click()
  await expect(prompt).toBeHidden()
  expect(db.myName).toBe('Hanh')
})

test('"Later" closes the name question for now', async ({ page }) => {
  await fakeSupabase(page, { myName: null })
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Later' }).click()
  await expect(page.getByRole('dialog', { name: 'What should people call you?' })).toBeHidden()
})

test('invite link: a visitor joins without an email, then is asked for a first name', async ({ page }) => {
  const db = await fakeSupabase(page, { signedInAs: null })
  await page.goto('./wander/join/tok-saigon')
  await expect(page.getByRole('heading', { name: "You've been invited to a trip" })).toBeVisible()
  await page.getByRole('button', { name: 'Join trip' }).click()

  await expect(page).toHaveURL(/\/wander\/trip\/trip-saigon$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Christmas in Saigon')
  expect(db.calls.some(c => c.path === '/auth/v1/signup')).toBe(true)
  const join = db.calls.find(c => c.path.endsWith('/rpc/join_trip_via_invite'))
  expect(JSON.parse(join!.body!)).toEqual({ _token: 'tok-saigon' })
  await expect(page.getByRole('dialog', { name: 'What should people call you?' })).toBeVisible()
})

test('invite link: someone already signed in joins straight away', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/join/tok-rome')
  await expect(page).toHaveURL(/\/wander\/trip\/trip-rome$/)
})

test('invite link: an old or wrong link explains what to do', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/join/tok-nope')
  await expect(page.getByRole('alert')).toContainText("This invite link doesn't work")
})

test('the map area opens empty: no old pins, a search box to add one, and says why there is no map in a build without a key', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await expect(page.getByText('No places on this trip yet.')).toBeVisible()
  await expect(page.getByRole('searchbox', { name: 'Search Google for a place to add' })).toBeVisible()
  await expect(page.getByRole('status').filter({ hasText: "The map can't load in this build" })).toBeVisible()
})

test('the map looks up the Primary City in its Country; Districts within 20 km of HCMC', async () => {
  const { mapQuery, placeLabel } = await import('../../src/lib/place')
  expect(mapQuery({ country: ' Vietnam ', city_primary: 'Hồ Chí Minh City ' })).toBe('Hồ Chí Minh City, Vietnam')
  expect(placeLabel({ country: 'Vietnam', city_primary: 'Hồ Chí Minh City', city_secondary: null, city_tertiary: 'Vũng Tàu' }))
    .toBe('Hồ Chí Minh City, Vũng Tàu · Vietnam')
  const { distanceKm, HCMC_CENTRE, countryNames } = await import('../../src/lib/cityName')
  expect(countryNames()).toContain('Vietnam')
  expect(countryNames()).toContain('Italy')
  // The Districts button shows within 20 km of Ho Chi Minh City.
  expect(distanceKm(HCMC_CENTRE, { lat: 10.8188, lng: 106.6519 })).toBeLessThan(20)
  expect(distanceKm(HCMC_CENTRE, { lat: 15.8801, lng: 108.338 })).toBeGreaterThan(20)
})

test('pins toggle: hides only Google\'s place pins, and which map each look needs', async () => {
  const { MAP_LOOKS, lookOptions, canHidePins } = await import('../../src/lib/mapStyles')
  const by = (k: string) => MAP_LOOKS.find(l => l.key === k)!
  expect(MAP_LOOKS).toHaveLength(6) // one Satellite look (photos with names)
  expect(by('satellite').mapTypeId).toBe('hybrid')
  // Pins shown: Google's own looks stay on the tilt map, untouched.
  expect(lookOptions(by('standard'), true)).toMatchObject({ styles: null, tiltable: true })
  expect(lookOptions(by('satellite'), true)).toMatchObject({ mapTypeId: 'hybrid', styles: null, tiltable: true })
  // No pins: only place labels go; transit pins and; street names are not touched.
  const off = JSON.stringify(lookOptions(by('standard'), false).styles)
  expect(off).toContain('"featureType":"poi","elementType":"labels","stylers":[{"visibility":"off"}]')
  expect(off).not.toContain('transit') // transit pins stay (Hanh, session 4)
  expect(off).toContain('"featureType":"poi.park","elementType":"labels.text","stylers":[{"visibility":"on"}]') // park names stay
  expect(off).not.toContain('"featureType":"road"')
  expect(lookOptions(by('standard'), false).tiltable).toBe(false)
  expect(lookOptions(by('satellite'), false)).toMatchObject({ mapTypeId: 'hybrid', tiltable: false })
  // Hand-made Dark keeps its own colours and labels, minus the pins.
  const dark = JSON.stringify(lookOptions(by('dark'), false).styles)
  expect(dark).toContain('#212121')
  expect(dark).toContain('"featureType":"poi","elementType":"labels"')
  // Without the no-pins Map ID, Google dark's pins can't be hidden.
  expect(canHidePins(by('google-dark'))).toBe(false)
  expect(lookOptions(by('google-dark'), false)).toMatchObject({ styles: null, tiltable: true })
})

test('the switcher offers 6 looks; a removed one falls back to the default (session 19)', async () => {
  const { MAP_LOOKS, readLook } = await import('../../src/lib/mapStyles')
  expect(MAP_LOOKS.map(l => l.key)).toEqual(['standard', 'google-dark', 'silver', 'dark', 'terrain', 'satellite'])
  expect(readLook('light').key).toBe('standard')
})

test('GPins OFF keeps tilt on Google looks with the no-pins Map ID (session 9)', async () => {
  const { MAP_LOOKS, lookOptions, canHidePins, mapKind } = await import('../../src/lib/mapStyles')
  const { checkCases } = await import('../../src/lib/mapCheck')
  const by = (k: string) => MAP_LOOKS.find(l => l.key === k)!
  const ids = { base: 'base-id', noPins: 'nopins-id' }
  // Google standard and Google dark: tilt map with GPins ON and OFF.
  for (const k of ['standard', 'google-dark']) {
    expect(canHidePins(by(k), true)).toBe(true)
    const on = lookOptions(by(k), true, true)
    const off = lookOptions(by(k), false, true)
    expect(on).toMatchObject({ styles: null, tiltable: true, noPins: false })
    expect(off).toMatchObject({ styles: null, tiltable: true, noPins: true })
    expect(mapKind(by(k), on, ids).mapId).toBe('base-id')
    expect(mapKind(by(k), off, ids).mapId).toBe('nopins-id')
  }
  expect(mapKind(by('google-dark'), lookOptions(by('google-dark'), false, true), ids).kind).toBe('tilt-dark-nopins')
  // Hand-made looks stay on the flat map either way.
  expect(mapKind(by('silver'), lookOptions(by('silver'), false, true), ids).kind).toBe('flat')
  // No base Map ID at all: flat everywhere.
  expect(mapKind(by('standard'), lookOptions(by('standard'), true, false), {}).kind).toBe('flat')
  // The Map check: all 6 looks with GPins ON, plus Google's 4 own looks with GPins OFF.
  expect(checkCases(true)).toHaveLength(10)
  expect(checkCases(false)).toHaveLength(9) // Google dark can't turn GPins OFF without the Map ID
})

test('Districts chip: shows only while an HCMC district is in view', async () => {
  const { anyDistrictInView, DISTRICT_BOXES } = await import('../../src/lib/districts')
  expect(DISTRICT_BOXES).toHaveLength(22)
  // Central HCMC at zoom 13.
  expect(anyDistrictInView({ south: 10.74, north: 10.81, west: 106.65, east: 106.75 })).toBe(true)
  // Panned out to sea off Vũng Tàu, and over Hà Nội: no district in view.
  expect(anyDistrictInView({ south: 10.2, north: 10.3, west: 107.3, east: 107.4 })).toBe(false)
  expect(anyDistrictInView({ south: 20.98, north: 21.06, west: 105.78, east: 105.9 })).toBe(false)
})

test('Old Quarter: drawn only when in view, and its box matches the outline file', async () => {
  const { oldQuarterInView, OLD_QUARTER_BOX } = await import('../../src/lib/districts')
  // Hà Nội at zoom 13, and close up inside it.
  expect(oldQuarterInView({ south: 20.98, north: 21.06, west: 105.78, east: 105.9 }, 13)).toBe(true)
  expect(oldQuarterInView({ south: 21.034, north: 21.036, west: 105.849, east: 105.851 }, 17)).toBe(true)
  // All of Việt Nam (a speck), just south of Hoàn Kiếm Lake, and central HCMC.
  expect(oldQuarterInView({ south: 8, north: 24, west: 100, east: 112 }, 6)).toBe(false)
  expect(oldQuarterInView({ south: 21.01, north: 21.025, west: 105.84, east: 105.86 }, 15)).toBe(false)
  expect(oldQuarterInView({ south: 10.74, north: 10.81, west: 106.65, east: 106.75 }, 13)).toBe(false)

  // The lighter line goes with the map look, not the site's theme.
  const { MAP_LOOKS, isDarkLook } = await import('../../src/lib/mapStyles')
  expect(MAP_LOOKS.filter(isDarkLook).map(l => l.key)).toEqual(['google-dark', 'dark'])

  const file = JSON.parse(readFileSync('public/hanoi-old-quarter.geojson', 'utf8'))
  const ring: [number, number][] = file.features[0].geometry.coordinates[0]
  expect(ring[0]).toEqual(ring[ring.length - 1]) // one closed outline
  const lng = ring.map(p => p[0])
  const lat = ring.map(p => p[1])
  expect([Math.min(...lat), Math.max(...lat), Math.min(...lng), Math.max(...lng)]).toEqual(OLD_QUARTER_BOX)
})

test('itinerary panel: closed by default, opens with a tab per trip date, widens, and remembers', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await expect(page.getByRole('complementary', { name: 'Itinerary' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  await expect(panel).toBeVisible()
  // Christmas in Saigon runs Dec 18 – Jan 2: one tab per date (16), first selected.
  await expect(panel.getByRole('tab')).toHaveCount(16)
  await expect(panel.getByRole('tab').first()).toHaveAttribute('aria-selected', 'true')
  await expect(panel.getByRole('tab').first()).toContainText('Dec 18')
  expect(db.days).toHaveLength(16)
  expect((await panel.boundingBox())!.width).toBeLessThanOrEqual(321)
  await panel.getByRole('button', { name: 'Widen to 200%' }).click()
  await expect(panel.getByRole('button', { name: 'Back to normal width' })).toHaveAttribute('aria-pressed', 'true')
  // Reload: still open and wide on this device (the panel may be capped to a narrow screen).
  await page.reload()
  await expect(page.getByRole('complementary', { name: 'Itinerary' }).getByRole('button', { name: 'Back to normal width' })).toBeVisible()
  await page.getByRole('button', { name: 'Close the itinerary' }).click()
  await expect(page.getByRole('button', { name: 'Open the itinerary' })).toBeVisible()
})

test('itinerary panel: extra days, day notes and a flight with its duration across time zones', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  await panel.getByRole('button', { name: '+ Day' }).click()
  await expect(panel.getByRole('tab')).toHaveCount(17)
  await expect(panel.getByRole('tab').last()).toContainText('Day 17')

  // Day note.
  await panel.getByRole('button', { name: 'Day note' }).click()
  await panel.getByRole('textbox', { name: 'Day note' }).fill('Land at SGN, Grab to the hotel')
  await panel.getByRole('button', { name: /Add travel/ }).focus()
  await expect.poll(() => db.days[0].note).toBe('Land at SGN, Grab to the hotel')

  // A flight Tokyo → Saigon: picking the airports fills their time zones.
  await panel.getByRole('button', { name: /Add travel/ }).click()
  const form = panel.getByRole('form', { name: 'Add travel' })
  await form.getByLabel('Title (optional)').fill("Buda Gang's Outbound Last Leg")
  await form.getByLabel('Airline').fill('Vietnam Airlines')
  await form.getByLabel('Flight number').fill('VN 300')
  await form.getByRole('group', { name: 'From' }).getByLabel('Airport').fill('Tokyo / NRT')
  await setTime(form.getByRole('group', { name: 'From' }), 'Time', '09:30')
  await form.getByRole('group', { name: 'To' }).getByLabel('Airport').fill('Ho Chi Minh City / SGN')
  await setTime(form.getByRole('group', { name: 'To' }), 'Time', '13:45')
  await expect(form.getByRole('group', { name: 'From' }).getByLabel('Time zone')).toHaveValue('Asia/Tokyo')
  await expect(form.getByText('Takes 6h 15m')).toBeVisible()
  await form.getByRole('button', { name: 'Save' }).click()
  // The block leads with the title, then the airline + number under it (session 9).
  const block = panel.getByRole('button', { name: /^Buda Gang's Outbound Last Leg.*Vietnam Airlines VN 300/ })
  await expect(block).toBeVisible()
  // Route line (session 9): CITY (CODE) time zone •••🛬••• CITY (CODE) time zone.
  await expect(block).toContainText('TOKYO (NRT) 09:30 (UTC+9)')
  await expect(block).toContainText('•••🛬•••')
  await expect(block).toContainText('HO CHI MINH CITY (SGN) 13:45 (UTC+7)')
  expect(db.legs[0]).toMatchObject({ mode: 'flight', title: "Buda Gang's Outbound Last Leg", from_timezone: 'Asia/Tokyo', to_timezone: 'Asia/Ho_Chi_Minh', from_date: '2026-12-18' })
})

test('itinerary helpers: day order and labels', async () => {
  const { sortDays, dayTab, eachDate } = await import('../../src/lib/itineraryDays')
  expect(eachDate('2026-12-30', '2027-01-02')).toEqual(['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'])
  const days = sortDays([
    { id: 'x', trip_id: 't', date: null, note: null, created_at: '2026-10-10T12:00:05Z' },
    { id: 'b', trip_id: 't', date: '2026-12-19', note: null, created_at: '2026-10-10T12:00:01Z' },
    { id: 'a', trip_id: 't', date: '2026-12-18', note: null, created_at: '2026-10-10T12:00:02Z' }
  ])
  expect(days.map(d => d.id)).toEqual(['a', 'b', 'x'])
  expect(dayTab(days[0], 0)).toEqual({ top: 'Fri', main: 'Dec 18' })
  expect(dayTab(days[2], 2)).toEqual({ top: 'Extra', main: 'Day 3' })
})

/** Scroll the itinerary timeline so `minute` of the day sits near the top, then click there. */
async function clickTimeline(panel: import('@playwright/test').Locator, minute: number) {
  const tl = panel.getByTestId('day-timeline')
  await tl.evaluate((el, y) => { (el.parentElement as HTMLElement).scrollTop = Math.max(0, y - 40) }, minute)
  await tl.click({ position: { x: 200, y: minute } })
}

test('itinerary: day tabs wrap onto rows instead of scrolling sideways', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const tabs = page.getByRole('complementary', { name: 'Itinerary' }).getByRole('tablist', { name: 'Days' })
  await expect(tabs.getByRole('tab')).toHaveCount(16)
  const sideways = await tabs.evaluate(el => el.scrollWidth - el.clientWidth)
  expect(sideways, 'day tabs scroll sideways').toBeLessThanOrEqual(0)
  const first = (await tabs.getByRole('tab').first().boundingBox())!
  const last = (await tabs.getByRole('tab').last().boundingBox())!
  expect(last.y, 'tabs wrap onto more than one row').toBeGreaterThan(first.y)
})

test('itinerary: click a time to add an activity (15-minute mark, 30 minutes), edit and delete it', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  // 15:20 is 15h20m = 920 px down; it snaps to 15:15.
  await clickTimeline(panel, 15 * 60 + 20)
  const pop = panel.getByRole('dialog', { name: 'Add at 15:15' })
  await expect(pop).toBeVisible()
  await expectTime(pop, 'Start', '15:15')
  await expectTime(pop, 'End', '15:45')
  await expect(pop.getByRole('radio', { name: /Place/ })).toBeVisible()
  await pop.getByRole('button', { name: 'Add' }).click()
  await expect(pop.getByRole('alert')).toHaveText('Say what the activity is.')
  await pop.getByRole('textbox', { name: 'What' }).fill('Massage at Miu Miu Spa')
  await pop.getByRole('button', { name: 'Add' }).click()
  const block = panel.getByRole('button', { name: /Massage at Miu Miu Spa, 15:15 to 15:45/ })
  await expect(block).toBeVisible()
  expect(db.acts[0]).toMatchObject({ title: 'Massage at Miu Miu Spa', start_time: '15:15', end_time: '15:45' })

  // Click (no drag) opens it to edit; rename, then delete.
  await block.click()
  const edit = panel.getByRole('dialog', { name: 'Edit activity' })
  await edit.getByRole('textbox', { name: 'What' }).fill('Massage and tea')
  await edit.getByRole('button', { name: 'Save' }).click()
  await expect(panel.getByRole('button', { name: /Massage and tea, 15:15 to 15:45/ })).toBeVisible()
  await panel.getByRole('button', { name: /Massage and tea/ }).click()
  await panel.getByRole('dialog', { name: 'Edit activity' }).getByRole('button', { name: 'Delete' }).click()
  await panel.getByRole('dialog', { name: 'Edit activity' }).getByRole('button', { name: 'Delete' }).click()
  await expect(panel.getByRole('button', { name: /Massage and tea/ })).toHaveCount(0)
  expect(db.acts).toHaveLength(0)
})

test('itinerary: drag an activity\'s bottom handle, top handle, and middle (5-minute steps)', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'mouse dragging is checked on the larger screens')
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  await clickTimeline(panel, 10 * 60 + 5)
  await panel.getByRole('dialog', { name: 'Add at 10:00' }).getByRole('textbox', { name: 'What' }).fill('Coffee')
  await panel.getByRole('dialog', { name: 'Add at 10:00' }).getByRole('button', { name: 'Add' }).click()
  const block = panel.getByRole('button', { name: /Coffee, 10:00 to 10:30/ })
  await expect(block).toBeVisible()
  const drag = async (y0: number, dy: number, x: number) => {
    await page.mouse.move(x, y0)
    await page.mouse.down()
    await page.mouse.move(x, y0 + dy / 2)
    await page.mouse.move(x, y0 + dy)
    await page.mouse.up()
  }
  let b = (await block.boundingBox())!
  // Bottom handle down 20 px = 20 min: ends 10:50.
  await drag(b.y + b.height - 3, 20, b.x + b.width / 2)
  await expect(panel.getByRole('button', { name: /Coffee, 10:00 to 10:50/ })).toBeVisible()
  b = (await panel.getByRole('button', { name: /Coffee/ }).boundingBox())!
  // Top handle down 10 px = 10 min: starts 10:10.
  await drag(b.y + 3, 10, b.x + b.width / 2)
  await expect(panel.getByRole('button', { name: /Coffee, 10:10 to 10:50/ })).toBeVisible()
  b = (await panel.getByRole('button', { name: /Coffee/ }).boundingBox())!
  // Middle down 60 px = 1 hour, same length.
  await drag(b.y + b.height / 2, 60, b.x + b.width / 2)
  await expect(panel.getByRole('button', { name: /Coffee, 11:10 to 11:50/ })).toBeVisible()
  await expect.poll(() => db.acts[0]).toMatchObject({ start_time: '11:10', end_time: '11:50' })
  await expect(panel.getByRole('dialog')).toHaveCount(0)
})

test('itinerary: Travel from the popup opens the travel form with the clicked times', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  await clickTimeline(panel, 8 * 60 + 40)
  const pop = panel.getByRole('dialog', { name: 'Add at 08:30' })
  await pop.getByRole('radio', { name: /Travel/ }).click()
  await pop.getByRole('button', { name: 'Next' }).click()
  const form = panel.getByRole('form', { name: 'Add travel' })
  await expectTime(form.getByRole('group', { name: 'From' }), 'Time', '08:30')
  await expectTime(form.getByRole('group', { name: 'To' }), 'Time', '09:00')
})

test('itinerary: drag maths', async () => {
  const { dragTimes, minuteAt, hhmm } = await import('../../src/lib/itineraryDays')
  expect(minuteAt(920, 60, 15)).toBe(915)
  expect(hhmm(915)).toBe('15:15')
  expect(dragTimes(600, 630, 22, 'bottom')).toEqual({ start: 600, end: 650 }) // 22 min rounds to 20
  expect(dragTimes(600, 630, 40, 'top')).toEqual({ start: 625, end: 630 }) // never shorter than 5 min
  expect(dragTimes(600, 630, -700, 'move')).toEqual({ start: 0, end: 30 }) // not before midnight
  expect(dragTimes(1400, 1430, 60, 'move')).toEqual({ start: 1409, end: 1439 }) // not past 23:59
})

test('itinerary: blocks that share time sit side by side; touching blocks share a column', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  const add = async (t: string, start: string, end: string) => {
    await clickTimeline(panel, 16 * 60 + 5)
    const d = panel.getByRole('dialog')
    await d.getByRole('textbox', { name: 'What' }).fill(t)
    await setTime(d, 'Start', start)
    await setTime(d, 'End', end)
    await d.getByRole('button', { name: 'Add' }).click()
    await expect(panel.getByRole('button', { name: new RegExp(`^${t},`) })).toBeVisible()
  }
  await add('Phở', '10:00', '10:30')
  await add('Bánh mì', '10:00', '10:30')
  await add('Market', '10:30', '11:00')
  await add('Lunch', '12:00', '12:30')
  const box = async (t: string) => (await panel.getByRole('button', { name: new RegExp(`^${t},`) }).boundingBox())!
  const [pho, banh, market, lunch] = [await box('Phở'), await box('Bánh mì'), await box('Market'), await box('Lunch')]
  expect(banh.x, 'same-time blocks sit side by side').toBeGreaterThan(pho.x + pho.width - 1)
  expect(Math.abs(market.x - pho.x), 'a block starting as another ends shares its column').toBeLessThan(2)
  expect(lunch.width, 'a block on its own takes the full width').toBeGreaterThan(pho.width * 1.8)
  // The title stays readable in a narrow column.
  await expect(panel.getByRole('button', { name: /^Bánh mì,/ }).locator('b')).toBeVisible()
})

test('travel block route line helpers', async () => {
  const { placeLabel, zoneLabel, endLabel, MODE_EMOJI } = await import('../../src/lib/legDisplay')
  expect(placeLabel('Austin / AUS')).toBe('AUSTIN (AUS)')
  expect(placeLabel('Bến Thành')).toBe('BẾN THÀNH')
  expect(zoneLabel('2026-12-18', '06:00:00', 'America/Chicago')).toBe('CST (UTC\u22126)')
  expect(zoneLabel('2026-07-04', '06:00:00', 'America/Chicago')).toBe('CDT (UTC\u22125)') // summer
  expect(zoneLabel('2026-12-18', '07:46:00', 'America/Los_Angeles')).toBe('PST (UTC\u22128)')
  expect(zoneLabel('2026-12-20', '05:55:00', 'Asia/Ho_Chi_Minh')).toBe('(UTC+7)') // no US short name abroad
  expect(zoneLabel('2026-12-20', '05:55:00', null)).toBe('')
  expect(endLabel('Austin / AUS', '2026-12-18', '06:00:00', 'America/Chicago')).toBe('AUSTIN (AUS) 06:00 CST (UTC\u22126)')
  expect(MODE_EMOJI.flight.emoji).toBe('🛬')
  expect(MODE_EMOJI.bus.flip && MODE_EMOJI.personal.flip && !MODE_EMOJI.train.flip).toBe(true)
})

test('copy a travel leg to another trip: linked, shown read only there', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  await panel.getByRole('button', { name: /Add travel/ }).click()
  const form = panel.getByRole('form', { name: 'Add travel' })
  await form.getByLabel('Title (optional)').fill("Buda Gang's Outbound 2nd Leg")
  await form.getByLabel('Airline').fill('JAL')
  await form.getByLabel('Flight number').fill('JL7017')
  await form.getByRole('group', { name: 'From' }).getByLabel('Airport').fill('Los Angeles / LAX')
  await setTime(form.getByRole('group', { name: 'From' }), 'Time', '09:40')
  await form.getByRole('group', { name: 'To' }).getByLabel('Airport').fill('Tokyo / HND')
  await setTime(form.getByRole('group', { name: 'To' }), 'Time', '15:05')
  await form.getByRole('button', { name: 'Save' }).click()

  // The copy icon → pick the Japan trip → linked (the day is added there).
  await panel.getByRole('button', { name: /^Copy Buda Gang's Outbound 2nd Leg to another trip/ }).click()
  const picker = panel.getByRole('dialog', { name: 'Copy to another trip' })
  await picker.getByRole('button', { name: /Japan in spring/ }).click()
  await expect(panel.getByText(/Linked to Japan in spring/)).toBeVisible()
  expect(db.legLinks).toEqual([{ leg_id: db.legs[0].id, trip_id: 'trip-undated' }])
  expect(db.days.some(d => d.trip_id === 'trip-undated' && d.date === '2026-12-18')).toBe(true)
  await expect(panel.getByRole('button', { name: /Buda Gang's Outbound 2nd Leg/ }).first()).toContainText('Also on: Japan in spring')

  // On the Japan trip: the leg shows on Dec 18, read only, with where it comes from.
  await page.goto('./wander/trip/trip-undated')
  const p2 = page.getByRole('complementary', { name: 'Itinerary' })
  await expect(p2).toBeVisible()
  await p2.getByRole('tab', { name: /Dec 18/ }).click()
  const block = p2.getByRole('button', { name: /Buda Gang's Outbound 2nd Leg/ }).first()
  await expect(block).toContainText('Linked from: Christmas in Saigon')
  await expect(p2.getByRole('button', { name: /^Copy Buda Gang/ })).toHaveCount(0)
  await block.click()
  const card = p2.getByRole('dialog', { name: 'Linked travel' })
  await expect(card).toContainText('Edit or delete it there')
  await expect(p2.getByRole('form', { name: /travel/ })).toHaveCount(0)
})

test('a flight across the date line gets a repeat day tab, split across both (session 10)', async ({ page }) => {
  const db = await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  const jan2 = panel.getByRole('tab').filter({ hasText: 'Jan 2' })
  await jan2.first().click()
  await panel.getByRole('button', { name: /Add travel/ }).click()
  const form = panel.getByRole('form', { name: 'Add travel' })
  await form.getByLabel('Title (optional)').fill("Prew Crew's Homebound; 2nd Leg")
  await form.getByLabel('Airline').fill('Delta')
  await form.getByLabel('Flight number').fill('196')
  await form.getByRole('group', { name: 'From' }).getByLabel('Airport').fill('Seoul / ICN')
  await setTime(form.getByRole('group', { name: 'From' }), 'Time', '18:45')
  await form.getByRole('group', { name: 'To' }).getByLabel('Airport').fill('Seattle / SEA')
  await setTime(form.getByRole('group', { name: 'To' }), 'Time', '12:00')
  await expect(form.getByText('Takes 10h 15m')).toBeVisible()
  await form.getByRole('button', { name: 'Save' }).click()

  // Jan 2 twice: Seoul, then Seattle, both before Jan 3 (none here: the trip ends Jan 2).
  await expect(jan2).toHaveCount(2)
  await expect(jan2.nth(0)).toContainText('Seoul')
  await expect(jan2.nth(1)).toContainText('Seattle')
  expect(db.days.filter(d => d.date === '2027-01-02').map(d => d.repeat_after ?? null)).toEqual([null, '2027-01-02'])
  const leaving = panel.getByRole('button', { name: /^Prew Crew's Homebound; 2nd Leg/ })
  await expect(leaving).toContainText('continues on Jan 2 · Seattle →')

  // The Seattle tab shows the landing part, from 01:45 Seattle time.
  await jan2.nth(1).click()
  const landing = panel.getByRole('button', { name: /^Prew Crew's Homebound; 2nd Leg/ })
  await expect(landing).toContainText('← from Jan 2 · Seoul')
  await expect(landing).toHaveCSS('top', '105px')

  // Deleting the flight removes the empty repeat day again.
  await landing.click()
  await panel.getByRole('button', { name: 'Delete' }).click()
  const confirm = panel.getByRole('button', { name: 'Delete', exact: true })
  if (await confirm.count()) await confirm.last().click()
  await expect(jan2).toHaveCount(1)
  await expect(jan2).not.toContainText('Seoul')
})

test('date-line helpers: which legs need a repeat day', async () => {
  const { repeatFor, repeatStartMin, cityOf } = await import('../../src/lib/dateLine')
  const leg = {
    id: 'l', day_id: 'd', mode: 'flight' as const, title: null, carrier: null, reference: null,
    from_location: 'Seoul / ICN', from_date: '2027-01-03', from_time: '18:45', from_timezone: 'Asia/Seoul',
    to_location: 'Seattle / SEA', to_date: '2027-01-03', to_time: '12:00', to_timezone: 'America/Los_Angeles'
  }
  expect(repeatFor(leg)).toEqual({ date: '2027-01-03', after: '2027-01-03' })
  expect(repeatStartMin(leg)).toBe(1 * 60 + 45)
  expect(cityOf('Los Angeles / LAX')).toBe('Los Angeles')
  // Westbound (lose a day) and ordinary overnight legs don't need one.
  expect(repeatFor({ ...leg, from_location: 'Seattle / SEA', from_timezone: 'America/Los_Angeles', from_time: '11:00', to_location: 'Seoul / ICN', to_timezone: 'Asia/Seoul', to_date: '2027-01-04', to_time: '15:00' })).toBeNull()
  expect(repeatFor({ ...leg, from_timezone: 'America/Chicago', from_time: '22:00', to_timezone: 'America/New_York', to_date: '2027-01-04', to_time: '02:00' })).toBeNull()
  // Seoul 18:50 → Saigon 22:25 lands after midnight Seoul time, but the same evening there: one day.
  expect(repeatFor({ ...leg, from_time: '18:50', to_location: 'Ho Chi Minh City / SGN', to_timezone: 'Asia/Ho_Chi_Minh', to_date: '2027-01-03', to_time: '22:25' })).toBeNull()
  // Arrival typed earlier with no real flight time (a typo) adds nothing.
  expect(repeatFor({ ...leg, from_timezone: 'Asia/Seoul', from_time: '18:45', to_timezone: 'Asia/Seoul', to_time: '12:00' })).toBeNull()
  // Tokyo just after midnight → Honolulu the evening before: a repeat Jan 2 after Jan 3.
  expect(repeatFor({ ...leg, from_timezone: 'Asia/Tokyo', from_time: '01:00', to_timezone: 'Pacific/Honolulu', to_date: '2027-01-02', to_time: '13:00' })).toEqual({ date: '2027-01-02', after: '2027-01-03' })
})

test('time entry takes any minute, 00 to 59 (session 10)', async ({ page }) => {
  await fakeSupabase(page)
  await page.goto('./wander/trip/trip-saigon')
  await page.getByRole('button', { name: 'Open the itinerary' }).click()
  const panel = page.getByRole('complementary', { name: 'Itinerary' })
  await panel.getByRole('button', { name: /Add travel/ }).click()
  const from = panel.getByRole('form', { name: 'Add travel' }).getByRole('group', { name: 'From' })
  await expect(from.getByRole('combobox', { name: 'Time hour', exact: true }).locator('option')).toHaveCount(25)
  await expect(from.getByRole('combobox', { name: 'Time minute', exact: true }).locator('option')).toHaveCount(61)
  await setTime(from, 'Time', '07:43')
  await expectTime(from, 'Time', '07:43')
})

test('centring in the visible part of the map (session 10)', async () => {
  const { centreFor } = await import('../../src/lib/mapCentre')
  const saigon = { lat: 10.7769, lng: 106.7009 }
  // No offset: the centre is the place itself.
  const same = centreFor(saigon, 13, 0)
  expect(same.lat).toBeCloseTo(saigon.lat, 6)
  expect(same.lng).toBeCloseTo(saigon.lng, 6)
  // Half a 420 px panel at zoom 13: the centre moves 210 px east (≈ 0.0721°).
  const right = centreFor(saigon, 13, 210)
  expect(right.lat).toBeCloseTo(saigon.lat, 6)
  expect(right.lng - saigon.lng).toBeCloseTo((210 / (256 * 2 ** 13)) * 360, 6)
  // A place shown below the middle: the centre is north of it.
  expect(centreFor(saigon, 15, 0, 100).lat).toBeGreaterThan(saigon.lat)
})

test('Open in Apple Maps: the place name and position only (session 19)', async () => {
  const { appleMapsLink } = await import('../../src/lib/placeDetails')
  const url = new URL(appleMapsLink('Bến Thành Market', 10.772, 106.698, 'Lê Lợi, Quận 1'))
  expect(url.origin).toBe('https://maps.apple.com')
  expect(url.searchParams.get('q')).toBe('Bến Thành Market')
  expect(url.searchParams.get('ll')).toBe('10.772,106.698')
  expect(url.searchParams.get('address')).toBe('Lê Lợi, Quận 1')
  expect(new URL(appleMapsLink('A', 1, 2)).searchParams.has('address')).toBe(false)
})

test('My location trouble: says what went wrong and how to allow it on this phone (session 19)', async () => {
  const { browserOf, locationProblem } = await import('../../src/lib/locationHelp')
  const chrome = 'Mozilla/5.0 (Linux; Android 16; SM-F976U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Mobile Safari/537.36'
  const samsung = chrome.replace('Chrome/141.0', 'SamsungBrowser/29.0 Chrome/141.0')
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
  expect(browserOf(chrome)).toBe('android')
  expect(browserOf(chrome, true)).toBe('android-app')
  expect(browserOf(samsung)).toBe('samsung')
  expect(browserOf(iphone)).toBe('iphone')
  expect(browserOf('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/141.0')).toBe('other')
  // Blocked: the steps for this browser, ending with "try again".
  const blocked = locationProblem(1, 'android')
  expect(blocked.title).toBe('Location is blocked for Hanh’s Log.')
  expect(blocked.steps.join(' ')).toContain('icon left of the web address')
  expect(blocked.steps.at(-1)).toBe('Then tap My location again and choose Allow.')
  expect(locationProblem(1, 'android-app').steps.join(' ')).toContain('Long-press the Hanh’s Log icon')
  expect(locationProblem(1, 'iphone').steps.join(' ')).toContain('Safari Websites')
  expect(locationProblem(1, 'samsung').steps.join(' ')).toContain('Site permissions')
  // No signal / timed out: no permission steps.
  expect(locationProblem(2, 'android').title).toBe('Your phone couldn’t tell where you are.')
  expect(locationProblem(3, 'android').title).toBe('Finding you took too long.')
  expect(locationProblem(3, 'android').steps.join(' ')).not.toContain('Permissions')
})
