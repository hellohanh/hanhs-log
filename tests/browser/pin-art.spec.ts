import { test, expect } from '@playwright/test'
import { existsSync } from 'node:fs'

// Hanh's line-art icons (session 11): every non-food category, group and type
// has its ls_<key>.svg; Nom-Nom and Money (session 22) have none yet (keep
// their Google icons).
test('every non-food category, group and type has its line-art icon', async () => {
  const { CATEGORIES, pinLook } = await import('../../src/lib/pinCatalog')
  const missing: string[] = []
  let checked = 0
  for (const c of CATEGORIES) {
    const paths = [{ category: c.key, subcategory: null as string | null, subsubcategory: null as string | null }]
    for (const s of c.subs) {
      paths.push({ category: c.key, subcategory: s.key, subsubcategory: null })
      for (const l of s.leaves ?? []) paths.push({ category: c.key, subcategory: s.key, subsubcategory: l.key })
    }
    for (const p of paths) {
      const art = pinLook(p).art
      if (c.key === 'food' || c.key === 'money') { expect(art).toBeNull(); continue }
      checked++
      if (!art || !existsSync(`src/assets/pin-icons/${art}.svg`)) missing.push(`${p.category}/${p.subcategory}/${p.subsubcategory} → ${art}`)
    }
  }
  expect(missing).toEqual([])
  expect(checked).toBe(46)
})

test('popup name lines: English over local, one name stays the main line (session 11)', async () => {
  const { popupLines } = await import('../../src/lib/placeName')
  expect(popupLines('Notre-Dame Cathedral Basilica : Nhà thờ Đức Bà')).toEqual(['Notre-Dame Cathedral Basilica', 'Nhà thờ Đức Bà'])
  expect(popupLines('Meiji Shrine : 明治神宮 (Meiji Jingū)')).toEqual(['Meiji Shrine', '明治神宮 (Meiji Jingū)'])
  expect(popupLines('Hotel Nikko')).toEqual(['Hotel Nikko', null])
  expect(popupLines('Chợ Bến Thành')).toEqual(['Chợ Bến Thành', null])
})

test('Money: Bank, ATM, Money exchange, Gold shop in money green with Google icons (session 22, E150)', async () => {
  const { categoryOf, pinLook } = await import('../../src/lib/pinCatalog')
  const { MATERIAL_ICONS } = await import('../../src/lib/materialIcons')
  const money = categoryOf('money')!
  expect(money.label).toBe('Money')
  expect(money.subs.map(s => s.label)).toEqual(['Bank', 'ATM', 'Money Exchange', 'Gold Shop'])
  const icons = { bank: 'account_balance', atm: 'local_atm', 'money-exchange': 'currency_exchange', 'gold-shop': 'payments' }
  for (const [key, icon] of Object.entries(icons)) {
    const look = pinLook({ category: 'money', subcategory: key, subsubcategory: null })
    expect(look).toMatchObject({ color: '#2E7D32', icon, art: null })
    expect(MATERIAL_ICONS[icon]).toBeTruthy()
  }
})
