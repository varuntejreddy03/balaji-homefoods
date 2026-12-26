import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Clock, Instagram, Mail, Menu, MessageCircle, Minus, Phone, Plus, Search, ShoppingBasket, X } from 'lucide-react'
import { CATS, EMAIL, FSSAI, INSTA, PHONE, PRODUCTS, waLink, type Cat, type Product } from './data'
import { t, type Lang } from './i18n'

type Page = 'home' | 'about' | 'products' | 'caterers' | 'testimonials' | 'contact'
const PAGES: Page[] = ['home', 'about', 'products', 'caterers', 'testimonials', 'contact']
const pathOf = (p: Page) => (p === 'home' ? '/' : `/${p}`)
const pageOf = (): Page => { const s = location.pathname.replace(/\//g, '') as Page; return PAGES.includes(s) ? s : 'home' }
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
const CAT_IMG: Record<Cat, string> = { sweets: '/media/food/sweets.webp', hots: '/media/food/hots.webp', pickles: '/media/food/pickles.webp', podies: '/media/food/podies.webp' }
const CAT_LINE: Record<Cat, string> = {
  sweets: 'Bondhi laddu, arisilu, madatha kaja, chikki, pala kova.',
  hots: 'Chakkalu, karaposa, kara boondi, ribbon pakodi.',
  pickles: 'Chicken, mango, gongura, lemon, tomato, usirikayi.',
  podies: 'Kobbari, nalla, karivepaku, kakarikayi karam.',
}

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.1 })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  })
}

type Ctx = { lang: Lang; go: (p: Page, c?: Cat) => void; add: (p: Product, d?: number) => void; cart: Record<string, number> }

