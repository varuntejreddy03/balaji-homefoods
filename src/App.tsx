import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock, Instagram, Mail, Menu, MessageCircle, Minus, Phone, Plus, Search, ShieldCheck, ShoppingBasket, Trash2, X } from 'lucide-react'
import { CATS, EMAIL, FSSAI, INSTA, PHONE, PRODUCTS, waLink, type Cat, type Product } from './data'
import { t, type Lang } from './i18n'

type Page = 'home' | 'about' | 'products' | 'caterers' | 'testimonials' | 'contact'
const PAGES: Page[] = ['home', 'about', 'products', 'caterers', 'testimonials', 'contact']
const pathOf = (p: Page) => (p === 'home' ? '/' : `/${p}`)
const pageOf = (): Page => { const s = location.pathname.replace(/\//g, '') as Page; return PAGES.includes(s) ? s : 'home' }
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  })
}

export default function App() {
  const [page, setPage] = useState<Page>(pageOf)
  const [lang, setLang] = useState<Lang>((localStorage.getItem('balaji-lang') as Lang) || 'en')
  const [menu, setMenu] = useState(false)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [catFilter, setCatFilter] = useState<Cat | 'all'>('all')

  useEffect(() => { localStorage.setItem('balaji-lang', lang); document.documentElement.lang = lang === 'te' ? 'te' : lang === 'kn' ? 'kn' : 'en' }, [lang])
  useEffect(() => { const on = () => setPage(pageOf()); addEventListener('popstate', on); return () => removeEventListener('popstate', on) }, [])
  useEffect(() => { document.title = `${t(page, lang)} — Balaji Homefoods and Caterers`; scrollTo({ top: 0 }) }, [page])
  useReveal()

  const go = (p: Page, cat?: Cat) => { if (cat) setCatFilter(cat); history.pushState({}, '', pathOf(p)); setPage(p); setMenu(false) }
  const cartItems = Object.entries(cart).map(([name, qty]) => ({ product: PRODUCTS.find(p => p.name === name)!, qty })).filter(i => i.product && i.qty > 0)
  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0)
  const cartTotal = cartItems.reduce((a, i) => a + i.qty * i.product.price, 0)
  const add = (p: Product, d = 1) => setCart(c => ({ ...c, [p.name]: Math.max(0, (c[p.name] || 0) + d) }))

  const orderMsg = () => `Hello Balaji Homefoods, I would like to order:\n${cartItems.map(i => `• ${i.product.name} × ${i.qty} — ${inr(i.qty * i.product.price)}`).join('\n')}\nTotal (before shipping): ${inr(cartTotal)}\nName:\nDelivery address:`

  return (
    <div className="min-h-screen bg-[#FFF6E8] text-[#2B160E]">
      <div className="bg-[#5B1F16] text-[#FFE9C7] text-[13px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-2 text-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {t('open247', lang)} · Andhra Home Foods</span>
          <span className="inline-flex items-center gap-4">
            <a className="inline-flex items-center gap-1.5 font-semibold hover:text-white" href={`tel:+91${PHONE}`}><Phone size={14} /> {PHONE}</a>
            <span className="hidden sm:inline">FSSAI Lic. No. {FSSAI}</span>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#5B1F16]/10 bg-[#FFF6E8]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <button onClick={() => go('home')} className="flex min-w-0 items-center gap-3 text-left" aria-label="Balaji Homefoods home">
            <img src="/media/logo.webp" alt="Balaji Home Foods and Caterers logo" width={52} height={52} className="h-[52px] w-[52px] shrink-0 rounded-full object-cover ring-2 ring-[#D99A2B]/60" />
            <span className="min-w-0">
              <span className="font-display block whitespace-nowrap text-[17px] font-bold leading-tight text-[#5B1F16] sm:text-[19px]">Balaji<span className="hidden min-[480px]:inline"> Homefoods</span></span>
              <span className="hidden whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B44A1F] min-[480px]:block">and Caterers · Andhra Taste</span>
            </span>
          </button>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {PAGES.map(p => (
              <button key={p} onClick={() => go(p)} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition ${page === p ? 'bg-[#5B1F16] text-[#FFE9C7]' : 'text-[#5B1F16] hover:bg-[#5B1F16]/8'}`}>{t(p, lang)}</button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex rounded-full border border-[#5B1F16]/20 p-0.5 text-[13px] font-bold" role="group" aria-label="Language">
              {(['en', 'te', 'kn'] as Lang[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1.5 ${lang === l ? 'bg-[#B44A1F] text-white' : 'text-[#5B1F16]'}`}>{l === 'en' ? 'EN' : l === 'te' ? 'తె' : 'ಕ'}</button>
              ))}
            </div>
            <button onClick={() => setCartOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-full bg-[#5B1F16] text-[#FFE9C7]" aria-label={t('yourOrder', lang)}>
              <ShoppingBasket size={20} />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#D99A2B] px-1 text-[11px] font-bold text-[#2B160E]">{cartCount}</span>}
            </button>
            <button onClick={() => setMenu(!menu)} className="grid h-11 w-11 place-items-center rounded-full border border-[#5B1F16]/20 text-[#5B1F16] lg:hidden" aria-label="Menu" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <nav className="border-t border-[#5B1F16]/10 px-4 py-3 lg:hidden" aria-label="Mobile">
            {PAGES.map(p => <button key={p} onClick={() => go(p)} className={`block w-full rounded-xl px-4 py-3 text-left text-[16px] font-semibold ${page === p ? 'bg-[#5B1F16] text-[#FFE9C7]' : 'text-[#5B1F16]'}`}>{t(p, lang)}</button>)}
          </nav>
        )}
      </header>

      <main>
        {page === 'home' && <Home lang={lang} go={go} add={add} cart={cart} />}
        {page === 'about' && <About lang={lang} go={go} />}
        {page === 'products' && <Products lang={lang} add={add} cart={cart} catFilter={catFilter} setCatFilter={setCatFilter} openCart={() => setCartOpen(true)} />}
        {page === 'caterers' && <Caterers lang={lang} />}
        {page === 'testimonials' && <Testimonials lang={lang} />}
        {page === 'contact' && <Contact lang={lang} />}
      </main>

      <footer className="bg-[#3D130C] text-[#F5DFC0]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/media/logo.webp" alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
              <p className="font-display text-xl font-bold text-white">Balaji Homefoods<br /><span className="text-sm font-semibold text-[#D99A2B]">and Caterers</span></p>
            </div>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#F5DFC0]/85">Andhra taste in every home food — sweets, hot items, pickles and podies, made hygienic and tasty. Catering for functions and gatherings.</p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm"><ShieldCheck size={16} className="text-[#D99A2B]" /> FSSAI Lic. No. {FSSAI}</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-display text-lg font-bold text-white">Explore</p>
            <ul className="mt-3 space-y-2">{PAGES.map(p => <li key={p}><button onClick={() => go(p)} className="hover:text-white">{t(p, lang)}</button></li>)}</ul>
          </nav>
          <div>
            <p className="font-display text-lg font-bold text-white">Reach us</p>
            <ul className="mt-3 space-y-2.5 text-[15px]">
              <li><a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} /> +91 {PHONE}</a></li>
              <li><a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><MessageCircle size={16} /> WhatsApp order</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0" /> {EMAIL}</a></li>
              <li><a href={`https://www.instagram.com/${INSTA}/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Instagram size={16} /> @{INSTA}</a></li>
              <li className="inline-flex items-center gap-2"><Clock size={16} /> {t('open247', lang)}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-[13px] text-[#F5DFC0]/75">
            <span>© {new Date().getFullYear()} Balaji Homefoods and Caterers. {t('shippingNote', lang)}</span>
            <span>Website by <strong className="text-[#D99A2B]">StaffArc</strong></span>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#5B1F16]/15 bg-[#FFF6E8]/97 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <a href={`tel:+91${PHONE}`} className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#5B1F16] font-bold text-[#5B1F16]"><Phone size={18} /> {t('callNow', lang)}</a>
        <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#3F6B35] font-bold text-white"><MessageCircle size={18} /> WhatsApp</a>
      </div>
      <div className="h-[72px] sm:hidden" />

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 sm:items-center" role="dialog" aria-modal="true" aria-label={t('yourOrder', lang)} onClick={() => setCartOpen(false)}>
          <div className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[#FFFBF2] p-5 sm:rounded-3xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#5B1F16]">{t('yourOrder', lang)}</h2>
              <button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-[#5B1F16]/20" aria-label="Close"><X size={19} /></button>
            </div>
            {cartItems.length === 0 ? (
              <p className="py-8 text-center text-[#6B4A38]">Your order list is empty. Add sweets, hots, pickles or podies from Products.</p>
            ) : (
              <>
                <ul className="mt-4 divide-y divide-[#5B1F16]/10">
                  {cartItems.map(({ product, qty }) => (
                    <li key={product.name} className="flex items-center gap-3 py-3">
                      <div className="min-w-0 flex-1"><p className="font-semibold">{product.name}</p><p className="text-sm text-[#6B4A38]">{inr(product.price)}{product.perKg ? ' / kg' : ''}</p></div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => add(product, -1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#5B1F16]/25" aria-label="Less"><Minus size={15} /></button>
                        <span className="w-7 text-center font-bold">{qty}</span>
                        <button onClick={() => add(product, 1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#5B1F16]/25" aria-label="More"><Plus size={15} /></button>
                      </div>
                      <span className="w-16 text-right font-bold">{inr(qty * product.price)}</span>
                      <button onClick={() => setCart(c => ({ ...c, [product.name]: 0 }))} className="text-[#B44A1F]" aria-label={`Remove ${product.name}`}><Trash2 size={17} /></button>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex justify-between border-t border-[#5B1F16]/15 pt-4 text-lg font-bold"><span>Total</span><span>{inr(cartTotal)}</span></div>
                <p className="mt-1 text-sm text-[#6B4A38]">{t('shippingNote', lang)}</p>
                <a href={waLink(orderMsg())} target="_blank" rel="noreferrer" className="mt-5 flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#3F6B35] text-[16px] font-bold text-white"><MessageCircle size={20} /> {t('sendOrder', lang)}</a>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function ProductCard({ p, lang, add, qty }: { p: Product; lang: Lang; add: (p: Product) => void; qty: number }) {
  const cat = CATS.find(c => c.id === p.cat)!
  return (
    <article className="rv group flex flex-col rounded-[20px] border border-[#5B1F16]/12 bg-[#FFFBF2] p-5 transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(91,31,22,0.13)]">
      <span className="w-fit rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white" style={{ background: cat.color }}>{lang === 'te' ? cat.te : lang === 'kn' ? cat.kn : cat.en}</span>
      <h3 className="font-display mt-3 text-[20px] font-bold leading-snug text-[#3D130C]">{p.name}</h3>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <p className="font-display text-[24px] font-bold text-[#B44A1F]">{inr(p.price)}<span className="text-sm font-semibold text-[#6B4A38]">{p.perKg ? ' / kg' : ''}</span></p>
        <button onClick={() => add(p)} className={`flex h-11 items-center gap-1.5 rounded-full px-4 font-bold transition ${qty ? 'bg-[#3F6B35] text-white' : 'bg-[#5B1F16] text-[#FFE9C7] hover:bg-[#B44A1F]'}`}>
          {qty ? <><Check size={17} /> {qty}</> : <><Plus size={17} /> {t('add', lang)}</>}
        </button>
      </div>
    </article>
  )
}

function Home({ lang, go, add, cart }: { lang: Lang; go: (p: Page, c?: Cat) => void; add: (p: Product) => void; cart: Record<string, number> }) {
  const featured = ['Bondhi Laddu', 'Sp. Arisilu (Pure Ghee)', 'Chicken Pickle', 'Kaju Chikki', 'Chethi Chakkalu', 'Karivepaku Karam'].map(n => PRODUCTS.find(p => p.name === n)!)
  return (
    <>
      <section className="pattern-bg overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-16">
          <div>
            <p className="rv inline-flex items-center gap-2 rounded-full border border-[#B44A1F]/35 bg-white/60 px-3.5 py-1.5 text-[13px] font-bold text-[#9A3412]"><ShieldCheck size={15} /> FSSAI Lic. No. {FSSAI} · {t('open247', lang)}</p>
            <h1 className="font-display rv mt-5 text-[44px] font-black leading-[1.04] text-[#3D130C] sm:text-[62px] lg:text-[72px]">{t('heroTitle', lang)}</h1>
            <p className="rv mt-5 max-w-xl text-[18px] leading-relaxed text-[#5C3A2A]">{t('heroSub', lang)}</p>
            <div className="rv mt-8 flex flex-wrap gap-3">
              <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="flex h-[54px] items-center gap-2 rounded-full bg-[#3F6B35] px-7 text-[16px] font-bold text-white shadow-[0_10px_24px_rgba(63,107,53,0.35)]"><MessageCircle size={20} /> {t('orderWa', lang)}</a>
              <button onClick={() => go('products')} className="flex h-[54px] items-center gap-2 rounded-full bg-[#5B1F16] px-7 text-[16px] font-bold text-[#FFE9C7]">{t('viewProducts', lang)} <span className="grid h-7 w-7 place-items-center rounded-full bg-[#D99A2B] text-[#2B160E]"><ArrowRight size={16} /></span></button>
            </div>
            <dl className="rv mt-10 grid max-w-lg grid-cols-3 divide-x divide-[#5B1F16]/15">
              {[['37', 'items listed'], ['4', 'categories'], ['24/7', 'order time']].map(([n, l]) => (
                <div key={l} className="px-4 first:pl-0"><dt className="sr-only">{l}</dt><dd className="font-display text-3xl font-black text-[#B44A1F]">{n}</dd><dd className="text-[13px] font-semibold text-[#6B4A38]">{l}</dd></div>
              ))}
            </dl>
          </div>
          <div className="rv relative mx-auto w-full max-w-[520px]">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[6px] border-[#5B1F16] shadow-[0_28px_60px_rgba(61,19,12,0.28)]">
              <img src="/media/logo.webp" alt="Balaji Home Foods and Caterers — Andhra Home Foods" width={900} height={844} className="aspect-[15/14] w-full object-cover" fetchPriority="high" />
            </div>
            <div className="spin-slow absolute -left-3 top-8 grid h-24 w-24 place-items-center rounded-full bg-[#D99A2B] text-center text-[11px] font-black uppercase leading-tight text-[#3D130C] shadow-lg sm:-left-8">Andhra<br />Home<br />Foods</div>
            <div className="absolute -bottom-5 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl bg-[#3D130C] px-5 py-4 text-center text-[#FFE9C7] shadow-xl">
              <p className="font-display text-lg font-bold">Sweets · Hots · Pickles · Podies</p>
              <p className="text-sm text-[#F5DFC0]/85">Everything Andhra taste and spices</p>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-[#B44A1F] py-3 text-[#FFF1D6]" aria-hidden="true">
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-lg font-bold">
          {[0, 1].map(i => <span key={i} className="flex gap-8">{['Bondhi Laddu', 'Arisilu', 'Gongura Pickle', 'Chethi Chakkalu', 'Nalla Karam', 'Kaju Chikki', 'Chicken Pickle', 'Madatha Kaja'].map(x => <span key={x}>{x} ✦</span>)}</span>)}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div className="rv flex flex-wrap items-end justify-between gap-4">
          <div><h2 className="font-display text-4xl font-black text-[#3D130C] sm:text-5xl">Four shelves, one kitchen</h2><p className="mt-2 text-[17px] text-[#6B4A38]">Pick a category, add items, send the order on WhatsApp.</p></div>
          <button onClick={() => go('products')} className="inline-flex items-center gap-1.5 font-bold text-[#B44A1F]">All 37 items <ArrowUpRight size={18} /></button>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATS.map((c, i) => {
            const items = PRODUCTS.filter(p => p.cat === c.id)
            return (
              <button key={c.id} onClick={() => go('products', c.id)} className="rv group rounded-[24px] p-6 text-left text-white transition hover:-translate-y-1" style={{ background: c.color }}>
                <span className="font-display text-5xl font-black opacity-35">0{i + 1}</span>
                <h3 className="font-display mt-6 text-[28px] font-bold">{lang === 'te' ? c.te : lang === 'kn' ? c.kn : c.en}</h3>
                <p className="mt-2 min-h-[66px] text-[15px] leading-relaxed text-white/88">{c.blurb}</p>
                <p className="mt-4 flex items-center justify-between font-bold"><span>{items.length} items · from {inr(Math.min(...items.map(x => x.price)))}</span><span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 transition group-hover:bg-white group-hover:text-[#3D130C]"><ArrowRight size={17} /></span></p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="bg-[#F7E8CF]/70">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
          <h2 className="font-display rv text-4xl font-black text-[#3D130C] sm:text-5xl">From the Balaji list</h2>
          <p className="rv mt-2 text-[17px] text-[#6B4A38]">Prices exactly as shared by Balaji. {t('shippingNote', lang)}</p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(p => <ProductCard key={p.name} p={p} lang={lang} add={add} qty={cart[p.name] || 0} />)}
          </div>
          <div className="rv mt-9 text-center"><button onClick={() => go('products')} className="h-[52px] rounded-full bg-[#5B1F16] px-8 font-bold text-[#FFE9C7]">See full price list</button></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-20">
        <div className="rv overflow-hidden rounded-[28px] border border-[#5B1F16]/12 shadow-[0_20px_44px_rgba(61,19,12,0.16)]">
          <video src="/media/order.mp4" poster="/media/pot-poster.webp" autoPlay muted loop playsInline className="aspect-video w-full object-cover" aria-label="Ordering by phone animation from Balaji Homefoods" />
        </div>
        <div>
          <h2 className="font-display rv text-4xl font-black text-[#3D130C] sm:text-5xl">Ordering is one message</h2>
          <ol className="mt-8 space-y-5">
            {[['Choose your items', 'Add sweets, hots, pickles and podies from the price list.'], ['Send on WhatsApp', 'Your list opens as a ready message to 8310339167. Add your name and address.'], ['Confirm and receive', 'Balaji confirms the order and informs shipping charges after the order.']].map(([h, b], i) => (
              <li key={h} className="rv flex gap-4"><span className="font-display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#D99A2B] text-lg font-black text-[#3D130C]">{i + 1}</span><span><strong className="font-display text-xl text-[#3D130C]">{h}</strong><span className="block text-[#6B4A38]">{b}</span></span></li>
            ))}
          </ol>
          <a href={`tel:+91${PHONE}`} className="rv mt-8 inline-flex h-[52px] items-center gap-2 rounded-full border-2 border-[#5B1F16] px-7 font-bold text-[#5B1F16]"><Phone size={19} /> Call {PHONE}</a>
        </div>
      </section>

      <section className="bg-[#5B1F16] text-[#FFE9C7]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rv">
            <h2 className="font-display text-4xl font-black text-white sm:text-5xl">Catering for your function</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#F5DFC0]/90">Balaji Homefoods and Caterers — home food taste for gatherings, functions and celebrations. Tell us the date, place and guest count, and we will talk through the menu.</p>
            <button onClick={() => go('caterers')} className="mt-7 flex h-[52px] items-center gap-2 rounded-full bg-[#D99A2B] px-7 font-bold text-[#3D130C]">Plan catering <ArrowRight size={18} /></button>
          </div>
          <video src="/media/pot.mp4" poster="/media/pot-poster.webp" autoPlay muted loop playsInline className="rv aspect-video w-full rounded-[24px] object-cover" aria-label="Clay pot cooking animation from Balaji Homefoods" />
        </div>
      </section>
      <Faq lang={lang} />
    </>
  )
}

function Faq({ lang }: { lang: Lang }) {
  const faqs: [string, string][] = [
    ['How do I order?', `Add items on the Products page and send the list on WhatsApp, or call ${PHONE}. We are open 24/7.`],
    ['What are the shipping charges?', 'Shipping charges will be informed after the order, based on your delivery place.'],
    ['Are prices per kg?', 'Items marked /kg are priced per kilogram. For other items, confirm the pack size on WhatsApp before ordering — prices on this site are exactly as shared by Balaji.'],
    ['Do you take catering orders?', 'Yes — Balaji Homefoods and Caterers. Share your event date, venue and guest count on the Caterers page or WhatsApp.'],
    ['Where can I see new items?', `Follow @${INSTA} on Instagram for updates from the kitchen.`],
  ]
  const [open, setOpen] = useState(0)
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 lg:py-20">
      <h2 className="font-display rv text-center text-4xl font-black text-[#3D130C]">Before you order</h2>
      <div className="mt-9 space-y-3">
        {faqs.map(([q, a], i) => (
          <div key={q} className="rv overflow-hidden rounded-2xl border border-[#5B1F16]/12 bg-[#FFFBF2]">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-bold text-[#3D130C]" aria-expanded={open === i}>{q}<ChevronDown size={19} className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} /></button>
            {open === i && <p className="px-5 pb-5 leading-relaxed text-[#6B4A38]">{a}</p>}
          </div>
        ))}
      </div>
      <p className="sr-only">{t('shippingNote', lang)}</p>
    </section>
  )
}

function PageHero({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="pattern-bg">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 lg:pt-16">
        <h1 className="font-display rv max-w-3xl text-[42px] font-black leading-[1.05] text-[#3D130C] sm:text-[58px]">{title}</h1>
        <p className="rv mt-4 max-w-2xl text-[18px] leading-relaxed text-[#5C3A2A]">{sub}</p>
      </div>
    </section>
  )
}

function About({ lang, go }: { lang: Lang; go: (p: Page) => void }) {
  return (
    <>
      <PageHero title="Welcome to Balaji Homefoods and Caterers" sub="We serve Andhra taste in all home foods — with quality, hygiene and the best taste. Sweets, hots, pickles and podies: four categories, everything Andhra taste and spices." />
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 lg:grid-cols-2">
        <img src="/media/logo.webp" alt="Balaji Home Foods and Caterers logo with Andhra home foods" width={900} height={844} className="rv w-full rounded-[28px] border border-[#5B1F16]/12 object-cover shadow-[0_20px_44px_rgba(61,19,12,0.16)]" />
        <div>
          <h2 className="font-display rv text-4xl font-black text-[#3D130C]">Hygienic and tasty, like home</h2>
          <p className="rv mt-4 text-[17px] leading-relaxed text-[#5C3A2A]">“Thank you for choosing Balaji Homefoods and Caterers. Glad to see you searching for home foods — we are here to convey our hygienic and tasty home foods ahead. Let me know what you would like to have.”</p>
          <ul className="mt-7 space-y-4">
            {[['Andhra taste and spices', 'Bondhi laddu to gongura pickle — recipes from the Andhra home kitchen.'], ['Four categories, 37 items', 'Sweets, hot items, pickles and podies with clear prices.'], ['Home foods and catering', 'Daily orders on WhatsApp, and catering for functions. Open 24/7.'], [`FSSAI Lic. No. ${FSSAI}`, 'Licence number shown on our logo and across this site.']].map(([h, b]) => (
              <li key={h} className="rv flex gap-3"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#3F6B35] text-white"><Check size={16} /></span><span><strong className="font-display text-lg text-[#3D130C]">{h}</strong><span className="block text-[#6B4A38]">{b}</span></span></li>
            ))}
          </ul>
          <div className="rv mt-8 flex flex-wrap gap-3">
            <button onClick={() => go('products')} className="h-[52px] rounded-full bg-[#5B1F16] px-7 font-bold text-[#FFE9C7]">{t('viewProducts', lang)}</button>
            <a href={waLink('Hello Balaji Homefoods, I would like to know more.')} target="_blank" rel="noreferrer" className="flex h-[52px] items-center gap-2 rounded-full bg-[#3F6B35] px-7 font-bold text-white"><MessageCircle size={19} /> WhatsApp</a>
          </div>
        </div>
      </section>
      <section className="bg-[#F7E8CF]/70"><div className="mx-auto max-w-7xl px-4 py-14">
        <video src="/media/pot.mp4" poster="/media/pot-poster.webp" autoPlay muted loop playsInline className="rv mx-auto aspect-video w-full max-w-3xl rounded-[28px] object-cover" aria-label="Clay pot cooking animation" />
        <p className="rv mt-4 text-center text-[#6B4A38]">From our kitchen to your home.</p>
      </div></section>
    </>
  )
}

function Products({ lang, add, cart, catFilter, setCatFilter, openCart }: { lang: Lang; add: (p: Product) => void; cart: Record<string, number>; catFilter: Cat | 'all'; setCatFilter: (c: Cat | 'all') => void; openCart: () => void }) {
  const [q, setQ] = useState('')
  const list = useMemo(() => PRODUCTS.filter(p => (catFilter === 'all' || p.cat === catFilter) && p.name.toLowerCase().includes(q.toLowerCase())), [catFilter, q])
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  return (
    <>
      <PageHero title="Products & price list" sub={`37 items across sweets, hot items, pickles and podies. Prices exactly as shared by Balaji. ${t('shippingNote', lang)}`} />
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="rv flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
            <button onClick={() => setCatFilter('all')} className={`h-11 rounded-full px-5 font-bold ${catFilter === 'all' ? 'bg-[#5B1F16] text-[#FFE9C7]' : 'border border-[#5B1F16]/25 text-[#5B1F16]'}`}>All ({PRODUCTS.length})</button>
            {CATS.map(c => <button key={c.id} onClick={() => setCatFilter(c.id)} className="h-11 rounded-full px-5 font-bold text-white" style={{ background: catFilter === c.id ? c.color : 'transparent', color: catFilter === c.id ? '#fff' : c.color, border: `2px solid ${c.color}` }}>{lang === 'te' ? c.te : lang === 'kn' ? c.kn : c.en} ({PRODUCTS.filter(p => p.cat === c.id).length})</button>)}
          </div>
          <label className="flex h-12 items-center gap-2 rounded-full border border-[#5B1F16]/25 bg-[#FFFBF2] px-4 lg:w-72">
            <Search size={18} className="shrink-0 text-[#6B4A38]" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search laddu, pickle, karam…" className="w-full bg-transparent outline-none placeholder:text-[#6B4A38]/70" aria-label="Search products" />
          </label>
        </div>
        {list.length === 0 ? <p className="py-16 text-center text-lg text-[#6B4A38]">No item matches “{q}”. Try another name, or ask on WhatsApp.</p> : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map(p => <ProductCard key={p.name} p={p} lang={lang} add={add} qty={cart[p.name] || 0} />)}
          </div>
        )}
        <p className="rv mt-8 rounded-2xl bg-[#F7E8CF] px-5 py-4 text-[15px] text-[#5C3A2A]">Items marked <strong>/kg</strong> are priced per kilogram. For other items, confirm pack size on WhatsApp. {t('shippingNote', lang)}</p>
        {count > 0 && <button onClick={openCart} className="fixed bottom-24 right-4 z-40 flex h-[54px] items-center gap-2 rounded-full bg-[#3F6B35] px-6 font-bold text-white shadow-xl sm:bottom-6"><ShoppingBasket size={20} /> {t('yourOrder', lang)} ({count})</button>}
      </section>
    </>
  )
}

function Caterers({ lang }: { lang: Lang }) {
  const [f, setF] = useState({ name: '', phone: '', event: 'Wedding / Reception', date: '', guests: '', venue: '', pref: 'Veg', notes: '' })
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const msg = `Hello Balaji Homefoods and Caterers, I need catering.\nName: ${f.name}\nPhone: ${f.phone}\nEvent: ${f.event}\nDate: ${f.date}\nGuests: ${f.guests}\nVenue / area: ${f.venue}\nFood preference: ${f.pref}\nNotes: ${f.notes}`
  const input = 'h-12 w-full rounded-xl border border-[#5B1F16]/25 bg-[#FFFBF2] px-4 outline-none focus:border-[#B44A1F]'
  return (
    <>
      <PageHero title="Catering with home-food taste" sub="Functions, gatherings and celebrations — tell us about your event and Balaji will talk through the menu, quantity and price with you directly. No fixed packages are listed here, because every function is different." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <video src="/media/pot.mp4" poster="/media/pot-poster.webp" autoPlay muted loop playsInline className="rv aspect-video w-full rounded-[28px] object-cover" aria-label="Clay pot cooking animation" />
          <ul className="mt-7 space-y-4">
            {[['Tell us the occasion', 'Wedding, house function, birthday, office or community gathering.'], ['Date, venue, guest count', 'These three decide the menu and quantity — share them first.'], ['Veg, non-veg or both', 'Chicken pickle is on our list; tell us what your guests eat.'], ['Menu and price on call', `Call ${PHONE} or WhatsApp — open 24/7.`]].map(([h, b], i) => (
              <li key={h} className="rv flex gap-4"><span className="font-display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#D99A2B] text-lg font-black text-[#3D130C]">{i + 1}</span><span><strong className="font-display text-xl text-[#3D130C]">{h}</strong><span className="block text-[#6B4A38]">{b}</span></span></li>
            ))}
          </ul>
        </div>
        <form className="rv h-fit rounded-[28px] border border-[#5B1F16]/12 bg-[#FFFBF2] p-6 shadow-[0_20px_44px_rgba(61,19,12,0.10)]" onSubmit={e => { e.preventDefault(); open(waLink(msg), '_blank') }}>
          <h2 className="font-display text-3xl font-black text-[#3D130C]">Catering enquiry</h2>
          <p className="mt-1 text-[#6B4A38]">Fills a WhatsApp message to Balaji — nothing is stored on this site.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">Your name<input required value={f.name} onChange={set('name')} className={`${input} mt-1.5`} placeholder="Full name" /></label>
            <label className="text-sm font-bold">Phone / WhatsApp<input required value={f.phone} onChange={set('phone')} className={`${input} mt-1.5`} placeholder="10-digit number" inputMode="tel" /></label>
            <label className="text-sm font-bold">Event type<select value={f.event} onChange={set('event')} className={`${input} mt-1.5`}>{['Wedding / Reception', 'House function', 'Birthday', 'Office / Corporate', 'Temple / Community', 'Other'].map(x => <option key={x}>{x}</option>)}</select></label>
            <label className="text-sm font-bold">Event date<input type="date" value={f.date} onChange={set('date')} className={`${input} mt-1.5`} /></label>
            <label className="text-sm font-bold">Expected guests<input value={f.guests} onChange={set('guests')} className={`${input} mt-1.5`} placeholder="e.g. 200" inputMode="numeric" /></label>
            <label className="text-sm font-bold">Venue / area<input value={f.venue} onChange={set('venue')} className={`${input} mt-1.5`} placeholder="Hall name, area, city" /></label>
            <label className="text-sm font-bold sm:col-span-2">Food preference<select value={f.pref} onChange={set('pref')} className={`${input} mt-1.5`}>{['Veg', 'Non-veg', 'Both veg and non-veg'].map(x => <option key={x}>{x}</option>)}</select></label>
            <label className="text-sm font-bold sm:col-span-2">Anything else<textarea value={f.notes} onChange={set('notes')} rows={3} className="mt-1.5 w-full rounded-xl border border-[#5B1F16]/25 bg-[#FFFBF2] px-4 py-3 outline-none focus:border-[#B44A1F]" placeholder="Dishes you want, timing, budget…" /></label>
          </div>
          <button type="submit" className="mt-6 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#3F6B35] text-[16px] font-bold text-white"><MessageCircle size={20} /> Send enquiry on WhatsApp</button>
          <p className="sr-only">{t('open247', lang)}</p>
        </form>
      </section>
    </>
  )
}

function Testimonials({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero title="Words from our customers" sub="This page will carry real words from Balaji customers — with their name and permission. We do not write reviews ourselves." />
      <section className="mx-auto max-w-4xl px-4 pb-20">
        <div className="rv rounded-[28px] border-2 border-dashed border-[#B44A1F]/40 bg-[#FFFBF2] px-6 py-14 text-center">
          <img src="/media/logo.webp" alt="" width={96} height={96} className="mx-auto h-24 w-24 rounded-full object-cover" />
          <h2 className="font-display mt-6 text-3xl font-black text-[#3D130C]">Tasted Balaji home food?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-[#6B4A38]">Tell us what you ordered and how it tasted. With your permission, your words will appear here for the next family searching for Andhra home food.</p>
          <a href={waLink('Hello Balaji Homefoods, my feedback: ')} target="_blank" rel="noreferrer" className="mt-7 inline-flex h-[52px] items-center gap-2 rounded-full bg-[#3F6B35] px-7 font-bold text-white"><MessageCircle size={19} /> Share feedback on WhatsApp</a>
          <p className="mt-4 text-sm text-[#6B4A38]">Also follow <a className="font-bold text-[#B44A1F]" href={`https://www.instagram.com/${INSTA}/`} target="_blank" rel="noreferrer">@{INSTA}</a> on Instagram.</p>
          <p className="sr-only">{t('testimonials', lang)}</p>
        </div>
      </section>
    </>
  )
}

