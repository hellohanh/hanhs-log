// The pin categories (docs/pin-standard.md, decisions E28–E34): category ›
// sub-category › sub-sub-category, each with its colour and icon. Icons are
// Google Material Symbols names or Hanh's own drawings (src/assets/pin-icons).
// Keys are what the database stores; labels are what people see.

export type CategoryKey = 'accommodation' | 'airport' | 'attraction' | 'shopping' | 'transport' | 'money' | 'food'

export interface Leaf {
  key: string
  label: string
  icon: string
  /** A dish someone added (custom_dishes, session 14). */
  custom?: boolean
}
export interface Sub {
  key: string
  label: string
  icon: string
  color: string
  /** Third level (attraction types, food dishes). */
  leaves?: Leaf[]
}
export interface Category {
  key: CategoryKey
  label: string
  icon: string
  color: string
  /** What the second and third levels are called in the form. */
  subLabel?: string
  leafLabel?: string
  subs: Sub[]
}

/** Lower-case key from a label: "Bún bò Huế" → "bun-bo-hue". */
export function slug(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Keys come from the original wording (they're stored on every pin, so they
// never change); what people see is in Title Case (Hanh, session 10).
const s = (label: string, icon: string, color: string, leaves?: Leaf[]): Sub => ({ key: slug(label), label: labelCase(label), icon, color, leaves })
const l = (label: string, icon: string): Leaf => ({ key: slug(label), label: labelCase(label), icon })

/**
 * Title Case for catalogue labels (session 10): every word starts with a
 * capital ("Mall / Department Store", "Bánh Mì"), small joining words stay
 * lower-case after the first word ("Mac & Cheese", "Biscuits & Gravy"), and
 * capitals already there are kept ("Korean BBQ"). Hyphenated and
 * apostrophe words keep their own spelling ("Tex-Mex", "Po'boy").
 */
export function labelCase(label: string): string {
  const small = new Set(['of', 'the', 'and', 'in', 'on', 'at', 'by', 'for', 'to', 'de', 'la', 'a', 'an'])
  return label
    .split(/(\s+|\/|\()/)
    .map((w, i) => (i > 0 && small.has(w.toLocaleLowerCase()) ? w : w ? w[0].toLocaleUpperCase() + w.slice(1) : w))
    .join('')
}

// ---- Nom-Nom (E32): cuisine colour by region, dish icon by dish family ----
const REGION = {
  sea: '#D85A30',
  eastAsia: '#C23B22',
  southAsia: '#B35F00',
  europe: '#946B00',
  americas: '#A3502A',
  cafe: '#6F4325',
  bakery: '#B5651D',
  bar: '#8A4B0F',
  fusion: '#9C3F2E'
}

const VIETNAMESE: Leaf[] = [
  ...['Phở', 'Bún bò Huế', 'Bún riêu', 'Hủ tiếu', 'Mì', 'Bánh canh', 'Mì Quảng', 'Cao lầu'].map(d => l(d, 'ramen_dining')),
  ...['Bún (general)', 'Bún chả', 'Bún thịt nướng'].map(d => l(d, 'ramen_dining')),
  ...['Cơm (general)', 'Cơm tấm', 'Xôi', 'Cháo'].map(d => l(d, 'rice_chopsticks')),
  l('Bánh mì', 'banh_mi'),
  ...['Bánh xèo', 'Bánh cuốn', 'Bánh bèo / bột lọc', 'Bánh khọt'].map(d => l(d, 'skillet')),
  ...['Gỏi cuốn', 'Chả giò / nem rán'].map(d => l(d, 'spring_rolls')),
  l('Lẩu', 'fish_striped'),
  l('Đồ nướng / BBQ', 'cow'),
  l('Hải sản', 'fish_striped'),
  l('Nhậu', 'beer_meal'),
  l('Bò kho', 'cow'),
  l('Gà', 'chicken')
]

const dishes = (list: [string, string][]) => list.map(([d, i]) => l(d, i))

const CUISINES: Sub[] = [
  s('Vietnamese', 'restaurant', REGION.sea, VIETNAMESE),
  s('Thai', 'restaurant', REGION.sea, dishes([['Pad Thai', 'ramen_dining'], ['Green curry', 'soup_kitchen'], ['Tom yum', 'stockpot'], ['Som tam', 'nutrition'], ['Khao man gai', 'chicken']])),
  s('Filipino', 'restaurant', REGION.sea, dishes([['Adobo', 'chicken'], ['Sinigang', 'soup_kitchen'], ['Lechon', 'pig'], ['Pancit', 'ramen_dining'], ['Sisig', 'pig']])),
  s('Malaysian', 'restaurant', REGION.sea, dishes([['Nasi lemak', 'rice_chopsticks'], ['Laksa', 'ramen_dining'], ['Char kway teow', 'skillet'], ['Satay', 'kebab_dining'], ['Roti canai', 'bakery_dining']])),
  s('Indonesian', 'restaurant', REGION.sea, dishes([['Nasi goreng', 'rice_chopsticks'], ['Rendang', 'cow'], ['Sate', 'kebab_dining'], ['Gado-gado', 'nutrition'], ['Bakso', 'ramen_dining']])),
  s('Cambodian', 'restaurant', REGION.sea, dishes([['Fish amok', 'fish_striped'], ['Lok lak', 'cow'], ['Kuy teav', 'ramen_dining'], ['Num banh chok', 'dinner_dining'], ['Bai sach chrouk', 'pig']])),
  s('Laotian', 'restaurant', REGION.sea, dishes([['Larb', 'nutrition'], ['Khao piak sen', 'ramen_dining'], ['Tam mak hoong', 'nutrition'], ['Sai oua', 'pig'], ['Khao jee', 'banh_mi']])),
  s('Singaporean', 'restaurant', REGION.sea, dishes([['Hainanese chicken rice', 'chicken'], ['Chili crab', 'crab_2'], ['Laksa', 'ramen_dining'], ['Bak kut teh', 'pig'], ['Kaya toast', 'breakfast_dining']])),
  // Q5 (session 8): top 5 per cuisine, approved by Hanh. Fusion stays the last level.
  s('Japanese', 'restaurant', REGION.eastAsia, dishes([['Sushi / sashimi', 'set_meal'], ['Ramen', 'ramen_dining'], ['Udon / soba', 'ramen_dining'], ['Tempura', 'shrimp'], ['Yakitori / izakaya', 'kebab_dining']])),
  s('Korean', 'restaurant', REGION.eastAsia, dishes([['Korean BBQ', 'cow'], ['Bibimbap', 'rice_bowl'], ['Korean fried chicken', 'fried_chicken'], ['Jjigae / stew', 'soup_kitchen'], ['Tteokbokki', 'skillet']])),
  s('Chinese', 'restaurant', REGION.eastAsia, dishes([['Dumplings', 'takeout_dining'], ['Hot pot', 'local_fire_department'], ['Hand-pulled noodles', 'ramen_dining'], ['Peking duck', 'duck'], ['Sichuan', 'soup_kitchen']])),
  s('Taiwanese', 'restaurant', REGION.eastAsia, dishes([['Beef noodle soup', 'ramen_dining'], ['Xiao long bao', 'takeout_dining'], ['Lu rou fan', 'rice_bowl'], ['Night-market fried chicken', 'fried_chicken'], ['Bubble tea', 'glass_cup']])),
  s('Cantonese / Hong Kong', 'restaurant', REGION.eastAsia, dishes([['Dim sum', 'takeout_dining'], ['Roast meats / char siu', 'pig'], ['Wonton noodles', 'ramen_dining'], ['Congee', 'rice_bowl'], ['Cha chaan teng', 'breakfast_dining']])),
  s('Indian', 'restaurant', REGION.southAsia, dishes([['Curry', 'soup_kitchen'], ['Biryani', 'rice_bowl'], ['Tandoori', 'chicken'], ['Dosa', 'skillet'], ['Thali', 'dinner_dining']])),
  s('Italian', 'restaurant', REGION.europe, dishes([['Pizza', 'pizza'], ['Pasta', 'dinner_dining'], ['Risotto', 'rice_bowl'], ['Bistecca / steak', 'steak'], ['Gelato', 'ice_cream']])),
  s('French', 'restaurant', REGION.europe, dishes([['Bistro / brasserie', 'flatware'], ['Steak frites', 'steak'], ['Crêpes', 'skillet'], ['Oysters / seafood', 'crab'], ['Duck confit', 'duck']])),
  s('Spanish', 'restaurant', REGION.europe, dishes([['Tapas', 'tapas'], ['Paella', 'skillet'], ['Jamón', 'pig'], ['Seafood', 'shrimp'], ['Churros', 'bakery_dining']])),
  s('Greek', 'restaurant', REGION.europe, dishes([['Gyros / souvlaki', 'kebab_dining'], ['Moussaka', 'stockpot'], ['Greek salad', 'nutrition'], ['Grilled fish', 'fish_striped'], ['Lamb', 'sheep']])),
  s('Mediterranean', 'restaurant', REGION.europe, dishes([['Shawarma / kebab', 'kebab_dining'], ['Mezze / hummus', 'tapas'], ['Falafel', 'lunch_dining'], ['Grilled meats', 'outdoor_grill'], ['Lamb', 'sheep']])),
  s('American', 'restaurant', REGION.americas, dishes([['Burger', 'burger'], ['Steakhouse', 'steak'], ['BBQ', 'ribs'], ['Pizza', 'pizza'], ['Diner / breakfast', 'breakfast_plate']])),
  s('Southern / soul food', 'restaurant', REGION.americas, dishes([['Fried chicken', 'fried_chicken'], ['Catfish', 'catfish'], ['Biscuits & gravy', 'breakfast_plate'], ['Mac & cheese', 'mac_and_cheese'], ['Pie / cobbler', 'pie']])),
  s('Cajun / Creole', 'restaurant', REGION.americas, dishes([['Gumbo', 'soup_kitchen'], ['Crawfish boil', 'crab_2'], ["Po'boy", 'sandwich'], ['Jambalaya', 'rice_bowl'], ['Beignets', 'donut_small']])),
  s('Tex-Mex', 'restaurant', REGION.americas, dishes([['Tacos', 'taco'], ['Fajitas', 'skillet'], ['Enchiladas', 'dinner_dining'], ['Queso / nachos', 'nachos'], ['Burritos', 'burrito']])),
  s('Mexican', 'restaurant', REGION.americas, dishes([['Tacos', 'taco'], ['Mole', 'stockpot'], ['Tamales', 'corn'], ['Pozole', 'soup_kitchen'], ['Mariscos', 'shrimp']])),
  s('Café / coffee', 'coffee', REGION.cafe, dishes([['Coffee', 'coffee'], ['Vietnamese coffee', 'local_cafe'], ['Tea', 'emoji_food_beverage'], ['Bubble tea', 'glass_cup'], ['Brunch', 'brunch_dining']])),
  s('Bakery / dessert', 'bakery_dining', REGION.bakery, dishes([['Bakery / pastry', 'bakery_dining'], ['Cake', 'cake'], ['Ice cream', 'ice_cream'], ['Donuts', 'donut_small'], ['Cookies', 'cookies']])),
  s('Bar / drinks', 'local_bar', REGION.bar, dishes([['Cocktails', 'local_bar'], ['Wine', 'wine_bar'], ['Beer / brewery', 'sports_bar'], ['Spirits / sake', 'liquor'], ['Club / nightlife', 'nightlife']])),
  s('Fusion', 'restaurant', REGION.fusion)
]

export const CATEGORIES: Category[] = [
  {
    key: 'food',
    label: 'Nom-Nom',
    icon: 'restaurant',
    color: '#D85A30',
    subLabel: 'Cuisine',
    leafLabel: 'Dish',
    subs: CUISINES
  },
  {
    key: 'accommodation',
    label: 'Accommodation',
    icon: 'hotel',
    color: '#378ADD',
    subLabel: 'Type',
    subs: [
      s('Hotel', 'hotel', '#3D8FE0'),
      s('Vacation rental', 'key', '#2C7BD0'),
      s('Family / friends', 'family_home', '#1F68BA'),
      s('Resort', 'villa', '#17559C'),
      s('Homestay / guesthouse', 'cottage', '#10437E'),
      s('Cruise / overnight transport', 'directions_boat', '#0A3160')
    ]
  },
  {
    key: 'attraction',
    label: 'Attraction',
    icon: 'flag',
    color: '#B03A7A',
    subLabel: 'Group',
    leafLabel: 'Type',
    subs: [
      s('Landmarks & history', 'flag', '#B03A7A', dishes([['Landmark', 'flag'], ['Historic site / ruins', 'castle'], ['Bridge', 'waves'], ['General', 'location_on']])),
      s('Worship', 'church', '#982F69', dishes([['Church', 'church'], ['Temple / pagoda', 'temple_buddhist']])),
      s('Museums & shows', 'museum', '#80265A', dishes([['Museum', 'museum'], ['Show / theatre', 'local_activity'], ['Music venue', 'music_note']])),
      s('Nature & outdoors', 'landscape', '#691D4A', dishes([['Park / garden', 'nature_people'], ['Nature / hike', 'hiking'], ['Beach', 'beach_access'], ['Viewpoint', 'mountain_flag']])),
      s('Family fun', 'attractions', '#52153A', dishes([['Theme park / zoo', 'pets'], ['Aquarium', 'fish_striped']]))
    ]
  },
  {
    key: 'shopping',
    label: 'Shopping',
    icon: 'local_mall',
    color: '#639922',
    subLabel: 'Type',
    subs: [
      s('Mall / department store', 'local_mall', '#5E8F23'),
      s('Market', 'store', '#548120'),
      s('Souvenirs / gifts', 'redeem', '#4A731C'),
      s('Tailor / clothing', 'apparel', '#406519'),
      s('Grocery / supermarket', 'shopping_cart', '#375715'),
      s('Pharmacy', 'local_pharmacy', '#2D4911'),
      s('Bookstore', 'menu_book', '#243B0E'),
      s('Sports store', 'sports_basketball', '#1B2D0A')
    ]
  },
  {
    key: 'transport',
    label: 'Transport',
    icon: 'train',
    color: '#1D9E75',
    subLabel: 'Type',
    subs: [
      s('Train station', 'train', '#168A66'),
      s('Bus station', 'bus', '#13795A'),
      s('Metro / subway', 'tram', '#10684E'),
      s('Ferry / pier', 'directions_boat', '#0D5842'),
      s('Car / motorbike rental', 'directions_car', '#0A4836'),
      s('Taxi / ride pick-up', 'local_taxi', '#08392B'),
      s('Parking', 'local_parking', '#052A20')
    ]
  },
  {
    // Session 22 (E150): banks, ATMs, money exchange and gold shops, in money
    // green #2E7D32 (Hanh's pick B). Google icons in the pins until Hanh draws
    // line art for them (artFor gives none yet).
    key: 'money',
    label: 'Money',
    icon: 'payments',
    color: '#2E7D32',
    subLabel: 'Type',
    subs: [
      s('Bank', 'account_balance', '#2E7D32'),
      s('ATM', 'local_atm', '#2E7D32'),
      s('Money exchange', 'currency_exchange', '#2E7D32'),
      s('Gold shop', 'payments', '#2E7D32')
    ]
  },
  { key: 'airport', label: 'Airport', icon: 'flight', color: '#7F77DD', subs: [] }
]

export const MICHELIN_RED = '#9E2A2B'

export function categoryOf(key: string): Category | undefined {
  return CATEGORIES.find(c => c.key === key)
}

export interface CategoryPath {
  category: string
  subcategory: string | null
  subsubcategory: string | null
}

/**
 * Formal title case for a place name, applied on save so sloppy entries are
 * stored tidily (Hanh, session 6): "phở hòa pasteur" / "ANAN SAIGON" →
 * "Phở Hòa Pasteur" / "Anan Saigon". Lower-cases everything, then capitalises
 * the first letter after the start or a separator (space, - / ' ( . & dash).
 * Keeps diacritics; the name field stays editable for the odd acronym.
 * Small English / French joining words stay lower-case after the first word
 * (session 9): "Notre Dame Cathedral of Saigon". "a", "an" and "du" are left
 * out on purpose — they're also Vietnamese name words (Hội An, Phở A Long).
 */
const SMALL_WORDS = new Set(['of', 'the', 'and', 'in', 'on', 'at', 'by', 'for', 'to', 'de', 'la'])
/** Words always written in capitals (Hanh, session 14; ATM for Money spots, session 22). */
const ALL_CAPS = new Set(['bbq', 'atm'])
export function titleCase(s: string): string {
  return s
    .toLocaleLowerCase()
    .replace(/(^|[\s\-/'(.&–—])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toLocaleUpperCase())
    .replace(/(?<=\s)(\p{L}+)(?=\s)/gu, w => (SMALL_WORDS.has(w.toLocaleLowerCase()) ? w.toLocaleLowerCase() : w))
    .replace(/\p{L}+/gu, w => (ALL_CAPS.has(w.toLocaleLowerCase()) ? w.toLocaleUpperCase() : w))
}

export interface PinNode<T> {
  key: string
  label: string
  color: string
  count: number
  children: PinNode<T>[]
  /** Pins that sit directly at this node (their deeper level isn't set). */
  pins: T[]
}

type Placed = { category: string; subcategory: string | null; subsubcategory: string | null }

/**
 * Groups pins into the collapsible tree (category › sub › sub-sub › pins),
 * A–Z at every level (session 10), only including branches that have pins (E30, E53). A pin
 * whose deeper level isn't set — or uses a key not in the catalogue — sits
 * directly under its parent.
 */
export function buildPinTree<T extends Placed>(pins: T[]): PinNode<T>[] {
  const out: PinNode<T>[] = []
  for (const c of CATEGORIES) {
    const inCat = pins.filter(p => p.category === c.key)
    if (inCat.length === 0) continue
    const subKeys = new Set(c.subs.map(s => s.key))
    const catNode: PinNode<T> = { key: c.key, label: c.label, color: c.color, count: inCat.length, children: [], pins: [] }
    catNode.pins = inCat.filter(p => !p.subcategory || !subKeys.has(p.subcategory))
    for (const sub of c.subs) {
      const inSub = inCat.filter(p => p.subcategory === sub.key)
      if (inSub.length === 0) continue
      const leafKeys = new Set((sub.leaves ?? []).map(l => l.key))
      const subNode: PinNode<T> = { key: `${c.key}/${sub.key}`, label: sub.label, color: sub.color, count: inSub.length, children: [], pins: [] }
      subNode.pins = inSub.filter(p => !p.subsubcategory || !leafKeys.has(p.subsubcategory))
      for (const leaf of sub.leaves ?? []) {
        const inLeaf = inSub.filter(p => p.subsubcategory === leaf.key)
        if (inLeaf.length === 0) continue
        subNode.children.push({ key: `${c.key}/${sub.key}/${leaf.key}`, label: leaf.label, color: sub.color, count: inLeaf.length, children: [], pins: inLeaf })
      }
      catNode.children.push(subNode)
    }
    out.push(catNode)
  }
  // A–Z at every level, the places too (Hanh, session 10).
  const sortNode = (n: PinNode<T>) => {
    n.children.sort(byLabel)
    n.children.forEach(sortNode)
    n.pins.sort(byPlaceName)
  }
  out.sort(byLabel)
  out.forEach(sortNode)
  return out
}

const collator = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true })
/** A–Z by label, ignoring accents and capitals. */
export const byLabel = (a: { label: string }, b: { label: string }) => collator.compare(a.label, b.label)
/** A–Z by a place's name (rows without a name keep their order). */
export const byPlaceName = (a: unknown, b: unknown) => collator.compare((a as { name?: string }).name ?? '', (b as { name?: string }).name ?? '')

/** What a pin looks like from its category path: colour, icon and a label like "Nom-Nom › Vietnamese › Phở". */
/**
 * Hanh's line-art icon (session 11, Icon Set 1 at the medium even line
 * weight, in assets/pin-icons as ls_<key>.svg) for every non-food category,
 * group and type. Used inside the map pins and the pin popup only; small UI
 * (list rows, itinerary blocks) keeps `icon`. Nom-Nom and Money have none yet.
 */
export function artFor(category: string, key: string): string | null {
  return NO_ART.has(category) ? null : `ls_${key.replace(/-/g, '_')}`
}
/** Categories without line art yet: Nom-Nom, and Money (session 22) until Hanh draws it. */
const NO_ART = new Set(['food', 'money'])

export function pinLook(p: CategoryPath): { color: string; icon: string; art: string | null; label: string; parts: string[] } {
  const c = categoryOf(p.category)
  if (!c) return { color: '#5F5E5A', icon: 'location_on', art: null, label: p.category, parts: [p.category] }
  const sub = c.subs.find(x => x.key === p.subcategory)
  const leaf = sub?.leaves?.find(x => x.key === p.subsubcategory)
  const parts = [c.label, sub?.label, leaf?.label].filter(Boolean) as string[]
  return {
    color: sub?.color ?? c.color,
    icon: leaf?.icon ?? sub?.icon ?? c.icon,
    art: artFor(c.key, leaf?.key ?? sub?.key ?? c.key),
    label: parts.join(' › '),
    parts
  }
}

/** A dish someone added to a cuisine's list (migration 0017, session 14). */
export interface CustomDish {
  cuisine: string
  key: string
  label: string
}

/** The key an added dish is stored under: "x-" + its slug ("Bún Mắm" → "x-bun-mam"). */
export function customDishKey(label: string): string {
  return `x-${slug(label)}`.slice(0, 78)
}

/**
 * Puts the added dishes into their cuisines' lists (replacing any set before),
 * so every menu, tree and pin that reads the catalogue sees them. An added
 * dish uses its cuisine's icon. (Fusion, with no built-in list, still gets
 * the Main dish menu — DishPicker shows "+ Add a new dish…" for every cuisine.)
 */
export function setCustomDishes(list: CustomDish[]): void {
  const food = CATEGORIES.find(c => c.key === 'food')
  if (!food) return
  for (const sub of food.subs) {
    const built = (sub.leaves ?? []).filter(x => !x.custom)
    const added = list
      .filter(d => d.cuisine === sub.key && !built.some(b => b.key === d.key))
      .map(d => ({ key: d.key, label: d.label, icon: sub.icon, custom: true }))
    sub.leaves = built.length > 0 || added.length > 0 ? [...built, ...added] : undefined
  }
}
