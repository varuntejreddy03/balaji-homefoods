export const PHONE = '8310339167'
export const WA = '918310339167'
export const EMAIL = 'Balajihomefoodsandcaterers@gmail.com'
export const INSTA = 'balajihomefoodsandcaterers'
export const FSSAI = '21226031000191'
export const ADDRESS = '15th Ward, Opp. Viswa Jyothi International School, Siruguppa, Karnataka 583121'
export const MAPS = 'https://maps.app.goo.gl/ZtFjFD7VaAqEyRUN7?g_st=awb'
export const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`

export type Cat = 'sweets' | 'hots' | 'pickles' | 'podies' | 'rice' | 'handi' | 'palle' | 'vadiyalu'
export interface Product { name: string; price: number; perKg?: boolean; cat: Cat; note?: string; star?: boolean; seasonal?: boolean; limited?: boolean; img?: string; priceOnWhatsApp?: boolean }

const p = (cat: Cat) => (name: string, price: number, perKg = false, note?: string): Product => ({ name, price, perKg, cat, note })
const s = p('sweets'), h = p('hots'), pk = p('pickles'), pd = p('podies'), r = p('rice')
// Non-Veg Handi: client said cost will be told on WhatsApp — no price shown anywhere.
const nv = (name: string): Product => ({ name, price: 0, cat: 'handi', priceOnWhatsApp: true })
// Palle Ruchulu (village non-veg): cost on WhatsApp; prawns/bommidailu/chapala are limited items.
const pv = (name: string, limited = false): Product => ({ name, price: 0, cat: 'palle', priceOnWhatsApp: true, limited })
// Vadiyalu: each 1kg, cost on WhatsApp — no price shown anywhere.
const vd = (name: string): Product => ({ name: `${name} (1kg)`, price: 0, cat: 'vadiyalu', priceOnWhatsApp: true })

export const PRODUCTS: Product[] = [
  s('Bondhi Laddu', 400, true), s('Gavvalu', 400, true), s('Bondhi Achu', 400), s('Groundnut Chikki', 500),
  s('Kaju Chikki', 1200), s('Kaju Katli', 1000), s('Gormitilu', 400), s('Panasa Thonalu', 400), s('Madatha Kaja', 400),
  s('Arisilu', 400), s('Sp. Arisilu (Pure Ghee)', 700), s('Kobbari Boorilu', 400), s('Sonniunda', 600),
  s('Chandravankalu (Moon Biscuit)', 600), s('Sadha Laddu', 500), s('Pala Kova', 600), s('Kova Karjikayi', 600),
  s('Venna Undalu', 600), s('Kobbari Laddu', 500), s('Dry Fruit Laddu', 1400, true), s('Karjikayi', 600, true),
  h('Chakkidalu', 400), h('Sp. Chakkidalu (Star)', 400), h('Chethi Chakkalu', 400), h('Round Chakkalu', 400),
  h('Karaposa', 400), h('Kara Boondi', 400), h('Palli Pakodi', 400), h('Ribbon Pakodi', 400),
  pk('Chicken Pickle', 1200, true), pk('Mango Pickle', 500), pk('Allam Pickle', 500), pk('Gongura Pickle', 500),
  pk('Lemon Pickle', 500), pk('Pandumorapakayi Pickle', 500), pk('Tomato Pickle', 500), pk('Vangakayi Pickle', 500),
  pk('Usirikayi Pickle', 500), pk('Cauliflower Pickle', 500), pk('Pandu Mirchi Gongura Pickle', 500), pk('Magayi Pickle', 500),
  pd('Kobbari Karam', 750), pd('Nalla Karam', 750), pd('Karivepaku Karam', 750), pd('Kakarikayi Karam', 750),
  pd('Idli Karam', 750), pd('Avasa Ginjala Karam', 750), pd('Munagaku Karam', 750), pd('Masala Karam', 750), pd('Kandi Karam', 750),
  r('Bagara Rice', 500, true), r('Coconut Rice', 500, true), r('Vegetable Pulao', 500, true), r('Pulihora', 500, true), r('Fried Rice', 500, true),
  nv('Hyderabad Chicken Dum Biryani'), nv('Double Masala Chicken Dum Biryani'), nv('Chicken Fry Piece Biryani'), nv('Chicken Mughlai Biryani'),
  pv('Ragi Sangati + Natu Kodi Pulusu'), pv('Natu Kodi Pulusu'), pv('Prawns Fry', true), pv('Bommidailu Pulusu', true), pv('Chapala Pulusu', true),
  vd('Minapa Vadiyalu'), vd('Pesara Vadiyalu'), vd('Biyyam Pindi Vadiyalu'), vd('Saggubiyyam Vadiyalu'), vd('Gummadikaya Vadiyalu'), vd('Regi Vadiyalu'),
]

export const CATS: { id: Cat; en: string; te: string; kn: string; blurb: string; color: string }[] = [
  { id: 'sweets', en: 'Sweets', te: 'తీపి పదార్థాలు', kn: 'ಸಿಹಿ ತಿಂಡಿಗಳು', blurb: 'Laddu, arisilu, kaja, chikki and kova — the festive shelf.', color: '#B44A1F' },
  { id: 'hots', en: 'Hot Items', te: 'కారం పదార్థాలు', kn: 'ಖಾರ ತಿಂಡಿಗಳು', blurb: 'Chakkalu, pakodi and boondi for tea time and travel.', color: '#9A3412' },
  { id: 'pickles', en: 'Pickles', te: 'ఊరగాయలు', kn: 'ಉಪ್ಪಿನಕಾಯಿ', blurb: 'Mango, gongura, lemon, chicken and more — Andhra heat.', color: '#3F6B35' },
  { id: 'podies', en: 'Podies', te: 'పొడులు', kn: 'ಪುಡಿಗಳು', blurb: 'Karam podies to mix with hot rice and ghee.', color: '#8A5A12' },
  { id: 'rice', en: 'Rice Items', te: 'అన్నం వంటకాలు', kn: 'ಅನ್ನದ ಖಾದ್ಯಗಳು', blurb: 'Bagara, coconut, pulao, pulihora and fried rice — hot boxes, order 2 hours before.', color: '#7A3B12' },
  { id: 'handi', en: 'Non-Veg Handi', te: 'నాన్-వెజ్ హండి', kn: 'ನಾನ್-ವೆಜ್ ಹಂಡಿ', blurb: 'Hyderabad chicken dum, double masala, fry piece and mughlai biryani — cost on WhatsApp.', color: '#6B2110' },
  { id: 'palle', en: 'Palle Ruchulu', te: 'పల్లె రుచులు', kn: 'ಹಳ್ಳಿ ರುಚಿಗಳು', blurb: 'Village non-veg — ragi sangati, natu kodi pulusu, prawns fry and fish pulusu. Cost on WhatsApp.', color: '#5C2E12' },
  { id: 'vadiyalu', en: 'Vadiyalu', te: 'వడియాలు', kn: 'ವಡಿಯಾಲು', blurb: 'Minapa, pesara, biyyam pindi, saggubiyyam, gummadikaya and regi vadiyalu — 1kg each, cost on WhatsApp.', color: '#7A5A12' },
]

// Star items named by client; licensed Pexels/Wikimedia Commons illustrative photos (not client-sent images).
const ITEM_IMG: Record<string, string> = {
  'Bondhi Laddu': '/media/food/boondi-laddu-v5.jpg',
  'Madatha Kaja': '/media/food/item-madatha-kaja.webp',
  'Chethi Chakkalu': '/media/food/item-chakkalu.webp',
  'Karaposa': '/media/food/item-karapusa.webp',
  'Chicken Pickle': '/media/food/item-chicken-pickle.webp',
  'Arisilu': '/media/food/item-arisilu-v2.jpg',
  'Mango Pickle': '/media/food/item-mango-pickle.webp',
  'Palli Pakodi': '/media/food/item-pakodi.webp',
  'Venna Undalu': '/media/food/item-venna-undalu.webp',
  'Kobbari Laddu': '/media/food/item-kobbari-laddu.webp',
  'Pandu Mirchi Gongura Pickle': '/media/food/item-pandu-mirchi-pickle.webp',
  'Magayi Pickle': '/media/food/item-magayi-pickle.webp',
  'Idli Karam': '/media/food/item-idli-karam.webp',
  'Avasa Ginjala Karam': '/media/food/item-avasagingala-karam.webp',
  'Munagaku Karam': '/media/food/item-munagaku-karam.webp',
  'Masala Karam': '/media/food/item-masala-karam.webp',
  'Kandi Karam': '/media/food/item-kandi-karam.webp',
  'Bagara Rice': '/media/food/bagara-rice.jpg',
}
const STAR = new Set(['Bondhi Laddu', 'Madatha Kaja', 'Chethi Chakkalu', 'Karaposa'])
const SEASONAL = new Set(['Magayi Pickle', 'Mango Pickle'])
for (const p of PRODUCTS) { if (SEASONAL.has(p.name)) p.seasonal = true; if (ITEM_IMG[p.name]) { p.img = ITEM_IMG[p.name]; if (STAR.has(p.name)) p.star = true } }
export const STAR_ITEMS = PRODUCTS.filter(p => p.star)