function Contact({ lang }: { lang: Lang }) {
  const [f, setF] = useState({ name: '', phone: '', message: '' })
  const msg = `Hello Balaji Homefoods,\nName: ${f.name}\nPhone: ${f.phone}\nMessage: ${f.message}`
  const input = 'h-12 w-full rounded-xl border border-[#5B1F16]/25 bg-[#FFFBF2] px-4 outline-none focus:border-[#B44A1F]'
  const cards = [
    { icon: Phone, h: 'Call us', b: `+91 ${PHONE}`, href: `tel:+91${PHONE}` },
    { icon: MessageCircle, h: 'WhatsApp', b: 'Order and enquiries', href: waLink('Hello Balaji Homefoods, I would like to order.') },
    { icon: Mail, h: 'Email', b: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Instagram, h: 'Instagram', b: `@${INSTA}`, href: `https://www.instagram.com/${INSTA}/` },
    { icon: Clock, h: 'Business hours', b: t('open247', lang), href: undefined },
    { icon: ShieldCheck, h: 'FSSAI Licence', b: `Lic. No. ${FSSAI}`, href: undefined },
  ]
  return (
    <>
      <PageHero title="Contact Balaji Homefoods" sub={`Order, catering enquiries and questions — call or WhatsApp ${PHONE}. Open 24/7.`} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map(c => {
            const inner = <><span className="grid h-12 w-12 place-items-center rounded-full bg-[#5B1F16] text-[#FFE9C7]"><c.icon size={21} /></span><h3 className="font-display mt-4 text-xl font-bold text-[#3D130C]">{c.h}</h3><p className="mt-1 break-all text-[#6B4A38]">{c.b}</p></>
            return c.href
              ? <a key={c.h} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="rv rounded-[22px] border border-[#5B1F16]/12 bg-[#FFFBF2] p-6 transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(91,31,22,0.13)]">{inner}</a>
              : <div key={c.h} className="rv rounded-[22px] border border-[#5B1F16]/12 bg-[#FFFBF2] p-6">{inner}</div>
          })}
          <p className="rv rounded-2xl bg-[#F7E8CF] px-5 py-4 text-[15px] text-[#5C3A2A] sm:col-span-2">Shop address will be added here once Balaji confirms it. Until then, orders are taken on call and WhatsApp, and shipping charges are informed after the order.</p>
        </div>
        <form className="rv h-fit rounded-[28px] border border-[#5B1F16]/12 bg-[#FFFBF2] p-6 shadow-[0_20px_44px_rgba(61,19,12,0.10)]" onSubmit={e => { e.preventDefault(); open(waLink(msg), '_blank') }}>
          <h2 className="font-display text-3xl font-black text-[#3D130C]">Send a message</h2>
          <div className="mt-6 grid gap-4">
            <label className="text-sm font-bold">Your name<input required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} className={`${input} mt-1.5`} /></label>
            <label className="text-sm font-bold">Phone<input value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} className={`${input} mt-1.5`} inputMode="tel" /></label>
            <label className="text-sm font-bold">Message<textarea required value={f.message} onChange={e => setF({ ...f, message: e.target.value })} rows={4} className="mt-1.5 w-full rounded-xl border border-[#5B1F16]/25 bg-[#FFFBF2] px-4 py-3 outline-none focus:border-[#B44A1F]" placeholder="What would you like to have?" /></label>
          </div>
          <button type="submit" className="mt-6 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#3F6B35] font-bold text-white"><MessageCircle size={20} /> Send on WhatsApp</button>
        </form>
      </section>
    </>
  )
}
