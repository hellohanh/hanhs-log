import { test, expect } from '@playwright/test'
import { fakeSupabase, fakePlaces } from './fake-supabase'

// Money (session 22, E150): banks, ATMs, money exchange and gold shops are
// spots, added and listed in the Spot List like the other non-food places.

const GOLD = { id: 'spot-gold', google_place_id: 'g-ha-tam', name: 'Hà Tâm Gold Shop', address: 'District 1', lat: 10.771, lng: 106.699, category: 'money', subcategory: 'gold-shop', subsubcategory: null, note: 'Good USD rate', created_at: '2026-12-01T00:00:00Z', deleted_at: null }
const ATM = { id: 'g-vcb', name: 'Vietcombank ATM', address: 'Lê Lợi, District 1', lat: 10.776, lng: 106.701 }

test('Money spots: listed under Money and added as Money › ATM', async ({ page }, info) => {
  const db = await fakeSupabase(page, { spots: [GOLD] })
  await fakePlaces(page, [ATM])
  await page.goto('./roam')
  if (info.project.name === 'phone') await page.getByRole('navigation', { name: 'Spot List views' }).getByRole('button', { name: 'Spot List' }).click()
  const list = info.project.name === 'phone' ? page : page.getByRole('complementary', { name: 'Spot List' })
  await list.getByRole('button', { name: /^Money, 1 pin/ }).click()
  await list.getByRole('button', { name: /^Gold Shop,/ }).click()
  await expect(list.getByText('Hà Tâm Gold Shop')).toBeVisible()

  if (info.project.name === 'phone') return // phone: same form components

  await list.getByRole('searchbox', { name: 'Search Google for a spot to add' }).fill('vietcombank atm')
  await list.getByRole('button', { name: 'Search' }).click()
  await list.getByRole('button', { name: /Vietcombank ATM/ }).click()
  const add = list.getByRole('form', { name: 'Add a place' })
  await add.getByLabel('Category').selectOption('money')
  await add.getByLabel('Type').selectOption('atm')
  await add.getByRole('button', { name: 'Add pin' }).click()
  await expect.poll(() => db.spots.find(s => s.google_place_id === 'g-vcb')).toMatchObject({ name: 'Vietcombank ATM', category: 'money', subcategory: 'atm' })
})
