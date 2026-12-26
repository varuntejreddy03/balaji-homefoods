export const PHONE = '8310339167'
export const WA = '918310339167'
export const EMAIL = 'Balajihomefoodsandcaterers@gmail.com'
export const INSTA = 'balajihomefoodsandcaterers'
export const FSSAI = '21226031000191'
export const ADDRESS = '15th Ward, Opp. Viswa Jyothi International School, Siruguppa, Karnataka 583121'
export const MAPS = 'https://maps.app.goo.gl/ZtFjFD7VaAqEyRUN7?g_st=awb'
export const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`

export type Cat = 'sweets' | 'hots' | 'pickles' | 'podies'
export interface Product { name: string; price: number; perKg?: boolean; cat: Cat; note?: string; star?: boolean; img?: string }

const p = (cat: Cat) => (name: string, price: number, perKg = false, note?: string): Product => ({ name, price, perKg, cat, note })
const s = p('sweets'), h = p('hots'), pk = p('pickles'), pd = p('podies')

export const PRODUCTS: Product[] = [
  s('Bondhi Laddu', 400, true), s('Gavvalu', 400, true), s('Bondhi Achu', 400), s('Groundnut Chikki', 500),
  s('Kaju Chikki', 1200), s('Gormitilu', 400), s('Panasa Thonalu', 400), s('Madatha Kaja', 400),
  s('Arisilu', 400), s('Sp. Arisilu (Pure Ghee)', 700), s('Kobbari Boorilu', 400), s('Sonniunda', 600),
  s('Chandravankalu (Moon Biscuit)', 600), s('Sadha Laddu', 500), s('Pala Kova', 600), s('Kova Karjikayi', 600),
  s('Venna Undalu', 600), s('Kobbari Laddu', 500),
  h('Chakkidalu', 400), h('Sp. Chakkidalu (Star)', 400), h('Chethi Chakkalu', 400), h('Round Chakkalu', 400),
  h('Karaposa', 400), h('Kara Boondi', 400), h('Palli Pakodi', 400), h('Ribbon Pakodi', 400),
  pk('Chicken Pickle', 1200, true), pk('Mango Pickle', 500), pk('Allam Pickle', 500), pk('Gongura Pickle', 500),
  pk('Lemon Pickle', 500), pk('Pandumorapakayi Pickle', 500), pk('Tomato Pickle', 500), pk('Vangakayi Pickle', 500),
  pk('Usirikayi Pickle', 500), pk('Cauliflower Pickle', 500), pk('Pandu Mirchi Gongura Pickle', 500), pk('Magayi Pickle', 500),
  pd('Kobbari Karam', 750), pd('Nalla Karam', 750), pd('Karivepaku Karam', 750), pd('Kakarikayi Karam', 750),
  pd('Idli Karam', 750), pd('Avasa Ginjala Karam', 750), pd('Munagaku Karam', 750), pd('Masala Karam', 750), pd('Kandi Karam', 750),
]

export const CATS: { id: Cat; en: string; te: string; kn: string; blurb: string; color: string }[] = [
  { id: 'sweets', en: 'Sweets', te: 'తీపి పదార్థాలు', kn: 'ಸಿಹಿ ತಿಂಡಿಗಳು', blurb: 'Laddu, arisilu, kaja, chikki and kova — the festive shelf.', color: '#B44A1F' },
  { id: 'hots', en: 'Hot Items', te: 'కారం పదార్థాలు', kn: 'ಖಾರ ತಿಂಡಿಗಳು', blurb: 'Chakkalu, pakodi and boondi for tea time and travel.', color: '#9A3412' },
  { id: 'pickles', en: 'Pickles', te: 'ఊరగాయలు', kn: 'ಉಪ್ಪಿನಕಾಯಿ', blurb: 'Mango, gongura, lemon, chicken and more — Andhra heat.', color: '#3F6B35' },
  { id: 'podies', en: 'Podies', te: 'పొడులు', kn: 'ಪುಡಿಗಳು', blurb: 'Karam podies to mix with hot rice and ghee.', color: '#8A5A12' },
]

// Client-confirmed star items (26 Dec, after preview) with their own photos.
const STAR_IMG: Record<string, string> = {
  'Bondhi Laddu': '/media/food/star-boondi-laddu.jpg',
  'Madatha Kaja': '/media/food/star-madatha-kaja.jpg',
  'Chethi Chakkalu': '/media/food/star-chakkalu.jpg',
  'Karaposa': '/media/food/star-karapusa.jpg',
}
for (const p of PRODUCTS) if (STAR_IMG[p.name]) { p.star = true; p.img = STAR_IMG[p.name] }
export const STAR_ITEMS = PRODUCTS.filter(p => p.star)
