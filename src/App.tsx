import { useEffect, useMemo, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, Check, Instagram, Mail, Menu, MessageCircle, Minus, Phone, Plus, Search, ShoppingBasket, X } from 'lucide-react'
import { CATS, EMAIL, FSSAI, INSTA, PHONE, PRODUCTS, waLink, type Cat, type Product } from './data'
import { t, type Lang } from './i18n'

gsap.registerPlugin(ScrollTrigger)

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
type Ctx = { lang: Lang; go: (p: Page, c?: Cat) => void; add: (p: Product, d?: number) => void; cart: Record<string, number> }

function useMotion(page: Page) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('static')) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line > span', { yPercent: 118, duration: 1.05, stagger: 0.13, ease: 'power4.out', delay: 0.05 })
      gsap.from('[data-hero-fade]', { y: 26, opacity: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out', delay: 0.45 })
      gsap.from('[data-hero-img]', { clipPath: 'inset(100% 0 0 0)', duration: 1.15, ease: 'power4.inOut', delay: 0.15 })
      gsap.set('[data-reveal]', { opacity: 0, y: 46 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.85, stagger: 0.09, ease: 'power3.out', overwrite: true }),
      })
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        gsap.fromTo(el, { yPercent: -7 }, {
          yPercent: 7, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach(el => {
        gsap.to(el, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
    const id = setTimeout(() => ScrollTrigger.refresh(), 350)
    const safety = setTimeout(() => gsap.set('.hero-line > span, [data-hero-fade], [data-hero-img]', { clearProps: 'all' }), 2800)
    return () => { clearTimeout(id); clearTimeout(safety); ctx.revert() }
  }, [page])
}

const btnWa = 'group inline-flex h-[54px] items-center gap-3 rounded-full bg-[#2F5D3A] pl-7 pr-2 text-[13.5px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#1E4028]'
const btnDark = 'group inline-flex h-[54px] items-center gap-3 rounded-full bg-[#571C14] pl-7 pr-2 text-[13.5px] font-extrabold uppercase tracking-[0.14em] text-[#FBF3E2] transition hover:bg-[#3D120C]'
const btnGhost = 'group inline-flex h-[54px] items-center gap-3 rounded-full border-2 border-[#571C14] pl-7 pr-2 text-[13.5px] font-extrabold uppercase tracking-[0.14em] text-[#571C14] transition hover:bg-[#571C14] hover:text-[#FBF3E2]'
const btnGold = 'group inline-flex h-[54px] items-center gap-3 rounded-full bg-[#C99A2B] pl-7 pr-2 text-[13.5px] font-extrabold uppercase tracking-[0.14em] text-[#2E0D0B] transition hover:bg-[#E8B54D]'
function Disc({ light = false }: { light?: boolean }) {
  return <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${light ? 'bg-[#FBF3E2] text-[#571C14]' : 'bg-[#FBF3E2]/15 text-current'}`}><ArrowUpRight size={18} /></span>
}
function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.3em] ${dark ? 'text-[#E8B54D]' : 'text-[#B44A22]'}`}><span className={`h-[2px] w-10 ${dark ? 'bg-[#E8B54D]' : 'bg-[#B44A22]'}`} />{children}</p>
}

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
  useEffect(() => { document.body.style.overflow = menu || cartOpen ? 'hidden' : '' }, [menu, cartOpen])
  useMotion(page)
  const go = (p: Page, cat?: Cat) => { if (cat) setCatFilter(cat); history.pushState({}, '', pathOf(p)); setPage(p); setMenu(false) }
  const cartItems = Object.entries(cart).map(([name, qty]) => ({ product: PRODUCTS.find(p => p.name === name)!, qty })).filter(i => i.product && i.qty > 0)
  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0)
  const cartTotal = cartItems.reduce((a, i) => a + i.qty * i.product.price, 0)
  const add = (p: Product, d = 1) => setCart(c => ({ ...c, [p.name]: Math.max(0, (c[p.name] || 0) + d) }))
  const ctx: Ctx = { lang, go, add, cart }
  const orderMsg = `Hello Balaji Homefoods, I would like to order:\n${cartItems.map(i => `• ${i.product.name} × ${i.qty} — ${inr(i.qty * i.product.price)}`).join('\n')}\nTotal (before shipping): ${inr(cartTotal)}\nName:\nDelivery address:`

  return (
    <div className="min-h-screen bg-[#FBF3E2] text-[#2E0D0B]">
      <div className="grain" aria-hidden />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#571C14]/12 bg-[#FBF3E2]/88 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8">
          <button onClick={() => go('home')} className="flex min-w-0 items-center gap-3 text-left" aria-label="Balaji Homefoods home">
            <img src="/media/logo.webp" alt="Balaji Home Foods and Caterers logo" width={50} height={50} className="h-[50px] w-[50px] shrink-0 rounded-full object-cover ring-2 ring-[#C99A2B]" />
            <span className="leading-none">
              <span className="font-display block text-[26px] text-[#571C14]">Balaji</span>
              <span className="mt-1 block whitespace-nowrap text-[9.5px] font-extrabold uppercase tracking-[0.26em] text-[#B44A22]">Homefoods &amp; Caterers</span>
            </span>
          </button>
          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
            {PAGES.map((p, i) => (
              <button key={p} onClick={() => go(p)} className={`group relative py-2 text-[13px] font-extrabold uppercase tracking-[0.12em] ${page === p ? 'text-[#B44A22]' : 'text-[#571C14]/75 hover:text-[#571C14]'}`}>
                <sup className="mr-1 text-[9px] font-extrabold text-[#C99A2B]">0{i + 1}</sup>{t(p, lang)}
                <span className={`absolute inset-x-0 -bottom-0.5 h-[2.5px] origin-left bg-[#B44A22] transition-transform duration-300 ${page === p ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-0.5 text-[13.5px] font-extrabold min-[480px]:flex" role="group" aria-label="Language">
              {(['en', 'te', 'kn'] as Lang[]).map((l, i) => (
                <span key={l} className="flex items-center gap-0.5">{i > 0 && <span className="text-[#571C14]/30">/</span>}
                  <button onClick={() => setLang(l)} className={`px-1.5 py-2 ${lang === l ? 'text-[#B44A22] underline decoration-2 underline-offset-4' : 'text-[#571C14]/55 hover:text-[#571C14]'}`}>{l === 'en' ? 'EN' : l === 'te' ? 'తెలుగు' : 'ಕನ್ನಡ'}</button></span>
              ))}
            </div>
            <a href={`tel:+91${PHONE}`} className="hidden h-11 items-center gap-2 rounded-full border-2 border-[#571C14] px-4 text-[13px] font-extrabold tracking-wider text-[#571C14] transition hover:bg-[#571C14] hover:text-[#FBF3E2] lg:inline-flex"><Phone size={15} /> {PHONE}</a>
            <button onClick={() => setCartOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-full bg-[#571C14] text-[#FBF3E2] transition hover:bg-[#B44A22]" aria-label={t('yourOrder', lang)}>
              <ShoppingBasket size={19} />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#C99A2B] px-1 text-[11px] font-extrabold text-[#2E0D0B]">{cartCount}</span>}
            </button>
            <button onClick={() => setMenu(true)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#571C14] text-[#571C14] xl:hidden" aria-label="Open menu"><Menu size={20} /></button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#3D120C] text-[#FBF3E2]">
          <div className="flex h-[72px] items-center justify-between px-4 sm:px-8">
            <span className="flex items-center gap-3"><img src="/media/logo.webp" alt="" width={46} height={46} className="h-[46px] w-[46px] rounded-full object-cover ring-2 ring-[#C99A2B]" /><span className="font-display text-[24px]">Balaji</span></span>
            <button onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#FBF3E2]/40" aria-label="Close menu"><X size={20} /></button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-6 sm:px-12" aria-label="Mobile">
            {PAGES.map((p, i) => (
              <button key={p} onClick={() => go(p)} className="group flex items-baseline gap-4 border-b border-[#FBF3E2]/12 py-3.5 text-left last:border-0">
                <span className="text-[12px] font-extrabold tracking-[0.2em] text-[#E8B54D]">0{i + 1}</span>
                <span className={`font-display text-[clamp(34px,9vw,54px)] leading-none transition group-hover:translate-x-2 ${page === p ? 'text-[#E8B54D]' : ''}`}>{t(p, lang)}</span>
              </button>
            ))}
          </nav>
          <div className="px-6 pb-10 sm:px-12">
            <div className="mb-5 flex gap-5 text-[15px] font-extrabold">
              {(['en', 'te', 'kn'] as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} className={lang === l ? 'text-[#E8B54D] underline decoration-2 underline-offset-4' : 'text-[#FBF3E2]/60'}>{l === 'en' ? 'English' : l === 'te' ? 'తెలుగు' : 'ಕನ್ನಡ'}</button>)}
            </div>
            <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle size={18} /> {t('orderWa', lang)} <Disc /></a>
            <p className="mt-5 text-[13px] font-bold tracking-wide text-[#FBF3E2]/60">Open 24/7 · FSSAI Lic. No. {FSSAI} · {PHONE}</p>
          </div>
        </div>
      )}

      <main>
        {page === 'home' && <Home {...ctx} />}
        {page === 'about' && <About {...ctx} />}
        {page === 'products' && <Products {...ctx} catFilter={catFilter} setCatFilter={setCatFilter} openCart={() => setCartOpen(true)} />}
        {page === 'caterers' && <Caterers {...ctx} />}
        {page === 'testimonials' && <Testimonials {...ctx} />}
        {page === 'contact' && <Contact {...ctx} />}
      </main>

      <footer className="relative overflow-hidden bg-[#2E0D0B] text-[#F3E3C3]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 pb-6 pt-16 sm:px-8 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:pt-20">
          <div>
            <div className="flex items-center gap-4">
              <img src="/media/logo.webp" alt="" width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-[#C99A2B]" />
              <p className="font-display text-[30px] leading-[1.05] text-white">Balaji<br /><span className="font-sans text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#E8B54D]">Homefoods &amp; Caterers</span></p>
            </div>
            <p className="mt-6 max-w-sm text-[16.5px] leading-relaxed text-[#F3E3C3]/85">Sweets, hot items, pickles and podies with Andhra taste, and catering for functions. Order by phone or WhatsApp — open 24/7.</p>
            <p className="mt-5 text-sm font-bold tracking-wide">FSSAI Lic. No. {FSSAI}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[11.5px] font-extrabold uppercase tracking-[0.28em] text-[#E8B54D]">Pages</p>
            <ul className="mt-5 space-y-3 text-[17px] font-semibold">{PAGES.map((p, i) => <li key={p}><button onClick={() => go(p)} className="transition hover:translate-x-1 hover:text-white"><sup className="mr-2 text-[10px] text-[#C99A2B]">0{i + 1}</sup>{t(p, lang)}</button></li>)}</ul>
          </nav>
          <div>
            <p className="text-[11.5px] font-extrabold uppercase tracking-[0.28em] text-[#E8B54D]">Order</p>
            <ul className="mt-5 space-y-3.5 text-[16.5px] font-semibold">
              <li><a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-3 hover:text-white"><Phone size={17} className="text-[#E8B54D]" /> +91 {PHONE}</a></li>
              <li><a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-white"><MessageCircle size={17} className="text-[#E8B54D]" /> WhatsApp order</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 break-all hover:text-white"><Mail size={17} className="shrink-0 text-[#E8B54D]" /> {EMAIL}</a></li>
              <li><a href={`https://www.instagram.com/${INSTA}/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-white"><Instagram size={17} className="text-[#E8B54D]" /> @{INSTA}</a></li>
            </ul>
          </div>
        </div>
        <p aria-hidden className="font-display pointer-events-none select-none whitespace-nowrap text-center text-[19vw] leading-[0.78] text-[#FBF3E2]/[0.07]">BALAJI</p>
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-[13px] text-[#F3E3C3]/70 sm:px-8">
            <span>Food photos are illustrative until the kitchen's own photos are added. Photos: Pexels.</span>
            <a href="https://www.staffarc.in/" target="_blank" rel="noreferrer" className="font-bold text-[#F3E3C3]">Made with ❤️ by <span className="text-[#E8873A]">StaffArc</span></a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 lg:hidden">
        <a href={`tel:+91${PHONE}`} className="flex h-[54px] items-center justify-center gap-2 rounded-full border-2 border-[#571C14] bg-[#FFF9EE] text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-[#571C14] shadow-[0_10px_30px_rgba(46,13,11,.25)]"><Phone size={17} /> {t('callNow', lang)}</a>
        <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className="flex h-[54px] items-center justify-center gap-2 rounded-full bg-[#2F5D3A] text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_30px_rgba(46,13,11,.3)]"><MessageCircle size={17} /> WhatsApp</a>
      </div>
      <div className="h-[72px] lg:hidden" />

      {cartOpen && (
        <div className="fixed inset-0 z-[65] bg-[#2E0D0B]/70 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
          <aside className="absolute right-0 top-0 flex h-full w-[min(430px,94vw)] flex-col bg-[#FFF9EE]" onClick={e => e.stopPropagation()} aria-label={t('yourOrder', lang)}>
            <div className="flex items-center justify-between border-b-2 border-[#571C14] px-6 py-5">
              <h2 className="font-display text-[28px] text-[#571C14]">{t('yourOrder', lang)}</h2>
              <button onClick={() => setCartOpen(false)} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#571C14]"><X size={19} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-2">
              {cartItems.length === 0 ? <p className="py-8 text-[16.5px] leading-relaxed text-[#571C14]/70">Nothing added yet.<br />Pick items from the price list.</p> :
                cartItems.map(({ product, qty }) => (
                  <div key={product.name} className="flex items-center gap-3 border-b border-[#571C14]/12 py-4">
                    <div className="min-w-0 flex-1"><p className="font-bold leading-tight">{product.name}</p><p className="text-sm text-[#571C14]/65">{inr(product.price)}{product.perKg ? ' / kg' : ''}</p></div>
                    <div className="flex items-center rounded-full border-2 border-[#571C14]">
                      <button onClick={() => add(product, -1)} className="grid h-10 w-9 place-items-center" aria-label={`Remove one ${product.name}`}><Minus size={15} /></button>
                      <span className="w-6 text-center font-extrabold">{qty}</span>
                      <button onClick={() => add(product)} className="grid h-10 w-9 place-items-center" aria-label={`Add one ${product.name}`}><Plus size={15} /></button>
                    </div>
                    <p className="w-16 text-right font-extrabold">{inr(qty * product.price)}</p>
                  </div>
                ))}
            </div>
            <div className="border-t-2 border-[#571C14] px-6 py-6">
              <p className="flex items-baseline justify-between"><span className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#B44A22]">Total</span><span className="font-display text-[34px] text-[#571C14]">{inr(cartTotal)}</span></p>
              <p className="mt-1 text-sm text-[#571C14]/70">{t('shippingNote', lang)}</p>
              <a href={cartItems.length ? waLink(orderMsg) : undefined} target="_blank" rel="noreferrer" aria-disabled={!cartItems.length}
                className={`mt-5 flex h-[56px] items-center justify-center gap-2.5 rounded-full text-[13.5px] font-extrabold uppercase tracking-[0.13em] text-white ${cartItems.length ? 'bg-[#2F5D3A] hover:bg-[#1E4028]' : 'pointer-events-none bg-[#571C14]/30'}`}>
                <MessageCircle size={19} /> {t('sendOrder', lang)}</a>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

function LedgerRow({ p, add, cart, dark = false }: { p: Product; add: Ctx['add']; cart: Ctx['cart']; dark?: boolean }) {
  const qty = cart[p.name] || 0
  return (
    <div data-reveal className={`flex items-baseline py-[13px] ${dark ? 'text-[#FBF3E2]' : 'text-[#2E0D0B]'}`}>
      <span className="text-[17px] font-semibold leading-snug">{p.name}</span>
      <span className="ledger-dots" aria-hidden />
      <span className={`whitespace-nowrap font-display text-[19px] ${dark ? 'text-[#E8B54D]' : 'text-[#571C14]'}`}>{inr(p.price)}{p.perKg && <span className="font-sans text-[12.5px] font-bold text-[#B44A22]"> /kg</span>}</span>
      {qty === 0 ? (
        <button onClick={() => add(p)} className={`ml-3 grid h-10 w-10 shrink-0 translate-y-1 place-items-center self-center rounded-full border-2 transition ${dark ? 'border-[#FBF3E2]/50 text-[#FBF3E2] hover:bg-[#C99A2B] hover:border-[#C99A2B] hover:text-[#2E0D0B]' : 'border-[#571C14] text-[#571C14] hover:bg-[#571C14] hover:text-[#FBF3E2]'}`} aria-label={`Add ${p.name}`}><Plus size={17} /></button>
      ) : (
        <span className="ml-3 flex shrink-0 translate-y-1 items-center self-center rounded-full bg-[#C99A2B] text-[#2E0D0B]">
          <button onClick={() => add(p, -1)} className="grid h-10 w-8 place-items-center" aria-label={`Remove one ${p.name}`}><Minus size={15} /></button>
          <span className="w-6 text-center text-sm font-extrabold">{qty}</span>
          <button onClick={() => add(p)} className="grid h-10 w-8 place-items-center" aria-label={`Add one ${p.name}`}><Plus size={15} /></button>
        </span>
      )}
    </div>
  )
}

function Seal() {
  return (
    <div className="relative h-[118px] w-[118px] sm:h-[140px] sm:w-[140px]" aria-hidden>
      <svg viewBox="0 0 140 140" className="spin-slow h-full w-full">
        <defs><path id="seal-circle" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" /></defs>
        <circle cx="70" cy="70" r="68" fill="#571C14" />
        <circle cx="70" cy="70" r="38" fill="none" stroke="#C99A2B" strokeWidth="1.5" />
        <text fill="#FBF3E2" fontSize="12.5" fontWeight="800" letterSpacing="3.2"><textPath href="#seal-circle">BALAJI HOMEFOODS · OPEN 24/7 ·</textPath></text>
      </svg>
      <span className="font-display absolute inset-0 grid place-items-center text-[30px] text-[#E8B54D]">B</span>
    </div>
  )
}

function Marquee({ dark = false, reverse = false }: { dark?: boolean; reverse?: boolean }) {
  const names = PRODUCTS.map(p => p.name)
  return (
    <div className={`overflow-hidden py-3.5 ${dark ? 'bg-[#3D120C] text-[#FBF3E2]' : 'bg-[#C99A2B] text-[#2E0D0B]'}`} aria-hidden>
      <div className={`${reverse ? 'marquee-rev' : 'marquee'} flex w-max whitespace-nowrap`}>
        {[0, 1].map(k => <span key={k} className="font-display text-[20px] sm:text-[24px]">{names.map(n => `${n}  ✦  `).join('')}</span>)}
      </div>
    </div>
  )
}

function Home({ lang, go, add, cart }: Ctx) {
  const featured = ['Bondhi Laddu', 'Sp. Arisilu (Pure Ghee)', 'Kaju Chikki', 'Madatha Kaja', 'Chakkidalu', 'Karaposa', 'Ribbon Pakodi', 'Kara Boondi', 'Chicken Pickle', 'Gongura Pickle', 'Mango Pickle', 'Nalla Karam'].map(n => PRODUCTS.find(p => p.name === n)!)
  return (
    <>
      {/* HERO — magazine cover */}
      <section className="relative overflow-hidden pt-[72px]">
        <p aria-hidden data-drift className="font-display outline-maroon pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[26vw] leading-none opacity-60 lg:text-[19vw]">BALAJI BALAJI</p>
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="relative pt-10 sm:pt-14 lg:min-h-[calc(100vh-72px)] lg:pt-16">
            <div data-hero-img className="arch img-zoom relative z-0 mx-auto mt-[46vw] w-[76vw] max-w-[380px] overflow-hidden sm:mt-[38vw] lg:absolute lg:right-[3%] lg:top-10 lg:mt-0 lg:w-[34vw] lg:max-w-[500px]">
              <img data-parallax src="/media/food/hero-laddu.webp" alt="Hands holding a silver plate of bondhi laddu" width={900} height={1350} fetchPriority="high" className="h-[104vw] max-h-[520px] w-full scale-[1.16] object-cover object-[50%_42%] lg:h-[76vh] lg:max-h-none" />
            </div>
            <div className="absolute left-0 top-10 z-30 sm:top-14 lg:top-16">
              <div data-hero-fade><Label>Andhra Home Foods · Open 24/7</Label></div>
              <h1 className="relative mt-5 text-[#571C14] [mix-blend-mode:multiply]">
                <span className="hero-line line-mask"><span className="font-display text-[clamp(58px,15.5vw,196px)] leading-[0.94] tracking-[0.005em]">ANDHRA</span></span>
                <span className="hero-line line-mask"><span className="font-accent text-[clamp(58px,15.5vw,196px)] leading-[0.98] text-[#B44A22]">taste,</span></span>
                <span className="hero-line line-mask"><span className="font-display text-[clamp(30px,7.4vw,92px)] leading-[1.04]">made like <span className="text-[#2F5D3A]">home.</span></span></span>
              </h1>
            </div>
            <div className="relative z-20 pb-12 pt-8 lg:max-w-[560px] lg:pb-16 lg:pt-[54vh]">
              <p data-hero-fade className="max-w-[500px] text-[17.5px] leading-relaxed text-[#571C14]/85 sm:text-[19px]">{t('heroSub', lang)}</p>
              <div data-hero-fade className="mt-7 flex flex-wrap gap-3">
                <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle size={18} /> {t('orderWa', lang)} <Disc /></a>
                <button onClick={() => go('products')} className={btnGhost}>{t('viewProducts', lang)} <Disc light /></button>
              </div>
            </div>
            <div data-hero-fade className="absolute bottom-[300px] left-0 z-10 hidden w-[190px] -rotate-6 overflow-hidden rounded-2xl border-4 border-[#FFF9EE] shadow-[0_24px_50px_rgba(46,13,11,.3)] md:block lg:bottom-[210px] lg:left-[38%]">
              <img src="/media/food/pickle-jar.webp" alt="A jar of mango pickle" width={900} height={1350} loading="lazy" className="h-[230px] w-full object-cover" />
            </div>
            <div data-hero-fade className="absolute right-2 top-[52vw] z-20 sm:top-[44vw] lg:right-[31%] lg:top-auto lg:bottom-[150px]"><Seal /></div>
          </div>
          <div data-hero-fade className="relative z-20 grid grid-cols-3 gap-3 border-t-2 border-[#571C14] py-5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#571C14] sm:text-[13.5px]">
            <span>37 items on the list</span>
            <span className="text-center">Sweets from ₹400 · Pickles ₹500</span>
            <span className="text-right">FSSAI {FSSAI}</span>
          </div>
        </div>
      </section>

      <div className="relative -rotate-1 scale-[1.02]"><Marquee /></div>

      {/* CATEGORIES — horizontal strip */}
      <section className="overflow-hidden py-20 lg:py-28">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-5 px-4 sm:px-8">
          <div data-reveal>
            <Label>01 — The Shelves</Label>
            <h2 className="font-display mt-4 text-[clamp(42px,7vw,92px)] leading-[0.98] text-[#571C14]">Four shelves,<br /><span className="font-accent text-[#B44A22]">one kitchen.</span></h2>
          </div>
          <div data-reveal className="mb-2 flex items-center gap-5">
            <span className="hidden text-[12px] font-extrabold uppercase tracking-[0.24em] text-[#571C14]/55 sm:block">Scroll sideways →</span>
            <button onClick={() => go('products')} className={btnDark}>Full price list <Disc /></button>
          </div>
        </div>
        <div className="no-scrollbar mt-4 flex snap-x pt-14 snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-8 lg:gap-7">
          {CATS.map((c, i) => {
            const items = PRODUCTS.filter(p => p.cat === c.id)
            return (
              <button key={c.id} data-reveal onClick={() => go('products', c.id)} className={`group relative w-[80vw] max-w-[400px] shrink-0 snap-start text-left sm:w-[400px] ${i % 2 ? 'lg:translate-y-12' : ''}`}>
                <span aria-hidden className="font-display outline-gold absolute -top-9 left-1 z-20 text-[92px] leading-none">0{i + 1}</span>
                <span className="arch img-zoom relative block overflow-hidden">
                  <img src={CAT_IMG[c.id]} alt={`${c.en} at Balaji Homefoods`} width={900} height={1100} loading="lazy" className="h-[460px] w-full object-cover sm:h-[520px]" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E0D0B]/94 via-[#2E0D0B]/45 to-transparent p-6 pt-24 text-[#FBF3E2]">
                    <span className="font-display block text-[40px] leading-none">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</span>
                    <span className="mt-2.5 block max-w-[300px] text-[15px] leading-snug text-[#FBF3E2]/88">{CAT_LINE[c.id]}</span>
                    <span className="mt-4 flex items-center justify-between text-[12.5px] font-extrabold uppercase tracking-[0.16em] text-[#E8B54D]">
                      {items.length} items · from {inr(Math.min(...items.map(p => p.price)))}
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#C99A2B] text-[#2E0D0B] transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={18} /></span>
                    </span>
                  </span>
                </span>
              </button>
            )
          })}
          <div className="flex w-[70vw] max-w-[340px] shrink-0 snap-start items-center">
            <div data-reveal className="px-2">
              <p className="font-display text-[38px] leading-[1.05] text-[#571C14]">All 37,<br /><span className="font-accent text-[#B44A22]">priced openly.</span></p>
              <button onClick={() => go('products')} className={`${btnDark} mt-6`}>See every item <Disc /></button>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE LIST — dark maroon */}
      <section className="relative overflow-hidden bg-[#3D120C] text-[#FBF3E2]">
        <p aria-hidden className="font-display outline-cream pointer-events-none absolute -right-6 -top-16 select-none text-[42vw] leading-none lg:text-[30vw]">37</p>
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal><Label dark>02 — The Price List</Label></div>
            <h2 data-reveal className="font-display mt-4 text-[clamp(42px,6vw,80px)] leading-[0.98]">From the<br /><span className="font-accent text-[#E8B54D]">ledger.</span></h2>
            <p data-reveal className="mt-5 max-w-[360px] text-[17px] leading-relaxed text-[#FBF3E2]/82">Tap + to build your order, then send it on WhatsApp. {t('shippingNote', lang)}</p>
            <div data-reveal className="arch-sm img-zoom mt-9 hidden w-[300px] overflow-hidden lg:block">
              <img data-parallax src="/media/food/sweets-box.webp" alt="A box of laddu" width={900} height={600} loading="lazy" className="h-[340px] w-full scale-[1.16] object-cover" />
            </div>
            <div data-reveal className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => go('products')} className={btnGold}>All 37 items <Disc light /></button>
            </div>
          </div>
          <div className="grid content-start gap-x-14 md:grid-cols-2">
            {featured.map(p => <LedgerRow key={p.name} p={p} add={add} cart={cart} dark />)}
            <p data-reveal className="mt-6 text-[15px] font-semibold text-[#FBF3E2]/65 md:col-span-2">Bondhi Laddu, Gavvalu and Chicken Pickle are priced per kg. Pack size for other items is confirmed on WhatsApp.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — sticky storytelling */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal><Label>03 — Ordering</Label></div>
            <h2 data-reveal className="font-display mt-4 text-[clamp(42px,6vw,80px)] leading-[0.98] text-[#571C14]">Hot rice.<br />Ghee. <span className="font-accent text-[#B44A22]">Pickle.</span></h2>
            <p data-reveal className="mt-5 max-w-[440px] text-[17.5px] leading-relaxed text-[#571C14]/80">That is the whole plan. Here is how the food gets from this kitchen to your plate.</p>
            <div data-reveal className="arch img-zoom mt-9 hidden w-[340px] overflow-hidden lg:block">
              <img data-parallax src="/media/food/spices.webp" alt="Spices in small bowls" width={1000} height={667} loading="lazy" className="h-[420px] w-full scale-[1.16] object-cover" />
            </div>
          </div>
          <div>
            {[
              ['01', 'Send your list', 'Add items here, or message the names straight on WhatsApp. Call any time — open 24/7.', '/media/food/chakkalu.webp', 'Chakkalu on a wooden board'],
              ['02', 'Confirm weight & shipping', 'Pack sizes and shipping charges are confirmed with you after the order, before dispatch.', '/media/food/cashew.webp', 'Cashews in a bowl'],
              ['03', 'Food reaches home', 'Sweets for the festival shelf, hots for tea time, pickle and podi for hot rice and ghee.', '/media/food/laddu-pile.webp', 'A large tray of laddu'],
            ].map(([n, h, b, img, alt]) => (
              <div key={n} data-reveal className="border-t-2 border-[#571C14] py-10 first:border-t-0 first:pt-0 lg:min-h-[46vh] lg:first:pt-2">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-display outline-gold text-[84px] leading-none">{n}</p>
                    <h3 className="font-display mt-3 text-[32px] leading-tight text-[#571C14]">{h}</h3>
                    <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed text-[#571C14]/78">{b}</p>
                  </div>
                  <div className="arch-sm img-zoom hidden w-[150px] shrink-0 overflow-hidden sm:block">
                    <img src={img} alt={alt} width={900} height={700} loading="lazy" className="h-[190px] w-full object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATERING — full bleed parallax */}
      <section className="relative overflow-hidden bg-[#1E4028]">
        <div className="relative h-[88vh] min-h-[560px] overflow-hidden">
          <img data-parallax src="/media/food/catering.webp" alt="South Indian meal served on a banana leaf" width={1000} height={1393} loading="lazy" className="absolute inset-0 h-full w-full scale-[1.18] object-cover object-[50%_32%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E4028] via-[#1E4028]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-[1440px] px-4 pb-14 sm:px-8 lg:pb-20">
              <div data-reveal><Label dark>04 — Balaji Caterers</Label></div>
              <h2 data-reveal className="font-display mt-4 max-w-[900px] text-[clamp(44px,8vw,112px)] leading-[0.96] text-[#FBF3E2]">A function at home?<br /><span className="font-accent text-[#E8B54D]">We cook for the crowd.</span></h2>
              <div data-reveal className="mt-7 flex flex-wrap items-center gap-6">
                <p className="max-w-[480px] text-[17.5px] leading-relaxed text-[#FBF3E2]/90">Tell us the date, guests and venue. Menu and pricing are discussed with you directly — nothing is fixed without your word.</p>
                <button onClick={() => go('caterers')} className={btnGold}>Ask about catering <Disc light /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Marquee dark reverse />

      {/* ABOUT TEASER — asymmetric collage */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <div data-reveal className="arch img-zoom w-[82%] overflow-hidden">
              <img data-parallax src="/media/food/podies.webp" alt="Bowls of ground spices and karam podies" width={1000} height={667} loading="lazy" className="h-[380px] w-full scale-[1.16] object-cover lg:h-[540px]" />
            </div>
            <div data-reveal className="absolute -bottom-10 right-0 w-[46%] rotate-3 overflow-hidden rounded-2xl border-4 border-[#FFF9EE] shadow-[0_24px_50px_rgba(46,13,11,.28)]">
              <img src="/media/food/karaposa.webp" alt="A bowl of karaposa" width={900} height={1125} loading="lazy" className="h-[240px] w-full object-cover lg:h-[320px]" />
            </div>
            <p aria-hidden className="font-display outline-maroon absolute -top-12 right-2 select-none text-[110px] leading-none">05</p>
          </div>
          <div className="pt-8 lg:col-span-5 lg:pl-10 lg:pt-0">
            <div data-reveal><Label>05 — The Kitchen</Label></div>
            <h2 data-reveal className="font-display mt-4 text-[clamp(40px,5.4vw,72px)] leading-[1] text-[#571C14]">The foods a home <span className="font-accent text-[#B44A22]">keeps ready.</span></h2>
            <p data-reveal className="mt-6 text-[17.5px] leading-relaxed text-[#571C14]/82">Laddu and arisilu for festivals, chakkalu and pakodi for evenings, pickles that carry a whole meal, and karam podies for hot rice with ghee. Hygienic, tasty, and priced on the list for everyone to see.</p>
            <ul data-reveal className="mt-7 space-y-3.5 text-[16.5px] font-semibold text-[#571C14]">
              {['Prices printed openly — 37 items, no surprises', `FSSAI Lic. No. ${FSSAI}`, 'English, Telugu and Kannada — order in your language'].map(s => <li key={s} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2F5D3A] text-white"><Check size={14} /></span> {s}</li>)}
            </ul>
            <div data-reveal className="mt-9"><button onClick={() => go('about')} className={btnGhost}>About Balaji <Disc light /></button></div>
          </div>
        </div>
      </section>

      <Faq />
      <FinalCta />
    </>
  )
}

function Faq() {
  const faqs: [string, string][] = [
    ['How do I order?', `Add items on this site and send the list on WhatsApp, or call ${PHONE}. We are open 24/7.`],
    ['What are the shipping charges?', 'Shipping charges will be informed after the order — confirmed with you before dispatch.'],
    ['Prices are per kg or per pack?', 'Bondhi Laddu, Gavvalu and Chicken Pickle are priced per kg. For other items, pack size is confirmed on WhatsApp when you order.'],
    ['Do you take catering orders?', 'Yes. Share your event date, guest count and venue on the Caterers page or WhatsApp, and the menu is discussed directly.'],
  ]
  return (
    <section className="border-t-2 border-[#571C14]/12 bg-[#FFF9EE]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-24">
        <div>
          <div data-reveal><Label>Before you order</Label></div>
          <h2 data-reveal className="font-display mt-4 text-[clamp(38px,5vw,64px)] leading-[1] text-[#571C14]">Asked at<br /><span className="font-accent text-[#B44A22]">the counter.</span></h2>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={q} data-reveal className="group border-b-2 border-[#571C14]/12 py-6 first:border-t-2">
              <summary className="flex cursor-pointer list-none items-baseline gap-4 marker:hidden">
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#C99A2B]">0{i + 1}</span>
                <span className="flex-1 text-[20px] font-extrabold text-[#571C14]">{q}</span>
                <span className="grid h-9 w-9 shrink-0 translate-y-1 place-items-center rounded-full border-2 border-[#571C14] text-[#571C14] transition-transform duration-300 group-open:rotate-45"><Plus size={16} /></span>
              </summary>
              <p className="mt-3 max-w-[680px] pl-9 text-[16.5px] leading-relaxed text-[#571C14]/78">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#571C14] text-center text-[#FBF3E2]">
      <p aria-hidden data-drift className="font-display pointer-events-none absolute left-0 top-6 select-none whitespace-nowrap text-[16vw] leading-none text-[#FBF3E2]/[0.06]">ORDER · ORDER · ORDER</p>
      <div className="relative mx-auto max-w-[1100px] px-4 py-20 lg:py-28">
        <p data-reveal className="text-[11.5px] font-extrabold uppercase tracking-[0.3em] text-[#E8B54D]">Order any time · Open 24/7</p>
        <a data-reveal href={`tel:+91${PHONE}`} className="font-display mt-5 block text-[clamp(52px,11vw,138px)] leading-none text-white transition hover:text-[#E8B54D]">{PHONE}</a>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={waLink('Hello Balaji Homefoods, I would like to order.')} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle size={18} /> Order on WhatsApp <Disc /></a>
          <a href={`tel:+91${PHONE}`} className="group inline-flex h-[54px] items-center gap-3 rounded-full border-2 border-[#FBF3E2]/70 pl-7 pr-2 text-[13.5px] font-extrabold uppercase tracking-[0.14em] text-[#FBF3E2] transition hover:bg-[#FBF3E2] hover:text-[#571C14]"><Phone size={17} /> Call now <Disc /></a>
        </div>
      </div>
    </section>
  )
}

function PageHead({ index, title, accent, line, img, alt }: { index: string; title: string; accent: string; line: string; img: string; alt: string }) {
  return (
    <section className="relative overflow-hidden pt-[72px]">
      <p aria-hidden data-drift className="font-display outline-maroon pointer-events-none absolute -top-1 left-0 select-none whitespace-nowrap text-[22vw] leading-none opacity-50 lg:text-[15vw]">{title.toUpperCase()} {title.toUpperCase()}</p>
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="relative pb-14 pt-12 sm:pt-16 lg:min-h-[68vh] lg:pb-20">
          <div data-hero-img className="arch img-zoom relative z-0 mx-auto mt-[34vw] w-[70vw] max-w-[340px] overflow-hidden sm:mt-[26vw] lg:absolute lg:right-[3%] lg:top-8 lg:mt-0 lg:w-[30vw] lg:max-w-[440px]">
            <img data-parallax src={img} alt={alt} width={1000} height={1100} fetchPriority="high" className="h-[88vw] max-h-[440px] w-full scale-[1.16] object-cover lg:h-[62vh] lg:max-h-none" />
          </div>
          <div className="absolute left-0 top-12 z-20 sm:top-16">
            <div data-hero-fade><Label>{index} — Balaji Homefoods</Label></div>
            <h1 className="mt-5 text-[#571C14] [mix-blend-mode:multiply]">
              <span className="hero-line line-mask"><span className="font-display text-[clamp(52px,12vw,150px)] leading-[0.96]">{title}</span></span>
              <span className="hero-line line-mask"><span className="font-accent text-[clamp(44px,10vw,124px)] leading-[1] text-[#B44A22]">{accent}</span></span>
            </h1>
          </div>
          <p data-hero-fade className="relative z-20 mt-8 max-w-[520px] text-[17.5px] leading-relaxed text-[#571C14]/85 lg:pt-[42vh]">{line}</p>
        </div>
      </div>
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
      <PageHead index="02" title={t('products', lang)} accent="all 37, priced." line="Every item with its price, exactly as the kitchen lists them. Add what you want and send the order on WhatsApp." img="/media/food/laddu-pile.webp" alt="A large tray of laddu" />
      <div className="sticky top-[72px] z-30 border-y-2 border-[#571C14] bg-[#FBF3E2]/95 backdrop-blur">
        <div className="no-scrollbar mx-auto flex max-w-[1440px] items-center gap-2 overflow-x-auto px-4 py-3 sm:px-8">
          {(['all', ...CATS.map(c => c.id)] as (Cat | 'all')[]).map(id => (
            <button key={id} onClick={() => setCatFilter(id)} className={`h-11 shrink-0 rounded-full px-5 text-[12.5px] font-extrabold uppercase tracking-[0.1em] transition ${catFilter === id ? 'bg-[#571C14] text-[#FBF3E2]' : 'border-2 border-[#571C14]/30 text-[#571C14] hover:border-[#571C14]'}`}>
              {id === 'all' ? 'All 37' : CATS.find(c => c.id === id)![lang === 'en' ? 'en' : lang]}
            </button>
          ))}
          <label className="ml-auto flex h-11 shrink-0 items-center gap-2 rounded-full border-2 border-[#571C14]/30 bg-[#FFF9EE] px-4">
            <Search size={16} className="text-[#571C14]/60" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search laddu, pickle…" className="w-[130px] bg-transparent text-[15px] font-semibold outline-none placeholder:text-[#571C14]/45 sm:w-[180px]" aria-label="Search products" />
          </label>
          {count > 0 && <button onClick={openCart} className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#2F5D3A] px-5 text-[12.5px] font-extrabold uppercase tracking-[0.1em] text-white"><ShoppingBasket size={16} /> Order ({count})</button>}
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
        {shown.length === 0 && <p className="py-14 text-center text-[19px] font-semibold text-[#571C14]/70">No item matches “{q}”. Call {PHONE} and ask — the kitchen may still make it.</p>}
        {shown.map(({ c, items }) => {
          const gi = CATS.findIndex(x => x.id === c.id)
          return (
            <section key={c.id} className="relative grid gap-10 border-t-2 border-[#571C14]/12 py-14 first:border-t-0 first:pt-2 lg:grid-cols-[400px_1fr] lg:gap-16">
              <div className="relative lg:sticky lg:top-36 lg:self-start">
                <p aria-hidden className="font-display outline-gold absolute -top-10 left-0 z-20 text-[96px] leading-none">0{gi + 1}</p>
                <div data-reveal className="arch img-zoom overflow-hidden">
                  <img data-parallax src={CAT_IMG[c.id]} alt={`${c.en} at Balaji Homefoods`} width={900} height={1100} loading="lazy" className="h-[340px] w-full scale-[1.16] object-cover lg:h-[460px]" />
                </div>
                <h2 data-reveal className="font-display mt-6 text-[44px] leading-none text-[#571C14]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</h2>
                <p data-reveal className="mt-3 text-[16.5px] leading-relaxed text-[#571C14]/78">{CAT_LINE[c.id]}</p>
                <p data-reveal className="mt-3 text-[12.5px] font-extrabold uppercase tracking-[0.18em] text-[#B44A22]">{items.length} items · from {inr(Math.min(...items.map(p => p.price)))}</p>
              </div>
              <div className="grid content-start gap-x-14 md:grid-cols-2">
                {items.map(p => <LedgerRow key={p.name} p={p} add={add} cart={cart} />)}
              </div>
            </section>
          )
        })}
        <p data-reveal className="border-t-2 border-[#571C14]/12 pt-7 text-[15.5px] font-semibold text-[#571C14]/75">{t('shippingNote', lang)} Pack size for items not marked /kg is confirmed on WhatsApp.</p>
      </div>
      <FinalCta />
    </>
  )
}

function About({ lang, go }: Ctx) {
  const counts = CATS.map(c => ({ c, n: PRODUCTS.filter(p => p.cat === c.id).length }))
  return (
    <>
      <PageHead index="01" title={t('about', lang)} accent="the home shelf." line="Balaji Homefoods and Caterers — Andhra taste in sweets, hot items, pickles and podies, with catering for functions." img="/media/food/sweet-platter.webp" alt="A platter of Indian sweets" />
      <section className="bg-[#3D120C] text-[#FBF3E2]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:py-28">
          <p data-reveal className="font-display max-w-[1100px] text-[clamp(34px,5.4vw,72px)] leading-[1.12]">Every Andhra home has a shelf that is <span className="font-accent text-[#E8B54D]">never empty</span> — laddu when guests come, chakkalu with evening tea, a pickle jar that can carry plain rice.</p>
          <p data-reveal className="mt-8 max-w-[640px] text-[17.5px] leading-relaxed text-[#FBF3E2]/85">Balaji Homefoods makes that shelf for you: 16 sweets, 8 hot items, 9 pickles and 4 podies, priced openly on this site. The same kitchen caters functions through Balaji Caterers. Order in English, Telugu or Kannada, by phone or WhatsApp, at any hour.</p>
          <div className="mt-14 grid grid-cols-2 border-y-2 border-[#FBF3E2]/20 lg:grid-cols-4">
            {counts.map(({ c, n }, i) => (
              <button key={c.id} data-reveal onClick={() => go('products', c.id)} className={`group px-2 py-8 text-left ${i > 0 ? 'border-l border-[#FBF3E2]/15 pl-6' : ''}`}>
                <p className="font-display text-[64px] leading-none text-[#E8B54D]">{n}</p>
                <p className="mt-2 text-[12.5px] font-extrabold uppercase tracking-[0.2em]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#FBF3E2]/60 group-hover:text-white">See items <ArrowRight size={14} /></p>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative text-center lg:col-span-5">
            <img data-reveal src="/media/logo.webp" alt="Balaji Home Foods and Caterers logo" width={420} height={420} className="mx-auto w-[min(360px,82vw)] rounded-full object-cover ring-4 ring-[#C99A2B]/60" />
            <div className="absolute -right-2 top-0 hidden sm:block"><Seal /></div>
          </div>
          <div className="lg:col-span-7 lg:pl-12">
            <div data-reveal><Label>The facts, plainly</Label></div>
            <div className="mt-6">
              {[[`FSSAI Lic. No.`, FSSAI], ['Call / WhatsApp', `${PHONE} — open 24/7`], ['Shipping', 'Charges informed after the order'], ['Languages', 'English · తెలుగు · ಕನ್ನಡ']].map(([k, v]) => (
                <div key={k} data-reveal className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#571C14]/12 py-5 first:border-t-2">
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#B44A22]">{k}</span>
                  <span className="font-display text-[24px] text-[#571C14]">{v}</span>
                </div>
              ))}
            </div>
            <div data-reveal className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => go('products')} className={btnDark}>See the price list <Disc /></button>
              <button onClick={() => go('caterers')} className={btnGhost}>Catering enquiry <Disc light /></button>
            </div>
          </div>
        </div>
        <div className="mt-20 grid gap-5 sm:grid-cols-3">
          {[['/media/food/chakkalu.webp', 'Chakkalu on a wooden board', 'lg:translate-y-10'], ['/media/food/pickle-jar.webp', 'A jar of mango pickle', ''], ['/media/food/hots-basket.webp', 'Basket of chakkalu', 'lg:translate-y-10']].map(([src, alt, cls]) => (
            <div key={src} data-reveal className={`arch img-zoom overflow-hidden ${cls}`}><img src={src} alt={alt} width={900} height={1100} loading="lazy" className="h-[380px] w-full object-cover" /></div>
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
  const input = 'h-[54px] w-full rounded-full border-2 border-[#571C14]/25 bg-[#FFF9EE] px-5 text-[16px] font-semibold outline-none transition focus:border-[#B44A22]'
  const label = 'mb-2 block text-[11.5px] font-extrabold uppercase tracking-[0.2em] text-[#571C14]'
  return (
    <>
      <PageHead index="04" title={t('caterers', lang)} accent="for the crowd." line="Functions, gatherings and family events. Share the date and guest count — menu and pricing are discussed with you directly." img="/media/food/catering-leaf.webp" alt="Meal served on a banana leaf" />
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <div data-reveal><Label>How catering works</Label></div>
            <h2 data-reveal className="font-display mt-4 text-[clamp(40px,5.4vw,72px)] leading-[1] text-[#571C14]">Tell us about<br /><span className="font-accent text-[#B44A22]">the function.</span></h2>
            <p data-reveal className="mt-6 max-w-[520px] text-[17.5px] leading-relaxed text-[#571C14]/82">No fixed packages are printed here, because no two functions eat the same. Send the details and the kitchen will talk menu, quantities and price with you on WhatsApp or phone.</p>
            <div className="mt-10">
              {[['01', 'Date & guests', 'When, where, and how many people are eating.'], ['02', 'Menu discussion', 'Veg or non-veg, the dishes you want, sweets and hots included.'], ['03', 'Price confirmed', 'Agreed with you before the event. Nothing added later without your word.']].map(([n, h, b]) => (
                <div key={n} data-reveal className="flex gap-7 border-t-2 border-[#571C14]/12 py-7 last:border-b-2">
                  <p className="font-display outline-gold text-[58px] leading-none">{n}</p>
                  <div><h3 className="font-display text-[26px] text-[#571C14]">{h}</h3><p className="mt-1.5 max-w-[420px] text-[16.5px] leading-relaxed text-[#571C14]/78">{b}</p></div>
                </div>
              ))}
            </div>
            <a data-reveal href={`tel:+91${PHONE}`} className="mt-8 inline-flex items-center gap-2.5 text-[18px] font-extrabold text-[#B44A22]"><Phone size={19} /> Prefer to talk? {PHONE}</a>
          </div>
          <form data-reveal className="h-fit rounded-[28px] border-2 border-[#571C14] bg-[#FFF9EE] p-6 shadow-[12px_12px_0_#571C14] sm:p-9 lg:sticky lg:top-28" onSubmit={e => { e.preventDefault(); open(waLink(msg), '_blank') }}>
            <h2 className="font-display text-[34px] text-[#571C14]">Catering <span className="font-accent text-[#B44A22]">enquiry</span></h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div><label className={label} htmlFor="c-name">Your name</label><input id="c-name" required value={f.name} onChange={set('name')} className={input} placeholder="Name" /></div>
              <div><label className={label} htmlFor="c-date">Event date</label><input id="c-date" type="date" required value={f.date} onChange={set('date')} className={input} /></div>
              <div><label className={label} htmlFor="c-guests">Guests</label><input id="c-guests" inputMode="numeric" required value={f.guests} onChange={set('guests')} className={input} placeholder="e.g. 150" /></div>
              <div><label className={label} htmlFor="c-type">Food</label>
                <select id="c-type" value={f.type} onChange={set('type')} className={input}><option>Veg</option><option>Non-veg</option><option>Veg + Non-veg</option></select></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="c-venue">Venue / area</label><input id="c-venue" required value={f.venue} onChange={set('venue')} className={input} placeholder="Hall, home, area…" /></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="c-notes">Anything else</label><textarea id="c-notes" value={f.notes} onChange={set('notes')} rows={3} className="w-full rounded-[24px] border-2 border-[#571C14]/25 bg-[#FFF9EE] px-5 py-4 text-[16px] font-semibold outline-none transition focus:border-[#B44A22]" placeholder="Dishes you have in mind, sweets, timing…" /></div>
            </div>
            <button type="submit" className="mt-7 flex h-[56px] w-full items-center justify-center gap-2.5 rounded-full bg-[#2F5D3A] text-[13.5px] font-extrabold uppercase tracking-[0.13em] text-white transition hover:bg-[#1E4028]"><MessageCircle size={19} /> Send enquiry on WhatsApp</button>
            <p className="mt-3.5 text-center text-sm font-semibold text-[#571C14]/65">Opens WhatsApp with your details filled in.</p>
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
      <PageHead index="05" title={t('testimonials', lang)} accent="in your words." line="This page will carry words from Balaji customers — with their names, and only with their permission." img="/media/food/karaposa.webp" alt="A bowl of karaposa" />
      <section className="relative overflow-hidden bg-[#FFF9EE]">
        <p aria-hidden className="font-display pointer-events-none absolute -top-24 left-4 select-none text-[340px] leading-none text-[#C99A2B]/20">“</p>
        <div className="relative mx-auto max-w-[900px] px-4 py-20 text-center lg:py-28">
          <img data-reveal src="/media/logo.webp" alt="" width={110} height={110} className="mx-auto h-[110px] w-[110px] rounded-full object-cover ring-4 ring-[#C99A2B]/60" />
          <h2 data-reveal className="font-display mt-9 text-[clamp(40px,6.4vw,80px)] leading-[1] text-[#571C14]">Tasted Balaji?<br /><span className="font-accent text-[#B44A22]">Tell us how it was.</span></h2>
          <p data-reveal className="mx-auto mt-6 max-w-[580px] text-[17.5px] leading-relaxed text-[#571C14]/82">We would rather leave this page honest than fill it with words nobody said. If you ordered sweets, hots, pickles or catering from Balaji, send your feedback on WhatsApp — with your permission, it will appear here with your name.</p>
          <div data-reveal className="mt-10"><a href={waLink('Hello Balaji Homefoods, my feedback: ')} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle size={18} /> Send feedback <Disc /></a></div>
        </div>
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
      <PageHead index="06" title={t('contact', lang)} accent="any hour." line="Call or WhatsApp any time — the kitchen is open 24/7. Orders, catering and questions all start here." img="/media/food/hots-basket.webp" alt="Basket of chakkalu" />
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            {rows.map(([k, v, href]) => (
              <div key={k} data-reveal className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#571C14]/12 py-6 first:border-t-2">
                <span className="text-[11.5px] font-extrabold uppercase tracking-[0.22em] text-[#B44A22]">{k}</span>
                {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="break-all text-right font-display text-[clamp(20px,3vw,30px)] text-[#571C14] transition hover:text-[#B44A22]">{v}</a>
                  : <span className="text-right font-display text-[clamp(20px,3vw,30px)] text-[#571C14]">{v}</span>}
              </div>
            ))}
            <p data-reveal className="mt-7 text-[16.5px] leading-relaxed text-[#571C14]/78">{t('shippingNote', lang)} Shop address will be added here once the kitchen confirms it.</p>
          </div>
          <div data-reveal className="relative h-fit overflow-hidden rounded-[28px] bg-[#571C14] p-8 text-[#FBF3E2] shadow-[12px_12px_0_#C99A2B] sm:p-11 lg:sticky lg:top-28">
            <p aria-hidden className="font-display pointer-events-none absolute -right-4 -top-10 select-none text-[150px] leading-none text-[#FBF3E2]/[0.08]">24/7</p>
            <h2 className="font-display relative text-[clamp(34px,4.4vw,52px)] leading-[1.05]">Order in<br /><span className="font-accent text-[#E8B54D]">one message.</span></h2>
            <p className="relative mt-5 max-w-[440px] text-[17px] leading-relaxed text-[#FBF3E2]/88">Write the item names and quantities. We confirm pack size, total and shipping before dispatch.</p>
            <div className="relative mt-9 grid gap-3">
              <a href={waLink('Hello Balaji Homefoods, I would like to order:\n')} target="_blank" rel="noreferrer" className="flex h-[56px] items-center justify-center gap-2.5 rounded-full bg-[#2F5D3A] text-[13.5px] font-extrabold uppercase tracking-[0.13em] text-white transition hover:bg-[#1E4028]"><MessageCircle size={19} /> WhatsApp {PHONE}</a>
              <a href={`tel:+91${PHONE}`} className="flex h-[56px] items-center justify-center gap-2.5 rounded-full border-2 border-[#FBF3E2]/70 text-[13.5px] font-extrabold uppercase tracking-[0.13em] transition hover:bg-[#FBF3E2] hover:text-[#571C14]"><Phone size={18} /> Call {PHONE}</a>
            </div>
            <p className="relative mt-7 text-[15px] font-bold tracking-wide text-[#FBF3E2]/75">English · తెలుగు · ಕನ್ನಡ</p>
          </div>
        </div>
      </section>
    </>
  )
}