export default function App() {
  const [page, setPage] = useState<Page>(pageOf)
  const [lang, setLang] = useState<Lang>((localStorage.getItem('balaji-lang') as Lang) || 'en')
  const [menu, setMenu] = useState(false)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [catFilter, setCatFilter] = useState<Cat | 'all'>('all')
  useEffect(() => { localStorage.setItem('balaji-lang', lang); document.documentElement.lang = lang }, [lang])
  useEffect(() => { const on = () => setPage(pageOf()); addEventListener('popstate', on); return () => removeEventListener('popstate', on) }, [])
  useEffect(() => { document.title = `${t(page, lang)} — Balaji Homefoods and Caterers`; scrollTo({ top: 0 }) }, [page, lang])
  useReveal()
  const go = (p: Page, cat?: Cat) => { if (cat) setCatFilter(cat); history.pushState({}, '', pathOf(p)); setPage(p); setMenu(false) }
  const cartItems = Object.entries(cart).map(([name, qty]) => ({ product: PRODUCTS.find(p => p.name === name)!, qty })).filter(i => i.product && i.qty > 0)
  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0)
  const cartTotal = cartItems.reduce((a, i) => a + i.qty * i.product.price, 0)
  const add = (p: Product, d = 1) => setCart(c => ({ ...c, [p.name]: Math.max(0, (c[p.name] || 0) + d) }))
  const ctx: Ctx = { lang, go, add, cart }
  const orderMsg = `Hello Balaji Homefoods, I would like to order:\n${cartItems.map(i => `• ${i.product.name} × ${i.qty} — ${inr(i.qty * i.product.price)}`).join('\n')}\nTotal (before shipping): ${inr(cartTotal)}\nName:\nDelivery address:`

  return (
    <div className="min-h-screen bg-[#FBF3E2] text-[#2E0D0B]">
      <div className="bg-[#2E0D0B] text-[#F3E3C3] text-[13px] font-semibold tracking-wide">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2">
          <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#C99A2B]" /> {t('open247', lang)}</span>
          <span className="hidden md:inline">FSSAI Lic. No. {FSSAI}</span>
          <a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-1.5 text-white"><Phone size={14} className="text-[#C99A2B]" /> {PHONE}</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-[#571C14] bg-[#FFF9EE]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2.5">
          <button onClick={() => go('home')} className="flex min-w-0 items-center gap-3 text-left" aria-label="Balaji Homefoods home">
            <img src="/media/logo.webp" alt="Balaji Home Foods and Caterers logo" width={54} height={54} className="h-[54px] w-[54px] shrink-0 rounded-full object-cover ring-2 ring-[#C99A2B]" />
            <span className="leading-none">
              <span className="font-display block text-[24px] text-[#571C14]">Balaji</span>
              <span className="mt-1 block whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#B44A22]">Homefoods &amp; Caterers</span>
            </span>
          </button>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {PAGES.map(p => (
              <button key={p} onClick={() => go(p)} className={`border-b-[3px] pb-1 text-[15px] font-bold uppercase tracking-[0.08em] ${page === p ? 'border-[#B44A22] text-[#571C14]' : 'border-transparent text-[#571C14]/70 hover:text-[#571C14]'}`}>{t(p, lang)}</button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-1 text-[14px] font-extrabold min-[420px]:flex" role="group" aria-label="Language">
              {(['en', 'te', 'kn'] as Lang[]).map((l, i) => (
                <span key={l} className="flex items-center gap-1">{i > 0 && <span className="text-[#571C14]/30">/</span>}
                  <button onClick={() => setLang(l)} className={`px-1 py-2 ${lang === l ? 'text-[#B44A22] underline underline-offset-4' : 'text-[#571C14]/60'}`}>{l === 'en' ? 'EN' : l === 'te' ? 'తెలుగు' : 'ಕನ್ನಡ'}</button></span>
              ))}
            </div>
            <button onClick={() => setCartOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-[3px] bg-[#571C14] text-[#FBF3E2]" aria-label={t('yourOrder', lang)}>
              <ShoppingBasket size={20} />
              {cartCount > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#C99A2B] px-1 text-[11px] font-extrabold text-[#2E0D0B]">{cartCount}</span>}
            </button>
            <button onClick={() => setMenu(!menu)} className="grid h-11 w-11 place-items-center rounded-[3px] border-2 border-[#571C14] text-[#571C14] lg:hidden" aria-label="Menu" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <nav className="border-t border-[#571C14]/15 bg-[#FFF9EE] px-4 py-2 lg:hidden" aria-label="Mobile">
            {PAGES.map(p => <button key={p} onClick={() => go(p)} className={`block w-full border-b border-[#571C14]/10 px-2 py-3.5 text-left font-display text-[20px] last:border-0 ${page === p ? 'text-[#B44A22]' : 'text-[#571C14]'}`}>{t(p, lang)}</button>)}
            <div className="flex gap-4 px-2 py-3 text-[15px] font-extrabold">
              {(['en', 'te', 'kn'] as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} className={lang === l ? 'text-[#B44A22] underline underline-offset-4' : 'text-[#571C14]/60'}>{l === 'en' ? 'English' : l === 'te' ? 'తెలుగు' : 'ಕನ್ನಡ'}</button>)}
            </div>
          </nav>
        )}
      </header>

      <main>
        {page === 'home' && <Home {...ctx} />}
        {page === 'about' && <About {...ctx} />}
        {page === 'products' && <Products {...ctx} catFilter={catFilter} setCatFilter={setCatFilter} openCart={() => setCartOpen(true)} />}
        {page === 'caterers' && <Caterers {...ctx} />}
        {page === 'testimonials' && <Testimonials {...ctx} />}
        {page === 'contact' && <Contact {...ctx} />}
      </main>

      <footer className="bg-[#2E0D0B] text-[#F3E3C3]">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 md:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/media/logo.webp" alt="" width={58} height={58} className="h-[58px] w-[58px] rounded-full object-cover ring-2 ring-[#C99A2B]" />
              <p className="font-display text-[26px] leading-tight text-white">Balaji<br /><span className="text-[13px] font-sans font-extrabold uppercase tracking-[0.22em] text-[#C99A2B]">Homefoods &amp; Caterers</span></p>
            </div>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[#F3E3C3]/85">Sweets, hot items, pickles and podies with Andhra taste, and catering for functions. Order by phone or WhatsApp — open 24/7.</p>
            <p className="mt-4 text-sm font-bold tracking-wide">FSSAI Lic. No. {FSSAI}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#C99A2B]">Pages</p>
            <ul className="mt-4 space-y-2.5 text-[16px] font-semibold">{PAGES.map(p => <li key={p}><button onClick={() => go(p)} className="hover:text-white">{t(p, lang)}</button></li>)}</ul>
          </nav>
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#C99A2B]">Order</p>
            <ul className="mt-4 space-y-3 text-[16px] font-semibold">
              <li><a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-2.5 hover:text-white"><Phone size={17} /> +91 {PHONE}</a></li>
              <li><a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 hover:text-white"><MessageCircle size={17} /> WhatsApp order</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2.5 break-all hover:text-white"><Mail size={17} className="shrink-0" /> {EMAIL}</a></li>
              <li><a href={`https://www.instagram.com/${INSTA}/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 hover:text-white"><Instagram size={17} /> @{INSTA}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-[13px] text-[#F3E3C3]/70">
            <span>Food photos are illustrative until the kitchen's own photos are added. Photos: Pexels.</span>
            <a href="https://www.staffarc.in/" target="_blank" rel="noreferrer" className="font-bold text-[#F3E3C3]">Made with ❤️ by <span className="text-[#E8873A]">StaffArc</span></a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t-2 border-[#2E0D0B] lg:hidden">
        <a href={`tel:+91${PHONE}`} className="flex h-[54px] items-center justify-center gap-2 bg-[#FFF9EE] text-[15px] font-extrabold uppercase tracking-wider text-[#571C14]"><Phone size={18} /> {t('callNow', lang)}</a>
        <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="flex h-[54px] items-center justify-center gap-2 bg-[#2F5D3A] text-[15px] font-extrabold uppercase tracking-wider text-white"><MessageCircle size={18} /> WhatsApp</a>
      </div>
      <div className="h-[54px] lg:hidden" />

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setCartOpen(false)}>
          <aside className="absolute right-0 top-0 flex h-full w-[min(420px,92vw)] flex-col bg-[#FFF9EE]" onClick={e => e.stopPropagation()} aria-label={t('yourOrder', lang)}>
            <div className="flex items-center justify-between border-b-2 border-[#571C14] px-5 py-4">
              <h2 className="font-display text-[24px] text-[#571C14]">{t('yourOrder', lang)}</h2>
              <button onClick={() => setCartOpen(false)} aria-label="Close" className="grid h-10 w-10 place-items-center border-2 border-[#571C14] rounded-[3px]"><X /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? <p className="text-[16px] text-[#571C14]/70">Nothing added yet. Pick items from the price list.</p> :
                cartItems.map(({ product, qty }) => (
                  <div key={product.name} className="flex items-center gap-3 border-b border-[#571C14]/12 py-3.5">
                    <div className="min-w-0 flex-1"><p className="font-bold leading-tight">{product.name}</p><p className="text-sm text-[#571C14]/65">{inr(product.price)}{product.perKg ? ' / kg' : ''}</p></div>
                    <div className="flex items-center border-2 border-[#571C14] rounded-[3px]">
                      <button onClick={() => add(product, -1)} className="grid h-9 w-9 place-items-center" aria-label={`Remove one ${product.name}`}><Minus size={16} /></button>
                      <span className="w-7 text-center font-extrabold">{qty}</span>
                      <button onClick={() => add(product)} className="grid h-9 w-9 place-items-center" aria-label={`Add one ${product.name}`}><Plus size={16} /></button>
                    </div>
                    <p className="w-16 text-right font-extrabold">{inr(qty * product.price)}</p>
                  </div>
                ))}
            </div>
            <div className="border-t-2 border-[#571C14] px-5 py-5">
              <p className="flex justify-between text-[18px] font-extrabold"><span>Total</span><span>{inr(cartTotal)}</span></p>
              <p className="mt-1 text-sm text-[#571C14]/70">{t('shippingNote', lang)}</p>
              <a href={cartItems.length ? waLink(orderMsg) : undefined} target="_blank" rel="noreferrer" aria-disabled={!cartItems.length}
                className={`mt-4 flex h-[52px] items-center justify-center gap-2 rounded-[3px] text-[15px] font-extrabold uppercase tracking-wider text-white ${cartItems.length ? 'bg-[#2F5D3A]' : 'pointer-events-none bg-[#571C14]/30'}`}>
                <MessageCircle size={19} /> {t('sendOrder', lang)}</a>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

function LedgerRow({ p, add, cart }: { p: Product; add: Ctx['add']; cart: Ctx['cart'] }) {
  const qty = cart[p.name] || 0
  return (
    <div className="flex items-baseline py-[11px]">
      <span className="text-[17px] font-semibold leading-snug">{p.name}</span>
      <span className="ledger-dots" aria-hidden />
      <span className="whitespace-nowrap text-[17px] font-extrabold text-[#571C14]">{inr(p.price)}{p.perKg && <span className="text-[13px] font-bold text-[#B44A22]"> /kg</span>}</span>
      {qty === 0 ? (
        <button onClick={() => add(p)} className="ml-3 grid h-9 w-9 shrink-0 translate-y-1 place-items-center self-center rounded-[3px] border-2 border-[#571C14] text-[#571C14] transition hover:bg-[#571C14] hover:text-[#FBF3E2]" aria-label={`Add ${p.name}`}><Plus size={17} /></button>
      ) : (
        <span className="ml-3 flex shrink-0 translate-y-1 items-center self-center rounded-[3px] bg-[#571C14] text-[#FBF3E2]">
          <button onClick={() => add(p, -1)} className="grid h-9 w-8 place-items-center" aria-label={`Remove one ${p.name}`}><Minus size={15} /></button>
          <span className="w-6 text-center text-sm font-extrabold">{qty}</span>
          <button onClick={() => add(p)} className="grid h-9 w-8 place-items-center" aria-label={`Add one ${p.name}`}><Plus size={15} /></button>
        </span>
      )}
    </div>
  )
}

function Home({ lang, go, add, cart }: Ctx) {
  const featured = ['Bondhi Laddu', 'Sp. Arisilu (Pure Ghee)', 'Kaju Chikki', 'Madatha Kaja', 'Chakkidalu', 'Karaposa', 'Ribbon Pakodi', 'Kara Boondi', 'Chicken Pickle', 'Gongura Pickle', 'Mango Pickle', 'Nalla Karam'].map(n => PRODUCTS.find(p => p.name === n)!)
  const marquee = PRODUCTS.map(p => p.name)
  return (
    <>
      <section className="grid lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 flex flex-col justify-center bg-[#571C14] px-5 py-12 text-[#FBF3E2] sm:px-10 lg:order-1 lg:py-20 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+1rem))]">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.28em] text-[#E8B54D]">Andhra Home Foods · Open 24/7</p>
          <h1 className="font-display mt-5 text-[44px] leading-[1.08] sm:text-[58px] xl:text-[68px]">Bondhi laddu.<br />Gongura pickle.<br /><span className="text-[#E8B54D]">Hot rice, ghee.</span></h1>
          <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#FBF3E2]/88">{t('heroSub', lang)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="flex h-[52px] items-center gap-2.5 rounded-[3px] bg-[#2F5D3A] px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-white"><MessageCircle size={19} /> {t('orderWa', lang)}</a>
            <button onClick={() => go('products')} className="flex h-[52px] items-center gap-2.5 rounded-[3px] border-2 border-[#FBF3E2]/70 px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#FBF3E2] hover:bg-[#FBF3E2] hover:text-[#571C14]">{t('viewProducts', lang)} <ArrowRight size={18} /></button>
          </div>
          <p className="mt-8 border-t border-[#FBF3E2]/20 pt-5 text-[15px] font-semibold text-[#FBF3E2]/80">
            37 items on the list · Sweets from ₹400 · Pickles ₹500 · FSSAI {FSSAI}
          </p>
        </div>
        <div className="img-zoom order-1 overflow-hidden lg:order-2">
          <img src="/media/food/hero-laddu.webp" alt="Hands holding a plate of laddu" width={900} height={1350} fetchPriority="high" className="h-[46vh] w-full object-cover object-[50%_38%] lg:h-full lg:min-h-[640px]" />
        </div>
      </section>

      <div className="overflow-hidden bg-[#C99A2B] py-2.5" aria-hidden>
        <div className="marquee flex w-max whitespace-nowrap">
          {[0, 1].map(k => <span key={k} className="font-display text-[17px] text-[#2E0D0B]">{marquee.map(n => `${n}  ✦  `).join('')}</span>)}
        </div>
      </div>

      <section className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
        <div className="rv flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[38px] leading-tight text-[#571C14] sm:text-[48px]">Four shelves,<br />one kitchen.</h2>
          <button onClick={() => go('products')} className="mb-2 inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#B44A22]">Full price list <ArrowRight size={17} /></button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATS.map((c, i) => {
            const items = PRODUCTS.filter(p => p.cat === c.id)
            return (
              <button key={c.id} onClick={() => go('products', c.id)} className={`rv img-zoom group relative block overflow-hidden rounded-[3px] text-left ${i % 2 ? 'lg:mt-10' : ''}`}>
                <img src={CAT_IMG[c.id]} alt={`${c.en} at Balaji Homefoods`} width={900} height={1100} loading="lazy" className="h-[380px] w-full object-cover lg:h-[440px]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E0D0B]/92 via-[#2E0D0B]/55 to-transparent p-5 pt-16 text-[#FBF3E2]">
                  <span className="font-display block text-[30px] leading-none">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</span>
                  <span className="mt-2 block text-[14.5px] leading-snug text-[#FBF3E2]/85">{CAT_LINE[c.id]}</span>
                  <span className="mt-3 block text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#E8B54D]">{items.length} items · from {inr(Math.min(...items.map(p => p.price)))}</span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="bg-[#FFF9EE] border-y-2 border-[#571C14]/12">
        <div className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
          <div className="rv grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[38px] leading-tight text-[#571C14] sm:text-[48px]">From the<br />price list.</h2>
              <p className="mt-4 max-w-[320px] text-[16.5px] leading-relaxed text-[#571C14]/75">Tap + to build your order, then send it on WhatsApp. {t('shippingNote', lang)}</p>
              <img src="/media/food/sweets-box.webp" alt="Box of laddu" width={900} height={600} loading="lazy" className="mt-8 hidden w-full rounded-[3px] object-cover lg:block" />
            </div>
            <div className="grid gap-x-12 md:grid-cols-2">
              {featured.map(p => <LedgerRow key={p.name} p={p} add={add} cart={cart} />)}
            </div>
          </div>
          <div className="rv mt-10 flex flex-wrap gap-3">
            <button onClick={() => go('products')} className="flex h-[52px] items-center gap-2.5 rounded-[3px] bg-[#571C14] px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#FBF3E2]">See all 37 items <ArrowRight size={18} /></button>
            <a href={`tel:+91${PHONE}`} className="flex h-[52px] items-center gap-2.5 rounded-[3px] border-2 border-[#571C14] px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#571C14]"><Phone size={18} /> Call {PHONE}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
        <h2 className="rv font-display text-[38px] text-[#571C14] sm:text-[48px]">How ordering works</h2>
        <div className="mt-10 grid gap-0 md:grid-cols-3">
          {[
            ['01', 'Send your list', 'Add items here, or message the names straight on WhatsApp. Call any time — open 24/7.'],
            ['02', 'Confirm weight & shipping', 'Pack sizes and shipping charges are confirmed with you after the order, before dispatch.'],
            ['03', 'Food reaches home', 'Sweets for the festival shelf, hots for tea time, pickle and podi for hot rice and ghee.'],
          ].map(([n, h, b]) => (
            <div key={n} className="rv border-t-[3px] border-[#571C14] py-7 pr-8 md:border-l md:border-t-0 md:pl-8 md:first:border-l-0 md:first:pl-0">
              <p className="font-display text-[40px] text-[#B44A22]">{n}</p>
              <h3 className="mt-2 text-[20px] font-extrabold text-[#571C14]">{h}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#571C14]/75">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src="/media/food/catering.webp" alt="South Indian meal served on a banana leaf" width={1000} height={1393} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-[#1E4028]/78" />
        <div className="relative mx-auto max-w-[1240px] px-4 py-20 text-[#FBF3E2] lg:py-28">
          <p className="rv text-[12px] font-extrabold uppercase tracking-[0.28em] text-[#E8B54D]">Balaji Caterers</p>
          <h2 className="rv font-display mt-4 max-w-[640px] text-[40px] leading-[1.12] sm:text-[56px]">A function at home?<br />We cook for the crowd.</h2>
          <p className="rv mt-5 max-w-[520px] text-[18px] leading-relaxed text-[#FBF3E2]/88">Tell us the date, guests and venue. Menu and pricing are discussed with you directly — nothing is fixed without your word.</p>
          <button onClick={() => go('caterers')} className="rv mt-8 flex h-[52px] items-center gap-2.5 rounded-[3px] bg-[#C99A2B] px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#2E0D0B]">Ask about catering <ArrowRight size={18} /></button>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="rv img-zoom overflow-hidden rounded-[3px]"><img src="/media/food/podies.webp" alt="Bowls of ground spices and karam podies" width={1000} height={667} loading="lazy" className="h-[340px] w-full object-cover lg:h-[440px]" /></div>
          <div className="rv">
            <h2 className="font-display text-[38px] leading-tight text-[#571C14] sm:text-[48px]">Andhra taste,<br />made like home.</h2>
            <p className="mt-5 text-[17.5px] leading-relaxed text-[#571C14]/80">Balaji Homefoods and Caterers makes the foods Andhra homes keep ready — laddu and arisilu for festivals, chakkalu and pakodi for evenings, pickles that carry a whole meal, and karam podies for hot rice with ghee. Hygienic, tasty, and priced on the list for everyone to see.</p>
            <ul className="mt-6 space-y-3 text-[16.5px] font-semibold text-[#571C14]">
              {['Prices printed openly — 37 items, no surprises', `FSSAI Lic. No. ${FSSAI}`, 'English, Telugu and Kannada — order in your language'].map(s => <li key={s} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-[#2F5D3A]" /> {s}</li>)}
            </ul>
            <button onClick={() => go('about')} className="mt-8 inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#B44A22]">About Balaji <ArrowRight size={17} /></button>
          </div>
        </div>
      </section>

      <Faq lang={lang} />
      <FinalCta />
    </>
  )
}

function Faq({ lang }: { lang: Lang }) {
  const faqs: [string, string][] = [
    ['How do I order?', `Add items on this site and send the list on WhatsApp, or call ${PHONE}. We are open 24/7.`],
    ['What are the shipping charges?', 'Shipping charges will be informed after the order — confirmed with you before dispatch.'],
    ['Prices are per kg or per pack?', 'Bondhi Laddu, Gavvalu and Chicken Pickle are priced per kg. For other items, pack size is confirmed on WhatsApp when you order.'],
    ['Do you take catering orders?', 'Yes. Share your event date, guest count and venue on the Caterers page or WhatsApp, and the menu is discussed directly.'],
  ]
  return (
    <section className="border-t-2 border-[#571C14]/12 bg-[#FFF9EE]">
      <div className="mx-auto max-w-[880px] px-4 py-16 lg:py-20">
        <h2 className="rv font-display text-[36px] text-[#571C14] sm:text-[44px]">Before you order</h2>
        <div className="mt-8">
          {faqs.map(([q, a]) => (
            <details key={q} className="rv group border-b border-[#571C14]/15 py-5">
              <summary className="cursor-pointer list-none text-[18px] font-extrabold text-[#571C14] marker:hidden">{q}<span className="float-right text-[#B44A22] group-open:rotate-45 transition-transform inline-block"><Plus size={20} /></span></summary>
              <p className="mt-2.5 max-w-[680px] text-[16.5px] leading-relaxed text-[#571C14]/78">{a}</p>
            </details>
          ))}
        </div>
        <p className="sr-only">{lang}</p>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="bg-[#571C14] text-center text-[#FBF3E2]">
      <div className="mx-auto max-w-[900px] px-4 py-16 lg:py-24">
        <p className="rv text-[12px] font-extrabold uppercase tracking-[0.28em] text-[#E8B54D]">Order any time · Open 24/7</p>
        <a href={`tel:+91${PHONE}`} className="rv font-display mt-4 block text-[46px] leading-none text-white sm:text-[72px]">{PHONE}</a>
        <div className="rv mt-9 flex flex-wrap justify-center gap-3">
          <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="flex h-[52px] items-center gap-2.5 rounded-[3px] bg-[#2F5D3A] px-7 text-[14px] font-extrabold uppercase tracking-[0.12em] text-white"><MessageCircle size={19} /> Order on WhatsApp</a>
          <a href={`tel:+91${PHONE}`} className="flex h-[52px] items-center gap-2.5 rounded-[3px] border-2 border-[#FBF3E2]/70 px-7 text-[14px] font-extrabold uppercase tracking-[0.12em]"><Phone size={18} /> Call now</a>
        </div>
      </div>
    </section>
  )
}

function PageHead({ title, line, img, alt }: { title: string; line: string; img: string; alt: string }) {
  return (
    <section className="grid bg-[#571C14] text-[#FBF3E2] lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:py-16 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+1rem))]">
        <h1 className="font-display text-[42px] leading-[1.1] sm:text-[56px]">{title}</h1>
        <p className="mt-4 max-w-[520px] text-[17.5px] leading-relaxed text-[#FBF3E2]/88">{line}</p>
      </div>
      <img src={img} alt={alt} width={1000} height={800} className="h-[260px] w-full object-cover lg:h-full lg:min-h-[360px]" />
    </section>
  )
}

function Products({ lang, add, cart, catFilter, setCatFilter, openCart }: Ctx & { catFilter: Cat | 'all'; setCatFilter: (c: Cat | 'all') => void; openCart: () => void }) {
  const [q, setQ] = useState('')
  const shown = useMemo(() => CATS.filter(c => catFilter === 'all' || c.id === catFilter)
    .map(c => ({ c, items: PRODUCTS.filter(p => p.cat === c.id && p.name.toLowerCase().includes(q.toLowerCase())) }))
    .filter(g => g.items.length), [catFilter, q])
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  return (
    <>
      <PageHead title={t('products', lang)} line="All 37 items with prices, exactly as the kitchen lists them. Add what you want and send the order on WhatsApp." img="/media/food/laddu-pile.webp" alt="A large tray of laddu" />
      <div className="sticky top-[78px] z-30 border-b-2 border-[#571C14]/12 bg-[#FBF3E2]/97 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2 px-4 py-3">
          {(['all', ...CATS.map(c => c.id)] as (Cat | 'all')[]).map(id => (
            <button key={id} onClick={() => setCatFilter(id)} className={`h-11 rounded-[3px] px-4 text-[13.5px] font-extrabold uppercase tracking-[0.08em] ${catFilter === id ? 'bg-[#571C14] text-[#FBF3E2]' : 'border-2 border-[#571C14]/25 text-[#571C14]'}`}>
              {id === 'all' ? 'All 37' : CATS.find(c => c.id === id)![lang === 'en' ? 'en' : lang]}
            </button>
          ))}
          <label className="ml-auto flex h-11 items-center gap-2 rounded-[3px] border-2 border-[#571C14]/25 bg-[#FFF9EE] px-3">
            <Search size={17} className="text-[#571C14]/60" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search laddu, pickle…" className="w-[150px] bg-transparent text-[15px] font-semibold outline-none placeholder:text-[#571C14]/45 sm:w-[190px]" aria-label="Search products" />
          </label>
          {count > 0 && <button onClick={openCart} className="flex h-11 items-center gap-2 rounded-[3px] bg-[#2F5D3A] px-4 text-[13.5px] font-extrabold uppercase tracking-[0.08em] text-white"><ShoppingBasket size={17} /> Order ({count})</button>}
        </div>
      </div>
      <div className="mx-auto max-w-[1240px] px-4 py-12 lg:py-16">
        {shown.length === 0 && <p className="py-10 text-center text-[18px] font-semibold text-[#571C14]/70">No item matches “{q}”. Call {PHONE} and ask — the kitchen may still make it.</p>}
        {shown.map(({ c, items }, gi) => (
          <section key={c.id} className={`grid gap-8 py-10 first:pt-0 lg:grid-cols-[380px_1fr] lg:gap-14 ${gi > 0 ? 'border-t-2 border-[#571C14]/12' : ''}`}>
            <div className="rv">
              <div className="img-zoom overflow-hidden rounded-[3px]"><img src={CAT_IMG[c.id]} alt={`${c.en} at Balaji Homefoods`} width={900} height={1100} loading="lazy" className="h-[280px] w-full object-cover lg:h-[420px]" /></div>
              <h2 className="font-display mt-5 text-[36px] leading-none text-[#571C14]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</h2>
              <p className="mt-2.5 text-[16px] leading-relaxed text-[#571C14]/75">{CAT_LINE[c.id]}</p>
              <p className="mt-2 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#B44A22]">{items.length} items · from {inr(Math.min(...items.map(p => p.price)))}</p>
            </div>
            <div className="rv grid content-start gap-x-12 md:grid-cols-2">
              {items.map(p => <LedgerRow key={p.name} p={p} add={add} cart={cart} />)}
            </div>
          </section>
        ))}
        <p className="mt-6 border-t-2 border-[#571C14]/12 pt-6 text-[15.5px] font-semibold text-[#571C14]/75">{t('shippingNote', lang)} Pack size for items not marked /kg is confirmed on WhatsApp.</p>
      </div>
      <FinalCta />
    </>
  )
}

function About({ lang, go }: Ctx) {
  return (
    <>
      <PageHead title={t('about', lang)} line="Balaji Homefoods and Caterers — Andhra taste in sweets, hot items, pickles and podies, with catering for functions." img="/media/food/sweet-platter.webp" alt="A platter of Indian sweets" />
      <section className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="rv">
            <img src="/media/logo.webp" alt="Balaji Home Foods and Caterers logo" width={420} height={420} className="mx-auto w-[min(340px,80vw)] rounded-full object-cover ring-4 ring-[#C99A2B]/60" />
            <div className="mt-10 grid grid-cols-3 border-y-2 border-[#571C14] py-5 text-center">
              {[['37', 'items listed'], ['4', 'shelves'], ['24/7', 'open']].map(([n, l]) => (
                <div key={l}><p className="font-display text-[34px] text-[#571C14]">{n}</p><p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#B44A22]">{l}</p></div>
              ))}
            </div>
          </div>
          <div className="rv">
            <h2 className="font-display text-[38px] leading-tight text-[#571C14] sm:text-[48px]">The foods a home<br />keeps ready.</h2>
            <div className="mt-6 space-y-5 text-[17.5px] leading-relaxed text-[#571C14]/82">
              <p>Every Andhra home has a shelf that is never empty — laddu and arisilu when guests come, chakkalu and pakodi with evening tea, a pickle jar that can carry plain rice, and karam podi for the days nothing else is ready.</p>
              <p>Balaji Homefoods makes that shelf for you: 16 sweets, 8 hot items, 9 pickles and 4 podies, priced openly on this site. The same kitchen caters functions through Balaji Caterers.</p>
              <p>Order in English, Telugu or Kannada, by phone or WhatsApp, at any hour.</p>
            </div>
            <ul className="mt-8 space-y-3 text-[16.5px] font-semibold text-[#571C14]">
              {[`FSSAI Lic. No. ${FSSAI}`, `Call / WhatsApp ${PHONE} — open 24/7`, 'Shipping charges informed after the order'].map(s => <li key={s} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-[#2F5D3A]" /> {s}</li>)}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => go('products')} className="flex h-[52px] items-center gap-2.5 rounded-[3px] bg-[#571C14] px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#FBF3E2]">See the price list <ArrowRight size={18} /></button>
              <button onClick={() => go('caterers')} className="flex h-[52px] items-center gap-2.5 rounded-[3px] border-2 border-[#571C14] px-6 text-[14px] font-extrabold uppercase tracking-[0.12em] text-[#571C14]">Catering enquiry</button>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[['/media/food/chakkalu.webp', 'Chakkalu on a wooden board'], ['/media/food/pickle-jar.webp', 'A jar of mango pickle'], ['/media/food/spices.webp', 'Spices in small bowls']].map(([src, alt]) => (
            <div key={src} className="rv img-zoom overflow-hidden rounded-[3px]"><img src={src} alt={alt} width={1000} height={700} loading="lazy" className="h-[260px] w-full object-cover" /></div>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  )
}

function Caterers({ lang }: Ctx) {
  const [f, setF] = useState({ name: '', date: '', guests: '', venue: '', type: 'Veg', notes: '' })
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const msg = `Hello Balaji Caterers, I have a catering enquiry.\nName: ${f.name}\nEvent date: ${f.date}\nGuests: ${f.guests}\nVenue: ${f.venue}\nFood: ${f.type}\nNotes: ${f.notes}`
  const input = 'h-[52px] w-full rounded-[3px] border-2 border-[#571C14]/25 bg-[#FFF9EE] px-4 text-[16px] font-semibold outline-none focus:border-[#B44A22]'
  const label = 'mb-2 block text-[12.5px] font-extrabold uppercase tracking-[0.16em] text-[#571C14]'
  return (
    <>
      <PageHead title={t('caterers', lang)} line="Functions, gatherings and family events. Share the date and guest count — menu and pricing are discussed with you directly." img="/media/food/catering-leaf.webp" alt="Meal served on a banana leaf" />
      <section className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="rv">
            <h2 className="font-display text-[38px] leading-tight text-[#571C14] sm:text-[46px]">Tell us about<br />the function.</h2>
            <p className="mt-5 text-[17.5px] leading-relaxed text-[#571C14]/80">No fixed packages are printed here, because no two functions eat the same. Send the details and the kitchen will talk menu, quantities and price with you on WhatsApp or phone.</p>
            <div className="mt-9 space-y-0">
              {[['01', 'Date & guests', 'When, where, and how many people are eating.'], ['02', 'Menu discussion', 'Veg or non-veg, the dishes you want, sweets and hots included.'], ['03', 'Price confirmed', 'Agreed with you before the event. Nothing added later without your word.']].map(([n, h, b]) => (
                <div key={n} className="flex gap-6 border-t-2 border-[#571C14]/12 py-6 last:border-b-2">
                  <p className="font-display text-[32px] leading-none text-[#B44A22]">{n}</p>
                  <div><h3 className="text-[19px] font-extrabold text-[#571C14]">{h}</h3><p className="mt-1 text-[16px] leading-relaxed text-[#571C14]/75">{b}</p></div>
                </div>
              ))}
            </div>
            <a href={`tel:+91${PHONE}`} className="mt-8 inline-flex items-center gap-2.5 text-[17px] font-extrabold text-[#B44A22]"><Phone size={19} /> Prefer to talk? {PHONE}</a>
          </div>
          <form className="rv border-2 border-[#571C14] bg-[#FFF9EE] p-6 sm:p-8" onSubmit={e => { e.preventDefault(); open(waLink(msg), '_blank') }}>
            <h2 className="font-display text-[28px] text-[#571C14]">Catering enquiry</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><label className={label} htmlFor="c-name">Your name</label><input id="c-name" required value={f.name} onChange={set('name')} className={input} placeholder="Name" /></div>
              <div><label className={label} htmlFor="c-date">Event date</label><input id="c-date" type="date" required value={f.date} onChange={set('date')} className={input} /></div>
              <div><label className={label} htmlFor="c-guests">Guests</label><input id="c-guests" inputMode="numeric" required value={f.guests} onChange={set('guests')} className={input} placeholder="e.g. 150" /></div>
              <div><label className={label} htmlFor="c-type">Food</label>
                <select id="c-type" value={f.type} onChange={set('type')} className={input}><option>Veg</option><option>Non-veg</option><option>Veg + Non-veg</option></select></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="c-venue">Venue / area</label><input id="c-venue" required value={f.venue} onChange={set('venue')} className={input} placeholder="Hall, home, area…" /></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="c-notes">Anything else</label><textarea id="c-notes" value={f.notes} onChange={set('notes')} rows={3} className="w-full rounded-[3px] border-2 border-[#571C14]/25 bg-[#FFF9EE] px-4 py-3 text-[16px] font-semibold outline-none focus:border-[#B44A22]" placeholder="Dishes you have in mind, sweets, timing…" /></div>
            </div>
            <button type="submit" className="mt-6 flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[3px] bg-[#2F5D3A] text-[14.5px] font-extrabold uppercase tracking-[0.12em] text-white"><MessageCircle size={19} /> Send enquiry on WhatsApp</button>
            <p className="mt-3 text-center text-sm font-semibold text-[#571C14]/65">Opens WhatsApp with your details filled in.</p>
          </form>
        </div>
      </section>
      <FinalCta />
    </>
  )
}

function Testimonials({ lang }: Ctx) {
  return (
    <>
      <PageHead title={t('testimonials', lang)} line="This page will carry words from Balaji customers — with their names, and only with their permission." img="/media/food/karaposa.webp" alt="A bowl of karaposa" />
      <section className="mx-auto max-w-[820px] px-4 py-16 text-center lg:py-24">
        <img src="/media/logo.webp" alt="" width={110} height={110} className="rv mx-auto h-[110px] w-[110px] rounded-full object-cover ring-4 ring-[#C99A2B]/60" />
        <h2 className="rv font-display mt-8 text-[38px] leading-tight text-[#571C14] sm:text-[48px]">Tasted Balaji?<br />Tell us how it was.</h2>
        <p className="rv mx-auto mt-5 max-w-[560px] text-[17.5px] leading-relaxed text-[#571C14]/80">We would rather leave this page honest than fill it with words nobody said. If you ordered sweets, hots, pickles or catering from Balaji, send your feedback on WhatsApp — with your permission, it will appear here with your name.</p>
        <a href={waLink('Hello Balaji Homefoods, my feedback: ')} target="_blank" rel="noreferrer" className="rv mt-9 inline-flex h-[54px] items-center gap-2.5 rounded-[3px] bg-[#2F5D3A] px-7 text-[14.5px] font-extrabold uppercase tracking-[0.12em] text-white"><MessageCircle size={19} /> Send feedback</a>
      </section>
      <FinalCta />
    </>
  )
}

function Contact({ lang }: Ctx) {
  const rows: [string, string, string][] = [
    ['Call / WhatsApp', `+91 ${PHONE}`, `tel:+91${PHONE}`],
    ['Email', EMAIL, `mailto:${EMAIL}`],
    ['Instagram', `@${INSTA}`, `https://www.instagram.com/${INSTA}/`],
    ['Hours', t('open247', lang), ''],
    ['FSSAI Lic. No.', FSSAI, ''],
  ]
  return (
    <>
      <PageHead title={t('contact', lang)} line="Call or WhatsApp any time — the kitchen is open 24/7. Orders, catering and questions all start here." img="/media/food/hots-basket.webp" alt="Basket of chakkalu" />
      <section className="mx-auto max-w-[1240px] px-4 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="rv">
            {rows.map(([k, v, href]) => (
              <div key={k} className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#571C14]/12 py-5 first:border-t-2">
                <span className="text-[12.5px] font-extrabold uppercase tracking-[0.18em] text-[#B44A22]">{k}</span>
                {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="break-all text-right text-[19px] font-extrabold text-[#571C14] hover:text-[#B44A22]">{v}</a>
                  : <span className="text-right text-[19px] font-extrabold text-[#571C14]">{v}</span>}
              </div>
            ))}
            <p className="mt-6 text-[16px] leading-relaxed text-[#571C14]/75">{t('shippingNote', lang)} Shop address will be added here once the kitchen confirms it.</p>
          </div>
          <div className="rv bg-[#571C14] p-8 text-[#FBF3E2] sm:p-10">
            <h2 className="font-display text-[34px] leading-tight">Order in one message.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#FBF3E2]/88">Write the item names and quantities. We confirm pack size, total and shipping before dispatch.</p>
            <div className="mt-8 grid gap-3">
              <a href={waLink('Hello Balaji Homefoods, I would like to order:\n')} target="_blank" rel="noreferrer" className="flex h-[54px] items-center justify-center gap-2.5 rounded-[3px] bg-[#2F5D3A] text-[14.5px] font-extrabold uppercase tracking-[0.12em] text-white"><MessageCircle size={19} /> WhatsApp {PHONE}</a>
              <a href={`tel:+91${PHONE}`} className="flex h-[54px] items-center justify-center gap-2.5 rounded-[3px] border-2 border-[#FBF3E2]/70 text-[14.5px] font-extrabold uppercase tracking-[0.12em]"><Phone size={18} /> Call {PHONE}</a>
            </div>
            <p className="mt-6 text-[15px] font-semibold text-[#FBF3E2]/75">English · తెలుగు · ಕನ್ನಡ</p>
          </div>
        </div>
      </section>
    </>
  )
}
