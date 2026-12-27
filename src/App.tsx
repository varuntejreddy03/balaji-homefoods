import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Instagram, Mail, MapPin, Menu, MessageCircle, Minus, Phone, Plus, Search, ShoppingBag, Star, X } from 'lucide-react'
import { ADDRESS, CATS, EMAIL, FSSAI, INSTA, MAPS, PHONE, PRODUCTS, STAR_ITEMS, waLink, type Cat, type Product } from './data'
import { t, tr, type Lang } from './i18n'

gsap.registerPlugin(ScrollTrigger)

type Page = 'home' | 'about' | 'products' | 'caterers' | 'testimonials' | 'contact' | 'button-options'
const PAGES: Page[] = ['home', 'about', 'products', 'caterers', 'testimonials', 'contact', 'button-options']
const NAV: Page[] = ['home', 'products', 'caterers', 'about', 'contact']
const pathOf = (p: Page) => (p === 'home' ? '/' : `/${p}`)
const pageOf = (): Page => { const s = location.pathname.replace(/\//g, '') as Page; return PAGES.includes(s) ? s : 'home' }
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
const CAT_IMG: Record<Cat, string> = { sweets: '/media/food/boondi-laddu-v5.jpg', hots: '/media/food/hots.webp', pickles: '/media/food/pickles.webp', podies: '/media/food/podies.webp', rice: '/media/food/bagara-rice.jpg', handi: '/media/food/non-veg-handi-biryani.jpg', palle: '/media/food/palle-ruchulu-ragi-natu-kodi.jpg' }
const CAT_LINE: Record<Cat, string> = {
  sweets: 'Bondhi laddu, kaju katli, arisilu, madatha kaja, chikki.',
  hots: 'Chakkalu, karaposa, kara boondi, ribbon pakodi.',
  pickles: 'Chicken, mango, gongura, cauliflower, magayi and more.',
  podies: 'Idli, kandi, munagaku, karivepaku and more karam.',
  rice: 'Bagara, coconut, vegetable pulao, pulihora, fried rice — hot boxes.',
  handi: 'Hyderabad chicken dum, double masala, fry piece, mughlai — cost on WhatsApp.',
  palle: 'Ragi sangati, natu kodi pulusu, prawns fry, fish pulusu — cost on WhatsApp.',
}
const WA_ORDER = waLink('Hello Balaji Homefoods, I would like to order.')
type Ctx = { lang: Lang; go: (p: Page, c?: Cat) => void; add: (p: Product, d?: number) => void; cart: Record<string, number> }

function useMotion(page: Page) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('static')) return
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-fade]', { y: 16, opacity: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out', delay: 0.05 })
      gsap.from('[data-hero-img]', { scale: 1.045, duration: 0.9, ease: 'power3.out' })
      gsap.set('[data-reveal]', { opacity: 0, y: 24 })
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-clip]').forEach(el => {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', overwrite: true,
          scrollTrigger: { trigger: el, start: 'top 94%', once: true } })
      })
    })
    const id = setTimeout(() => ScrollTrigger.refresh(), 350)
    const safety = setTimeout(() => { gsap.set('[data-hero-fade]', { clearProps: 'all' }); document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) gsap.set(el, { opacity: 1, y: 0 }) }) }, 2200)
    return () => { clearTimeout(id); clearTimeout(safety); ctx.revert() }
  }, [page])
}

function MangoBranch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className={`brand-draw ${className}`} aria-hidden>
      <path d="M8 82 C34 58 66 34 112 10" />
      <path d="M34 62 C22 52 20 38 24 26 C36 32 42 46 40 60" />
      <path d="M58 44 C48 32 48 18 54 8 C64 16 68 30 64 42" />
      <path d="M82 28 C74 18 74 8 78 2 C86 8 88 18 86 26" />
      <circle cx="46" cy="70" r="7" /><circle cx="72" cy="54" r="6" />
      <path d="M46 63 v-6 M72 48 v-6" />
    </svg>
  )
}
function MugguBorder({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={`brand-draw ${className}`} aria-hidden preserveAspectRatio="none">
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 50} 0)`}>
          <path d="M25 3 C36 10 36 15 25 21 C14 15 14 10 25 3 Z" />
          <circle cx="25" cy="12" r="2.2" />
          <path d="M0 12 H11 M39 12 H50" />
        </g>
      ))}
    </svg>
  )
}
function ChilliLeaf({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 70" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className={`brand-draw ${className}`} aria-hidden>
      <path d="M18 8 C44 14 62 34 66 62 C40 52 22 34 18 8 Z" />
      <path d="M22 14 C34 30 48 44 62 56" />
      <path d="M70 6 C76 22 72 40 58 52 C66 36 68 20 70 6 Z" />
    </svg>
  )
}



function MugguMotif({ size = 28, className = '', style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  // Muggu / rangoli motif: dot grid with petal loops, drawn either side of BALAJI.
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} style={style} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={`shrink-0 ${className}`} aria-hidden>
      <circle cx="24" cy="24" r="2.4" fill="currentColor" stroke="none" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} transform={`rotate(${i * 45} 24 24)`} d="M24 24 C19.5 18.5 19.5 11.5 24 6.5 C28.5 11.5 28.5 18.5 24 24 Z" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180; return <circle key={i} cx={24 + 20.5 * Math.cos(a)} cy={24 + 20.5 * Math.sin(a)} r="1.5" fill="currentColor" stroke="none" /> })}
    </svg>
  )
}
function LogoMark({ lang, dark = false, height = 32, responsive = false, className = '' }: { lang: Lang; dark?: boolean; height?: number; responsive?: boolean; className?: string }) {
  // BALAJI text is always rendered first; the logo image (versioned PNG, not
  // WebP-only) covers it once loaded. If the image is slow, blocked, cached
  // stale or fails on any device, the text wordmark stays visible — the logo
  // can never be blank.
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const h = responsive ? 'clamp(56px, 15vw, 68px)' : height
  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="relative inline-flex shrink-0 items-center justify-center" style={{ height: h, aspectRatio: '880 / 430' }}>
        <span aria-hidden className="font-display whitespace-nowrap font-bold leading-none" style={{ fontSize: responsive ? 'clamp(20px, 6.2vw, 31px)' : height * 0.34, letterSpacing: '0.02em', color: dark ? '#FCF7ED' : '#8A3B1E', opacity: loaded && !failed ? 0 : 1 }}>BALAJI</span>
        {!failed && <img src={dark ? '/media/logo-balaji-lockup-cream-v4.png' : '/media/logo-balaji-lockup-v4.png'} alt="" aria-hidden width={880} height={430} fetchPriority="high" decoding="async" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-contain" />}
        <span className="sr-only">{tr(lang, 'Balaji Home Foods and Caterers')}</span>
      </span>
    </span>
  )
}

function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`label-rule text-[12px] font-semibold uppercase tracking-[0.14em] ${dark ? 'text-[#DCA43B]' : 'text-[#B64B2D]'}`}><span className="label-line" aria-hidden />{children}</p>
}

export default function App() {
  const [page, setPage] = useState<Page>(pageOf)
  const [lang, setLang] = useState<Lang>(() => { const q = new URLSearchParams(location.search).get('lang'); return (['en','te','kn'].includes(q || '') ? q : localStorage.getItem('balaji-lang') || 'en') as Lang })
  const [menu, setMenu] = useState(false)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [catFilter, setCatFilter] = useState<Cat | 'all'>('all')
  const [heroVisible, setHeroVisible] = useState(true)
  const [kbOpen, setKbOpen] = useState(false)
  const [langGate, setLangGate] = useState(() => location.pathname !== '/button-options' && !localStorage.getItem('balaji-lang') && !new URLSearchParams(location.search).get('lang'))
  useEffect(() => { localStorage.setItem('balaji-lang', lang); document.documentElement.lang = lang }, [lang])
  useEffect(() => { const on = () => setPage(pageOf()); addEventListener('popstate', on); return () => removeEventListener('popstate', on) }, [])
  useEffect(() => { document.title = page === 'button-options' ? 'Button Options — Balaji Homefoods and Caterers' : `${t(page, lang)} — Balaji Homefoods and Caterers` }, [page, lang])
  useEffect(() => { scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }) }, [page])
  useEffect(() => {
    const lock = menu || cartOpen || langGate
    document.documentElement.style.overflow = lock ? 'hidden' : ''
    document.body.style.overflow = lock ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = ''; document.body.style.overflow = '' }
  }, [menu, cartOpen, langGate])
  useMotion(page)
  useEffect(() => {
    const el = document.querySelector('[data-hero-actions]')
    if (!el) { setHeroVisible(false); return }
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0.15 })
    io.observe(el); return () => io.disconnect()
  }, [page])
  useEffect(() => {
    const vv = window.visualViewport; if (!vv) return
    const base = vv.height
    const on = () => setKbOpen(vv.height < base - 140)
    vv.addEventListener('resize', on); return () => vv.removeEventListener('resize', on)
  }, [])
  const go = (p: Page, cat?: Cat) => { if (cat) setCatFilter(cat); history.pushState({}, '', pathOf(p)); setPage(p); setMenu(false) }
  const cartItems = Object.entries(cart).map(([name, qty]) => ({ product: PRODUCTS.find(p => p.name === name)!, qty })).filter(i => i.product && i.qty > 0)
  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0)
  const add = (p: Product, d = 1) => setCart(c => ({ ...c, [p.name]: Math.max(0, (c[p.name] || 0) + d) }))
  const ctx: Ctx = { lang, go, add, cart }
  const orderMsg = `Hello Balaji Homefoods, I would like to order:\n${cartItems.map(i => `• ${i.product.name}${i.product.limited ? ' (limited)' : ''} × ${i.qty} — ${i.product.priceOnWhatsApp ? 'cost on WhatsApp' : `${inr(i.product.price)}${i.product.perKg ? '/kg' : ''}`}`).join('\n')}${cartItems.some(i => i.product.cat === 'rice') ? '\nRice items: hot boxes, needed time (order 2 hours before):' : ''}\nPlease confirm pack size, shipping charges and the final total.\nName:\nDelivery address:`

  return (
    <div className="min-h-screen bg-[#FCF7ED] text-[#2C1712]">

      {langGate && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[#FCF7ED] px-5" role="dialog" aria-label="Choose your language">
          <div className="w-full max-w-[440px] text-center">
            <span className="flex justify-center"><LogoMark lang={lang} height={132} /></span><p className="mt-2 font-display text-[19px] text-[#501B17]">{tr(lang,'Authentic Indian Cuisine')}</p><p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#70594A]">{tr(lang,'Andhra Home Foods')}</p>
            <h2 className="font-display mt-2 text-[34px] text-[#501B17]">Choose your language</h2>
            <p className="mt-2 text-[15.5px] text-[#70594A]">మీ భాష ఎంచుకోండి · ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ</p>
            <div className="mt-7 grid gap-3">
              {([['en','English'],['te','తెలుగు'],['kn','ಕನ್ನಡ']] as [Lang,string][]).map(([l,label]) => (
                <button key={l} onClick={() => { setLang(l); setLangGate(false) }} className="btn btn-dark btn-full">{label}</button>
              ))}
            </div>
            <p className="mt-5 text-[13px] font-medium text-[#70594A]">{tr(lang,'Quality · Trusted · Hygiene · Open 24/7')}</p>
          </div>
        </div>
      )}
      <header className="fixed inset-x-0 top-0 z-50 transition-all duration-[220ms] border-b border-[#DFD1BC] bg-[#FCF7ED]/95 backdrop-blur-md">
        <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-between gap-2 px-3 border-b border-[#DFD1BC]/70 bg-[#F3E8D5]/70 min-[400px]:px-5 lg:px-10"><span className="min-w-0 truncate text-[9px] font-bold uppercase tracking-[0.12em] text-[#B64B2D] min-[400px]:text-[10px] md:text-[11px] md:tracking-[0.16em]">{tr(lang,'Authentic Indian Cuisine · Andhra Home Foods')}</span><div className="flex shrink-0 items-center rounded-full border border-[#DFD1BC] bg-[#FFFCF6] p-0.5" role="group" aria-label="Language / భాష / ಭಾಷೆ">{([['en','English'],['te','తెలుగు'],['kn','ಕನ್ನಡ']] as [Lang,string][]).map(([l,label]) => <button key={l} onClick={() => setLang(l)} aria-pressed={lang===l} className={`rounded-full px-2 py-1 text-[12px] font-bold leading-none min-[400px]:px-2.5 min-[400px]:text-[13px] ${lang===l?'bg-[#501B17] text-[#FFFCF6]':'text-[#70594A]'}`}>{label}</button>)}</div></div>
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-2 px-4 min-[400px]:px-5 lg:h-20 lg:gap-3 lg:px-10">
          <button onClick={() => go('home')} className="flex min-w-0 flex-col items-start justify-center text-left" aria-label="Balaji Homefoods and Caterers — Authentic Indian Cuisine, Andhra Home Foods — home">
            <LogoMark lang={lang} responsive />
          </button>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label={tr(lang,'Main')}>
            {NAV.map(p => (
              <button key={p} onClick={() => go(p)} className={`relative py-2 text-[15px] font-medium ${page === p ? 'text-[#501B17]' : 'text-[#70594A] hover:text-[#501B17]'}`}>
                {t(p, lang)}
                <span className={`absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#B64B2D] transition-opacity ${page === p ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => setCartOpen(true)} className="icon-btn relative text-[#501B17] hover:bg-[#F3E8D5]" aria-label={t('yourOrder', lang)}>
              <ShoppingBag size={21} />
              {cartCount > 0 && <span key={cartCount} className="cart-pop absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#B64B2D] px-1 text-[11px] font-bold text-white">{cartCount}</span>}
            </button>
            <a href={WA_ORDER} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm hidden lg:inline-flex"><MessageCircle size={17} /> WhatsApp</a>
            <button onClick={() => setMenu(true)} className="icon-btn text-[#501B17] hover:bg-[#F3E8D5] lg:hidden" aria-label={tr(lang,'Open menu')}><Menu size={22} /></button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#501B17] text-[#FCF7ED]">
          <div className="flex items-start justify-between gap-4 px-6 pt-6">
            <div><LogoMark lang={lang} dark height={96} /><p className="mt-3 font-display text-[22px] leading-tight text-[#FCF7ED]">{tr(lang,'Authentic Indian Cuisine')}</p><p className="mt-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#DCA43B]">{tr(lang,'Andhra Home Foods')}</p></div>
            <button onClick={() => setMenu(false)} className="menu-close" aria-label={tr(lang,'Close menu')}><X size={24} strokeWidth={2.4} /></button>
          </div>
          <nav className="flex flex-col px-7 pt-9" aria-label={tr(lang,'Mobile')}>
            {NAV.map((p, i) => (
              <button key={p} onClick={() => go(p)} className={`flex items-baseline gap-4 border-b border-[#DCA43B]/25 py-[18px] text-left font-display text-[38px] leading-none ${page === p ? 'text-[#DCA43B]' : ''}`}><span className="font-sans text-[12px] font-bold tracking-[0.18em] text-[#DCA43B]">0{i + 1}</span>{t(p, lang)}</button>
            ))}
          </nav>
          <div className="mt-auto px-7 pb-10 pt-10">
            <div className="mb-6 flex gap-6 text-[16px] font-semibold">
              {(['en', 'te', 'kn'] as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} className={lang === l ? 'text-[#DCA43B] underline decoration-2 underline-offset-4' : 'text-[#FCF7ED]/65'}>{l === 'en' ? 'English' : l === 'te' ? 'తెలుగు' : 'ಕನ್ನಡ'}</button>)}
            </div>
            <a href={WA_ORDER} target="_blank" rel="noreferrer" className="btn btn-wa btn-full"><MessageCircle size={18} /> {t('orderWa', lang)}</a>
            <p className="mt-5 text-[13.5px] font-medium text-[#FCF7ED]/65">{tr(lang,'Open 24/7')} · {tr(lang,'FSSAI Lic. No.')} {FSSAI} · {PHONE}</p>
          </div>
        </div>
      )}

      <main>
        {page === 'home' && <Home {...ctx} />}
        {page === 'about' && <About {...ctx} />}
        {page === 'products' && <Products {...ctx} catFilter={catFilter} setCatFilter={setCatFilter} openCart={() => setCartOpen(true)} />}
        {page === 'caterers' && <Caterers {...ctx} />}
        {page === 'testimonials' && <FeedbackPage {...ctx} />}
        {page === 'contact' && <Contact {...ctx} />}
        {page === 'button-options' && <ButtonOptions />}
      </main>

      <footer className="bg-[#2C1712] text-[#F3E8D5]">
        <div className="relative mx-auto grid max-w-[1280px] gap-6 px-5 py-10 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:gap-10 lg:px-10 lg:py-16">
          <ChilliLeaf className="pointer-events-none absolute right-5 top-6 h-16 w-20 text-[#DCA43B] opacity-[0.14]" />
          <div>
            <LogoMark lang={lang} dark height={112} /><p className="mt-4 font-display text-[26px] leading-tight text-[#FFFCF6]">{tr(lang,'Authentic Indian Cuisine')}</p><p className="mt-1 text-[12px] font-bold uppercase tracking-[0.24em] text-[#DCA43B]">{tr(lang,'Andhra Home Foods')}</p>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[#F3E8D5]/85">{tr(lang,'Quality, trusted sweets, hot items, pickles and podies with Andhra taste, and catering for functions. Order by phone or WhatsApp — open 24/7.')}</p>
            <p className="mt-4 text-sm font-semibold">{tr(lang,'FSSAI Lic. No.')} {FSSAI}</p>
            <a href={waLink('Hello Balaji Homefoods, my feedback: ')} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[15.5px] font-semibold text-[#DCA43B] hover:text-[#FFFCF6]">{tr(lang,'Tried our food? Share feedback')} <ArrowRight size={16} /></a>
          </div>
          <nav aria-label={tr(lang,'Footer')}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.10em] text-[#DCA43B]">{tr(lang,'Pages')}</p>
            <ul className="mt-4 space-y-2.5 text-[16.5px] font-medium">{NAV.map(p => <li key={p}><button onClick={() => go(p)} className="hover:text-[#FFFCF6]">{t(p, lang)}</button></li>)}</ul>
          </nav>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.10em] text-[#DCA43B]">{tr(lang,'Order')}</p>
            <ul className="mt-4 space-y-3 text-[16px] font-medium">
              <li><a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-3 hover:text-[#FFFCF6]"><Phone size={16} className="text-[#DCA43B]" /> +91 83103 39167</a></li>
              <li><a href={WA_ORDER} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-[#FFFCF6]"><MessageCircle size={16} className="text-[#DCA43B]" /> {tr(lang,'WhatsApp order')}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex items-start gap-3 break-all hover:text-[#FFFCF6]"><Mail size={16} className="mt-1 shrink-0 text-[#DCA43B]" /> {EMAIL}</a></li>
              <li><a href={MAPS} target="_blank" rel="noreferrer" className="inline-flex items-start gap-3 hover:text-[#FFFCF6]"><MapPin size={16} className="mt-1 shrink-0 text-[#DCA43B]" /> {ADDRESS}</a></li>
              <li><a href={`https://www.instagram.com/${INSTA}/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-[#FFFCF6]"><Instagram size={16} className="text-[#DCA43B]" /> @{INSTA}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden>BALAJI</div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-[13px] text-[#F3E8D5]/65 lg:px-10">
            <span>{tr(lang,'Food images are for illustration only. Photos: Pexels & Wikimedia Commons (CC).')}</span>
            <a href="https://www.staffarc.in/" target="_blank" rel="noreferrer" className="font-semibold text-[#F3E8D5]">{tr(lang,'Made with ❤️ by')} <span className="text-[#E8873A]">StaffArc</span></a>
          </div>
        </div>
      </footer>

      {cartCount > 0 && page !== 'products' && !kbOpen && (
        <button onClick={() => setCartOpen(true)} className="btn btn-dark fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100vw-24px)] max-w-[430px] -translate-x-1/2 lg:w-auto lg:whitespace-nowrap shadow-[0_16px_36px_-14px_rgba(44,23,18,.65)] lg:bottom-6">
          <ShoppingBag size={18} /> {cartCount} {tr(lang, cartCount === 1 ? 'item' : 'items')} {tr(lang,'selected · Review order')} <ArrowRight size={17} className="btn-arrow" />
        </button>
      )}
      <div aria-hidden={heroVisible || cartCount > 0 || kbOpen} className={`fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-[560px] grid-cols-2 gap-2 transition-all duration-300 lg:hidden ${heroVisible || cartCount > 0 || kbOpen || page === 'button-options' ? 'pointer-events-none translate-y-24 opacity-0' : ''}`}>
        <a href={`tel:+91${PHONE}`} className="btn btn-ghost !bg-[#FFFCF6]"><Phone size={17} /> {t('callNow', lang)}</a>
        <a href={WA_ORDER} target="_blank" rel="noreferrer" className="btn btn-wa"><MessageCircle size={17} /> WhatsApp</a>
      </div>
      <div className="h-[84px] lg:hidden" />

      {cartOpen && (
        <div className="fixed inset-0 z-[65] bg-[#2C1712]/70" onClick={() => setCartOpen(false)}>
          <aside className="absolute right-0 top-0 flex h-full w-[min(430px,94vw)] flex-col bg-[#FFFCF6]" onClick={e => e.stopPropagation()} aria-label={t('yourOrder', lang)}>
            <div className="flex items-center justify-between border-b border-[#DFD1BC] px-6 py-5">
              <h2 className="font-display text-[28px] text-[#501B17]">{t('yourOrder', lang)}</h2>
              <button onClick={() => setCartOpen(false)} aria-label={tr(lang,'Close')} className="icon-btn border border-[#DFD1BC] text-[#501B17]"><X size={19} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-2">
              {cartItems.length === 0 ? <p className="py-8 text-[16.5px] leading-relaxed text-[#70594A]">{tr(lang,'Nothing added yet.')}<br />{tr(lang,'Pick items from the menu.')}</p> :
                cartItems.map(({ product, qty }) => (
                  <div key={product.name} className="flex min-h-16 items-center gap-3 border-b border-[#DFD1BC] py-3">
                    <div className="min-w-0 flex-1"><p className="font-semibold leading-tight">{tr(lang,product.name)}{product.limited && <span className="limited-badge">{tr(lang,'Limited')}</span>}</p><p className="tnum text-sm text-[#70594A]">{product.priceOnWhatsApp ? tr(lang,'Cost on WhatsApp') : `${inr(product.price)}${product.perKg ? ' / kg' : ''}`}</p></div>
                    <Qty qty={qty} onMinus={() => add(product, -1)} onPlus={() => add(product)} name={product.name} />
                  </div>
                ))}
            </div>
            <div className="border-t border-[#DFD1BC] px-6 py-6">
              <p className="text-[15px] leading-relaxed text-[#70594A]">{tr(lang,'Pack size for items not marked /kg, shipping charges and the final total are confirmed on WhatsApp before dispatch.')}</p>
              <a href={cartItems.length ? waLink(orderMsg) : undefined} target="_blank" rel="noreferrer" aria-disabled={!cartItems.length}
                className={`btn btn-full mt-5 ${cartItems.length ? 'btn-wa' : 'pointer-events-none bg-[#70594A]/40 text-white'}`}>
                <MessageCircle size={19} /> {t('sendOrder', lang)}</a>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

/* Button samples for Varun approval — /button-options only.
   Nothing here changes site-wide buttons until he picks A, B or C. */
function ButtonOptions() {
  const options = [
    { id: 'a', letter: 'A', name: 'Brass Temple Arch', desc: 'Arch-shaped ends like the hero photo frame, double gold line and muggu dots. Most traditional, matches the logo.' },
    { id: 'b', letter: 'B', name: 'Banana Leaf', desc: 'Leaf-shaped corners with a centre vein line. Fresh, soft and food-like — different from every other site.' },
    { id: 'c', letter: 'C', name: 'Movie Board Plaque', desc: 'Cut-corner brass plaque like the hanging offer board, with eyelet dots. Bold and premium.' },
  ] as const
  return (
    <section className="mx-auto max-w-[1180px] px-4 pb-20 pt-[132px] min-[400px]:px-5 lg:px-10 lg:pt-[150px]">
      <Label>For approval only</Label>
      <h1 className="font-display mt-3 text-[38px] leading-[1.05] text-[#501B17] sm:text-[52px]">Button options — pick A, B or C</h1>
      <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-[#70594A]">Three new button styles, shown with the real labels used on the site. Nothing on the live pages changes until you approve one. Reply <strong className="text-[#501B17]">A</strong>, <strong className="text-[#501B17]">B</strong> or <strong className="text-[#501B17]">C</strong> and that style goes everywhere — hero, WhatsApp, call, Add and menu chips.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {options.map(o => (
          <article key={o.id} className="overflow-hidden rounded-[22px] border border-[#DFD1BC] bg-[#FFFCF6] shadow-[0_24px_48px_-34px_rgba(80,27,23,.55)]">
            <div className="flex items-center gap-4 border-b border-[#DFD1BC] bg-[#F7EBD3] px-6 py-5">
              <span className="font-display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#501B17] text-[22px] text-[#DCA43B]">{o.letter}</span>
              <div><h2 className="font-display text-[23px] leading-tight text-[#501B17]">{o.name}</h2><p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#B64B2D]">Option {o.letter}</p></div>
            </div>
            <div className="grid gap-3 px-6 py-6">
              <button type="button" className={`bopt bopt-${o.id} bopt-primary`}>Explore the menu <ArrowRight size={17} className="bopt-arrow" /></button>
              <button type="button" className={`bopt bopt-${o.id} bopt-wa`}><MessageCircle size={17} /> Order on WhatsApp</button>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" className={`bopt bopt-${o.id} bopt-ghost`}><Phone size={16} /> Call Now</button>
                <button type="button" className={`bopt bopt-${o.id} bopt-gold`}>Full menu</button>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2.5">
                <button type="button" className={`bopt-chip bopt-${o.id} bopt-chip-active`}>Sweets</button>
                <button type="button" className={`bopt-chip bopt-${o.id}`}>Pickles</button>
                <button type="button" className={`bopt-add bopt-${o.id}`}><Plus size={15} /> Add</button>
              </div>
            </div>
            <div className="grid gap-3 bg-[#501B17] px-6 py-6">
              <button type="button" className={`bopt bopt-${o.id} bopt-gold`}>Order for Sankranti</button>
              <button type="button" className={`bopt bopt-${o.id} bopt-light`}>Ask about catering</button>
            </div>
            <p className="px-6 py-5 text-[15px] leading-relaxed text-[#70594A]">{o.desc}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-[16px] font-semibold text-[#501B17]">Reply A, B or C — after your approval only, I will apply it to all buttons.</p>
    </section>
  )
}

function Qty({ qty, onMinus, onPlus, name, lang='en' as Lang }: { qty: number; onMinus: () => void; onPlus: () => void; name: string; lang?: Lang }) {
  return (
    <span className="qty">
      <button onClick={onMinus} aria-label={`${tr(lang,'Remove one')} ${tr(lang,name)}`}><Minus size={15} /></button>
      <span className="tnum w-7 text-center text-[15px] font-semibold">{qty}</span>
      <button onClick={onPlus} aria-label={`${tr(lang,'Add one')} ${tr(lang,name)}`}><Plus size={15} /></button>
    </span>
  )
}

function MenuRow({ p, add, cart, lang, dark = false, className = '' }: { p: Product; add: Ctx['add']; cart: Ctx['cart']; lang: Lang; dark?: boolean; className?: string }) {
  const qty = cart[p.name] || 0
  return (
    <div data-reveal className={`menu-row grid min-h-[60px] items-center gap-2 py-2 min-[360px]:gap-3 ${dark ? 'text-[#FCF7ED]' : 'text-[#2C1712]'} ${className}`}>
      <span className="flex min-w-0 items-center gap-2.5 text-[14px] font-medium leading-snug min-[360px]:text-[16.5px]">
        <span className="min-w-0">{tr(lang,p.name)}{p.star && <span className="ml-2 inline-flex translate-y-[-1px] items-center gap-1 rounded-full bg-[#DCA43B] px-2 py-0.5 align-middle text-[10.5px] font-bold uppercase tracking-wide text-[#2C1712]"><Star size={11} fill="currentColor" /> {tr(lang,'Star item')}</span>}{p.seasonal && <span className="seasonal-badge">{tr(lang,'Seasonal only')}</span>}{p.limited && <span className="limited-badge">{tr(lang,'Limited')}</span>}</span>
        <span className="ledger-dots hidden min-[360px]:block" aria-hidden />
      </span>
      <span className={`tnum font-semibold ${p.priceOnWhatsApp ? 'max-w-[86px] whitespace-normal text-right text-[13px] leading-tight min-[430px]:max-w-none min-[430px]:whitespace-nowrap min-[430px]:text-[14.5px]' : 'whitespace-nowrap text-[15px] min-[360px]:text-[17px]'} ${dark ? 'text-[#DCA43B]' : 'text-[#501B17]'}`}>{p.priceOnWhatsApp ? tr(lang,'Cost on WhatsApp') : <>{inr(p.price)}{p.perKg && <span className={`text-[12.5px] font-semibold ${dark ? 'text-[#FCF7ED]/70' : 'text-[#70594A]'}`}>/kg</span>}</>}</span>
      <span className="min-w-0">
        {qty === 0
          ? <button onClick={() => add(p)} className={`add-btn ${dark ? 'add-btn-dark' : ''}`} aria-label={`${tr(lang,'Add')} ${tr(lang,p.name)}`}><Plus size={15} /> {tr(lang,'Add')}</button>
          : <Qty qty={qty} onMinus={() => add(p, -1)} onPlus={() => add(p)} name={p.name} />}
      </span>
    </div>
  )
}


type Tri = Record<Lang, string>
const CAT_INFO: Record<Cat, { desc: Tri; use: Tri; tip: Tri }> = {
  sweets: {
    desc: { en: 'Nineteen traditional sweets — bondhi laddu, arisilu, madatha kaja, chikki, sonniunda and kova items. Prices from ₹400; bondhi laddu and gavvalu are ₹400/kg, kaju katli ₹1,000, kaju chikki ₹1,200, special arisilu made with pure ghee ₹700.', te: '19 రకాల సాంప్రదాయ తీపి పదార్థాలు — బొంది లడ్డు, అరిసిలు, మడత కాజా, చిక్కీ, సొన్ని ఉండ, కోవా వంటకాలు. ధరలు ₹400 నుండి.', kn: '19 ಬಗೆಯ ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿಗಳು — ಬೋಂದಿ ಲಡ್ಡು, ಅರಿಸಿಲು, ಮಡತ ಕಾಜಾ, ಚಿಕ್ಕಿ, ಸೊನ್ನಿ ಉಂಡೆ, ಕೋವಾ ತಿಂಡಿಗಳು. ಬೆಲೆ ₹400 ರಿಂದ.' },
    use: { en: 'For festivals, pooja, guests at home, gifting to family, and carrying while travelling.', te: 'పండుగలు, పూజ, ఇంటికి వచ్చే అతిథులు, బహుమతులు, ప్రయాణానికి.', kn: 'ಹಬ್ಬ, ಪೂಜೆ, ಮನೆಗೆ ಬರುವ ಅತಿಥಿಗಳು, ಉಡುಗೊರೆ, ಪ್ರಯಾಣಕ್ಕೆ.' },
    tip: { en: 'Keep in a clean, dry, airtight box away from moisture. Serve at room temperature.', te: 'పొడి, గాలి చొరని డబ్బాలో ఉంచండి. గది ఉష్ణోగ్రత వద్ద వడ్డించండి.', kn: 'ಒಣ, ಗಾಳಿ ಬಾರದ ಡಬ್ಬಿಯಲ್ಲಿ ಇಡಿ. ಕೋಣೆಯ ಉಷ್ಣತೆಯಲ್ಲಿ ಬಡಿಸಿ.' },
  },
  hots: {
    desc: { en: 'Eight savoury hot items, all ₹400 — chakkalu in three styles, karaposa, kara boondi, palli pakodi and ribbon pakodi.', te: '8 రకాల కారం పదార్థాలు, అన్నీ ₹400 — మూడు రకాల చక్కలు, కారపూస, కారా బూందీ, పల్లి పకోడీ, రిబ్బన్ పకోడీ.', kn: '8 ಬಗೆಯ ಖಾರ ತಿಂಡಿಗಳು, ಎಲ್ಲವೂ ₹400 — ಮೂರು ಬಗೆಯ ಚಕ್ಕಲು, ಕಾರಪೂಸ, ಕಾರಾ ಬೂಂದಿ, ಕಡಲೆಕಾಯಿ ಪಕೋಡಿ, ರಿಬ್ಬನ್ ಪಕೋಡಿ.' },
    use: { en: 'For evening tea, tiffin time, train and bus journeys, and snacks when guests drop in.', te: 'సాయంత్రం టీ, టిఫిన్ సమయం, రైలు/బస్సు ప్రయాణం, అతిథుల కోసం.', kn: 'ಸಂಜೆ ಚಹಾ, ತಿಂಡಿ ಸಮಯ, ರೈಲು/ಬಸ್ ಪ್ರಯಾಣ, ಅತಿಥಿಗಳಿಗಾಗಿ.' },
    tip: { en: 'Store airtight so they stay crisp. If they soften, warm briefly in a dry pan and cool before serving.', te: 'గాలి చొరని డబ్బాలో ఉంచితే గరగరలాడతాయి. మెత్తబడితే పొడి బాణలిలో కొద్దిగా వేడి చేయండి.', kn: 'ಗಾಳಿ ಬಾರದ ಡಬ್ಬಿಯಲ್ಲಿ ಇಟ್ಟರೆ ಗರಿಗರಿಯಾಗಿರುತ್ತವೆ. ಮೆತ್ತಗಾದರೆ ಒಣ ಬಾಣಲೆಯಲ್ಲಿ ಸ್ವಲ್ಪ ಬಿಸಿ ಮಾಡಿ.' },
  },
  pickles: {
    desc: { en: 'Twelve Andhra pickles — chicken (₹1,200/kg), mango, allam (ginger), gongura, lemon, pandu morapakayi, tomato, vangakayi (brinjal) and usirikayi (amla), the rest ₹500.', te: '12 రకాల ఆంధ్ర ఊరగాయలు — చికెన్ (₹1,200/కిలో), మామిడి, అల్లం, గోంగూర, నిమ్మ, పండు మిరపకాయ, టమాటా, వంకాయ, ఉసిరికాయ, మిగతావి ₹500.', kn: '12 ಬಗೆಯ ಆಂಧ್ರ ಉಪ್ಪಿನಕಾಯಿ — ಚಿಕನ್ (₹1,200/ಕೆಜಿ), ಮಾವಿನಕಾಯಿ, ಶುಂಠಿ, ಗೋಂಗುರ, ನಿಂಬೆ, ಮೆಣಸಿನಕಾಯಿ, ಟೊಮ್ಯಾಟೊ, ಬದನೆ, ನೆಲ್ಲಿಕಾಯಿ, ಉಳಿದವು ₹500.' },
    use: { en: 'A spoonful with hot rice and ghee, curd rice, dosa or chapati can carry the whole meal.', te: 'వేడి అన్నం నెయ్యితో, పెరుగన్నం, దోస, చపాతీతో ఒక చెంచా చాలు.', kn: 'ಬಿಸಿ ಅನ್ನ ತುಪ್ಪದೊಂದಿಗೆ, ಮೊಸರನ್ನ, ದೋಸೆ, ಚಪಾತಿಯೊಂದಿಗೆ ಒಂದು ಚಮಚ ಸಾಕು.' },
    tip: { en: 'Always use a clean, dry spoon and close the lid tightly. Keep away from direct sunlight.', te: 'ఎప్పుడూ శుభ్రమైన పొడి చెంచా వాడండి, మూత గట్టిగా పెట్టండి.', kn: 'ಯಾವಾಗಲೂ ಸ್ವಚ್ಛ ಒಣ ಚಮಚ ಬಳಸಿ, ಮುಚ್ಚಳ ಗಟ್ಟಿಯಾಗಿ ಹಾಕಿ.' },
  },
  podies: {
    desc: { en: 'Nine karam podies at ₹750 — kobbari, nalla, karivepaku, kakarikayi, idli, avasa ginjala, munagaku, masala and kandi karam.', te: '9 రకాల కారం పొడులు ₹750 — కొబ్బరి, నల్ల, కరివేపాకు, కాకరకాయ, ఇడ్లీ, ఆవ గింజల, మునగాకు, మసాలా, కంది కారం.', kn: '9 ಬಗೆಯ ಕಾರ ಪುಡಿಗಳು ₹750 — ಕೊಬ್ಬರಿ, ನಲ್ಲ, ಕರಿಬೇವು, ಹಾಗಲಕಾಯಿ, ಇಡ್ಲಿ, ಸಾಸಿವೆ, ನುಗ್ಗೇಕಾಯಿ ಎಲೆ, ಮಸಾಲೆ, ತೊಗರಿ ಕಾರ.' },
    use: { en: 'Mix with hot rice and a spoon of ghee or oil, or sprinkle over idli and dosa.', te: 'వేడి అన్నంలో నెయ్యి/నూనెతో కలపండి, లేదా ఇడ్లీ దోసపై చల్లండి.', kn: 'ಬಿಸಿ ಅನ್ನಕ್ಕೆ ತುಪ್ಪ/ಎಣ್ಣೆಯೊಂದಿಗೆ ಬೆರೆಸಿ, ಅಥವಾ ಇಡ್ಲಿ ದೋಸೆಯ ಮೇಲೆ ಹಾಕಿ.' },
    tip: { en: 'Keep the pack/box sealed and dry; use a dry spoon each time so the powder stays fresh.', te: 'పొడిని పొడిగా, మూత పెట్టి ఉంచండి; పొడి చెంచా వాడండి.', kn: 'ಪುಡಿಯನ್ನು ಒಣವಾಗಿ ಮುಚ್ಚಿ ಇಡಿ; ಒಣ ಚಮಚ ಬಳಸಿ.' },
  },
  rice: {
    desc: { en: 'Five rice items, all ₹500/kg — bagara rice, coconut rice, vegetable pulao, pulihora and fried rice. Served hot in hot boxes; please order 2 hours before.', te: '5 రకాల అన్నం వంటకాలు, అన్నీ ₹500/కిలో — బగారా అన్నం, కొబ్బరి అన్నం, కూరగాయల పులావ్, పులిహోర, ఫ్రైడ్ రైస్. హాట్ బాక్స్‌లలో వేడిగా; 2 గంటల ముందు ఆర్డర్ చేయండి.', kn: '5 ಬಗೆಯ ಅನ್ನದ ಖಾದ್ಯಗಳು, ಎಲ್ಲವೂ ₹500/ಕೆಜಿ — ಬಗಾರಾ ಅನ್ನ, ತೆಂಗಿನ ಅನ್ನ, ತರಕಾರಿ ಪುಲಾವ್, ಪುಳಿಹೋರ, ಫ್ರೈಡ್ ರೈಸ್. ಹಾಟ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಬಿಸಿಯಾಗಿ; 2 ಗಂಟೆ ಮೊದಲು ಆರ್ಡರ್ ಮಾಡಿ.' },
    use: { en: 'For lunch, functions, guests and family meals — order 2 hours before so it reaches you hot.', te: 'భోజనం, వేడుకలు, అతిథులు, కుటుంబ భోజనానికి — వేడిగా చేరడానికి 2 గంటల ముందు ఆర్డర్ చేయండి.', kn: 'ಊಟ, ಕಾರ್ಯಕ್ರಮ, ಅತಿಥಿ, ಕುಟುಂಬ ಊಟಕ್ಕೆ — ಬಿಸಿಯಾಗಿ ತಲುಪಲು 2 ಗಂಟೆ ಮೊದಲು ಆರ್ಡರ್ ಮಾಡಿ.' },
    tip: { en: 'Packed hot in hot boxes. Order at least 2 hours before you need it.', te: 'హాట్ బాక్స్‌లలో వేడిగా ప్యాక్ చేస్తాము. కావాల్సిన సమయానికి కనీసం 2 గంటల ముందు ఆర్డర్ చేయండి.', kn: 'ಹಾಟ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಬಿಸಿಯಾಗಿ ಪ್ಯಾಕ್ ಮಾಡುತ್ತೇವೆ. ಬೇಕಾದ ಸಮಯಕ್ಕೆ ಕನಿಷ್ಠ 2 ಗಂಟೆ ಮೊದಲು ಆರ್ಡರ್ ಮಾಡಿ.' },
  },
  handi: {
    desc: { en: 'Four chicken biryanis from the handi — Hyderabad chicken dum biryani, double masala chicken dum biryani, chicken fry piece biryani and chicken mughlai biryani. Cost will be told on WhatsApp.', te: 'హండి నుండి నాలుగు చికెన్ బిర్యానీలు — హైదరాబాద్ చికెన్ దమ్ బిర్యానీ, డబుల్ మసాలా చికెన్ దమ్ బిర్యానీ, చికెన్ ఫ్రై పీస్ బిర్యానీ, చికెన్ మొఘలాయ్ బిర్యానీ. ధర వాట్సాప్‌లో చెబుతాము.', kn: 'ಹಂಡಿಯಿಂದ ನಾಲ್ಕು ಚಿಕನ್ ಬಿರ್ಯಾನಿ — ಹೈದರಾಬಾದ್ ಚಿಕನ್ ದಮ್ ಬಿರ್ಯಾನಿ, ಡಬಲ್ ಮಸಾಲಾ ಚಿಕನ್ ದಮ್ ಬಿರ್ಯಾನಿ, ಚಿಕನ್ ಫ್ರೈ ಪೀಸ್ ಬಿರ್ಯಾನಿ, ಚಿಕನ್ ಮೊಘಲಾಯ್ ಬಿರ್ಯಾನಿ. ಬೆಲೆಯನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹೇಳುತ್ತೇವೆ.' },
    use: { en: 'For family meals, guests and functions. Message on WhatsApp for the cost and quantity details.', te: 'కుటుంబ భోజనం, అతిథులు, వేడుకల కోసం. ధర, పరిమాణం వివరాల కోసం వాట్సాప్‌లో సందేశం పంపండి.', kn: 'ಕುಟುಂಬ ಊಟ, ಅತಿಥಿ, ಕಾರ್ಯಕ್ರಮಗಳಿಗಾಗಿ. ಬೆಲೆ, ಪ್ರಮಾಣದ ವಿವರಕ್ಕಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.' },
    tip: { en: 'Add the biryani here and send the order on WhatsApp — we will tell you the cost there before confirming.', te: 'ఇక్కడ బిర్యానీ చేర్చి వాట్సాప్‌లో ఆర్డర్ పంపండి — నిర్ధారించే ముందు ధర అక్కడే చెబుతాము.', kn: 'ಇಲ್ಲಿ ಬಿರ್ಯಾನಿ ಸೇರಿಸಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ — ಖಚಿತಪಡಿಸುವ ಮೊದಲು ಬೆಲೆಯನ್ನು ಅಲ್ಲೇ ಹೇಳುತ್ತೇವೆ.' },
  },
  palle: {
    desc: { en: 'Village-style non-veg, made like home — ragi sangati with natu kodi pulusu, natu kodi pulusu, prawns fry, bommidailu pulusu and chapala pulusu. Prawns fry, bommidailu pulusu and chapala pulusu are limited items. Cost will be told on WhatsApp.', te: 'పల్లె తరహా నాన్-వెజ్, ఇంట్లో చేసినట్లు — రాగి సంగటి + నాటు కోడి పులుసు, నాటు కోడి పులుసు, రొయ్యల వేపుడు, బొమ్మిడాయిల పులుసు, చేపల పులుసు. రొయ్యల వేపుడు, బొమ్మిడాయిల పులుసు, చేపల పులుసు పరిమితంగా మాత్రమే. ధర వాట్సాప్‌లో చెబుతాము.', kn: 'ಹಳ್ಳಿ ಶೈಲಿಯ ನಾನ್-ವೆಜ್, ಮನೆಯಲ್ಲಿ ಮಾಡಿದಂತೆ — ರಾಗಿ ಸಂಗಟಿ + ನಾಟಿ ಕೋಳಿ ಪುಳಸು, ನಾಟಿ ಕೋಳಿ ಪುಳಸು, ಸೀಗಡಿ ಫ್ರೈ, ಬೊಮ್ಮಿಡಾಯಿಲ ಪುಳಸು, ಮೀನು ಪುಳಸು. ಸೀಗಡಿ ಫ್ರೈ, ಬೊಮ್ಮಿಡಾಯಿಲ ಪುಳಸು, ಮೀನು ಪುಳಸು ಸೀಮಿತ ಮಾತ್ರ. ಬೆಲೆಯನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹೇಳುತ್ತೇವೆ.' },
    use: { en: 'For a traditional village-style meal at home, guests and family gatherings. Message on WhatsApp for cost and availability.', te: 'ఇంట్లో పల్లె తరహా భోజనం, అతిథులు, కుటుంబ వేడుకల కోసం. ధర, లభ్యత కోసం వాట్సాప్‌లో సందేశం పంపండి.', kn: 'ಮನೆಯಲ್ಲಿ ಹಳ್ಳಿ ಶೈಲಿಯ ಊಟ, ಅತಿಥಿ, ಕುಟುಂಬ ಕಾರ್ಯಕ್ರಮಗಳಿಗಾಗಿ. ಬೆಲೆ, ಲಭ್ಯತೆಗಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.' },
    tip: { en: 'Limited items depend on the day’s catch and availability — please confirm on WhatsApp before ordering. We will tell you the cost there before confirming.', te: 'పరిమిత వస్తువులు ఆ రోజు లభ్యతపై ఆధారపడతాయి — ఆర్డర్ ముందు వాట్సాప్‌లో నిర్ధారించుకోండి. ధర అక్కడే చెబుతాము.', kn: 'ಸೀಮಿತ ವಸ್ತುಗಳು ಆ ದಿನದ ಲಭ್ಯತೆಯ ಮೇಲೆ ಅವಲಂಬಿತ — ಆರ್ಡರ್ ಮೊದಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ. ಬೆಲೆಯನ್ನು ಅಲ್ಲೇ ಹೇಳುತ್ತೇವೆ.' },
  },
}
const OCCASIONS: { h: Tri; b: Tri }[] = [
  { h: { en: 'Festivals & pooja', b: '' }, b: { en: 'Laddu, arisilu, kaja and chikki for the festival shelf and prasadam plates.', te: 'పండుగ, ప్రసాదం కోసం లడ్డు, అరిసిలు, కాజా, చిక్కీ.', kn: 'ಹಬ್ಬ, ಪ್ರಸಾದಕ್ಕಾಗಿ ಲಡ್ಡು, ಅರಿಸಿಲು, ಕಾಜಾ, ಚಿಕ್ಕಿ.' } },
  { h: { en: 'Tea time & travel', b: '' }, b: { en: 'Chakkalu, pakodi and boondi that travel well in a bag or tiffin box.', te: 'టీ సమయానికి, ప్రయాణానికి చక్కలు, పకోడీ, బూందీ.', kn: 'ಚಹಾ ಸಮಯಕ್ಕೆ, ಪ್ರಯಾಣಕ್ಕೆ ಚಕ್ಕಲು, ಪಕೋಡಿ, ಬೂಂದಿ.' } },
  { h: { en: 'Daily meals', b: '' }, b: { en: 'Pickles and karam podies for hot rice, curd rice, idli and dosa at home.', te: 'రోజువారీ భోజనానికి ఊరగాయలు, కారం పొడులు.', kn: 'ದೈನಂದಿನ ಊಟಕ್ಕೆ ಉಪ್ಪಿನಕಾಯಿ, ಕಾರ ಪುಡಿಗಳು.' } },
  { h: { en: 'Gifting & functions', b: '' }, b: { en: 'Sweets and hots to gift family, plus catering enquiry for gatherings.', te: 'బహుమతులకు తీపి, కారం; వేడుకలకు కేటరింగ్ విచారణ.', kn: 'ಉಡುಗೊರೆಗೆ ಸಿಹಿ, ಖಾರ; ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಕೇಟರಿಂಗ್ ವಿಚಾರಣೆ.' } },
] as any
function Occasions({ lang }: { lang: Lang }) {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-16 lg:px-10 lg:pb-[104px]">
      <div data-reveal><Label>{lang === 'te' ? 'ఎప్పుడు వాడాలి' : lang === 'kn' ? 'ಯಾವಾಗ ಬಳಸಬೇಕು' : 'When to order what'}</Label></div>
      <h2 data-reveal className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[54px]">{lang === 'te' ? 'ప్రతి సందర్భానికి ఇంటి రుచి.' : lang === 'kn' ? 'ಪ್ರತಿ ಸಂದರ್ಭಕ್ಕೂ ಮನೆಯ ರುಚಿ.' : 'Home taste, for every occasion.'}</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {OCCASIONS.map((o, i) => (
          <div key={i} data-reveal className="occasion-card">
            <p className="occasion-num" aria-hidden>0{i + 1}</p>
            <h3 className="font-display relative mt-2 text-[24px]">{tr(lang,o.h.en)}</h3>
            <p className="relative mt-2 text-[15.5px] leading-relaxed opacity-80">{o.b[lang]}</p>
          </div>
        ))}
      </div>
      <div data-reveal className="mt-6 rounded-2xl bg-[#F3E8D5]/70 p-6 lg:p-8">
        <h3 className="font-display text-[26px] text-[#501B17]">{lang === 'te' ? 'నిల్వ & వడ్డన చిట్కాలు' : lang === 'kn' ? 'ಸಂಗ್ರಹ & ಬಡಿಸುವ ಸಲಹೆ' : 'Storage & serving tips'}</h3>
        <ul className="mt-4 grid gap-3 text-[16px] leading-relaxed text-[#70594A] md:grid-cols-2">
          {CATS.map(c => <li key={c.id} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-[#21583D]" /><span><strong className="text-[#501B17]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}:</strong> {CAT_INFO[c.id].tip[lang]}</span></li>)}
        </ul>
        <p className="mt-4 text-[14.5px] text-[#70594A]">{lang === 'en' ? 'General home-storage guidance only. For anything specific to your order, ask on WhatsApp.' : lang === 'te' ? 'ఇది సాధారణ ఇంటి నిల్వ సూచన మాత్రమే. మీ ఆర్డర్ గురించి వాట్సాప్‌లో అడగండి.' : 'ಇದು ಸಾಮಾನ್ಯ ಮನೆ ಸಂಗ್ರಹ ಸಲಹೆ ಮಾತ್ರ. ನಿಮ್ಮ ಆರ್ಡರ್ ಬಗ್ಗೆ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ.'}</p>
      </div>
    </section>
  )
}
function CaterInfo({ lang }: { lang: Lang }) {
  const rows: [Tri, Tri][] = [
    [{ en: 'Occasions you can enquire for', te: 'వేడుకలు', kn: 'ಕಾರ್ಯಕ್ರಮಗಳು' }, { en: 'Family gatherings, birthdays, housewarmings, pooja and festival meals, office lunches and celebrations. Tell us the occasion in your enquiry.', te: 'కుటుంబ వేడుకలు, పుట్టినరోజులు, గృహప్రవేశం, పూజ, పండుగ భోజనం, ఆఫీస్ లంచ్.', kn: 'ಕುಟುಂಬ ಕಾರ್ಯಕ್ರಮ, ಹುಟ್ಟುಹಬ್ಬ, ಗೃಹಪ್ರವೇಶ, ಪೂಜೆ, ಹಬ್ಬದ ಊಟ, ಕಚೇರಿ ಊಟ.' }],
    [{ en: 'What to share', te: 'ఏమి చెప్పాలి', kn: 'ಏನು ಹೇಳಬೇಕು' }, { en: 'Event date and time, guest count, venue/area, veg or non-veg, dishes you have in mind, and whether sweets and hot items are needed.', te: 'తేదీ, సమయం, అతిథుల సంఖ్య, వేదిక, శాకాహారం/మాంసాహారం, కావాల్సిన వంటకాలు.', kn: 'ದಿನಾಂಕ, ಸಮಯ, ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ, ಸ್ಥಳ, ಸಸ್ಯಾಹಾರ/ಮಾಂಸಾಹಾರ, ಬೇಕಾದ ಖಾದ್ಯಗಳು.' }],
    [{ en: 'How menu & price are decided', te: 'మెనూ & ధర', kn: 'ಮೆನು & ಬೆಲೆ' }, { en: 'Discussed directly with you on WhatsApp or call, based on guests and dishes. No price is fixed here, and nothing is added later without your word.', te: 'అతిథులు, వంటకాల ఆధారంగా వాట్సాప్/కాల్‌లో నేరుగా చర్చిస్తాము.', kn: 'ಅತಿಥಿಗಳು, ಖಾದ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ವಾಟ್ಸಾಪ್/ಕರೆನಲ್ಲಿ ನೇರವಾಗಿ ಚರ್ಚಿಸುತ್ತೇವೆ.' }],
    [{ en: 'Sweets & hots for functions', te: 'వేడుకలకు తీపి & కారం', kn: 'ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಸಿಹಿ & ಖಾರ' }, { en: 'You can also enquire about menu items — laddu, arisilu, chakkalu, pakodi, pickles and podies — along with catering.', te: 'లడ్డు, అరిసిలు, చక్కలు, పకోడీ, ఊరగాయలు, పొడులు కూడా అడగవచ్చు.', kn: 'ಲಡ್ಡು, ಅರಿಸಿಲು, ಚಕ್ಕಲು, ಪಕೋಡಿ, ಉಪ್ಪಿನಕಾಯಿ, ಪುಡಿಗಳ ಬಗ್ಗೆಯೂ ಕೇಳಬಹುದು.' }],
  ]
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-16 lg:px-10 lg:pb-[104px]">
      <div data-reveal><Label>{lang === 'te' ? 'కేటరింగ్ సమాచారం' : lang === 'kn' ? 'ಕೇಟರಿಂಗ್ ಮಾಹಿತಿ' : 'Catering, in detail'}</Label></div>
      <h2 data-reveal className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[54px]">{lang === 'te' ? 'ముందుగా తెలుసుకోండి.' : lang === 'kn' ? 'ಮೊದಲು ತಿಳಿದುಕೊಳ್ಳಿ.' : 'Good to know before you enquire.'}</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {rows.map(([h, b], i) => (
          <div key={i} data-reveal className="rounded-2xl border border-[#DFD1BC] bg-[#FFFCF6] p-6 lg:p-7">
            <h3 className="font-display text-[25px] text-[#501B17]">{h[lang]}</h3>
            <p className="mt-2.5 text-[16px] leading-relaxed text-[#70594A]">{b[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


function MarigoldGarland({ className = '' }: { className?: string }) {
  const flowers = [0,1,2,3,4,5,6]
  const cols = ['#E8830C','#F2A007','#D95D0F','#F6B73C','#E8830C','#F2A007','#D95D0F']
  return (
    <svg viewBox="0 0 44 168" className={className} aria-hidden>
      <path d="M22 0 C14 42 30 84 22 126 C18 144 22 156 22 166" fill="none" stroke="#3E6B34" strokeWidth="2"/>
      {flowers.map(i => {
        const y = 14 + i * 22, x = 22 + (i % 2 ? 5 : -5)
        return (
          <g key={i}>
            <ellipse cx={x-13} cy={y+4} rx="8" ry="3.6" fill="#3E6B34" transform={`rotate(-32 ${x-13} ${y+4})`} />
            <ellipse cx={x+13} cy={y+4} rx="8" ry="3.6" fill="#4C7A3E" transform={`rotate(32 ${x+13} ${y+4})`} />
            {[0,60,120,180,240,300].map(a => (
              <circle key={a} cx={x + 6.4*Math.cos(a*Math.PI/180)} cy={y + 6.4*Math.sin(a*Math.PI/180)} r="5.2" fill={cols[i]} />
            ))}
            <circle cx={x} cy={y} r="4.6" fill="#F9CF5A" />
            <circle cx={x} cy={y} r="2" fill="#B64B2D" />
          </g>
        )
      })}
    </svg>
  )
}

function Offers({ lang }: { lang: Lang }) {
  const slides: { tag: Tri; title: Tri; body: Tri; highlight: Tri; price?: string; img: string; alt: Tri; bg: string; cta: Tri; msg: string }[] = [
    {
      tag: { en: 'Happy Sankranti', te: 'సంక్రాంతి శుభాకాంక్షలు', kn: 'ಸಂಕ್ರಾಂತಿ ಶುಭಾಶಯಗಳು' },
      title: { en: 'Sankranti Special', te: 'సంక్రాంతి ప్రత్యేకం', kn: 'ಸಂಕ್ರಾಂತಿ ವಿಶೇಷ' },
      body: { en: 'Celebrate Sankranti with Balaji — arisilu, boondi laddu, chakkalu and karapusa, quality and trusted for pooja, home and guests.', te: 'బాలాజీతో సంక్రాంతి జరుపుకోండి — అరిసిలు, బూందీ లడ్డు, చక్కలు, కారపూస, పూజకు, ఇంటికి, అతిథులకు నాణ్యత, నమ్మకం.', kn: 'ಬಾಲಾಜಿಯೊಂದಿಗೆ ಸಂಕ್ರಾಂತಿ ಆಚರಿಸಿ — ಅರಿಸಿಲು, ಬೂಂದಿ ಲಡ್ಡು, ಚಕ್ಕಲು, ಕಾರಪೂಸ, ಪೂಜೆಗೆ, ಮನೆಗೆ, ಅತಿಥಿಗಳಿಗೆ ಗುಣಮಟ್ಟ, ನಂಬಿಕೆ.' },
      highlight: { en: 'Arisilu ₹400 · Sp. Arisilu (Pure Ghee) ₹700 · Boondi Laddu ₹400/kg · Chakkalu ₹400 · Karapusa ₹400', te: 'అరిసిలు ₹400 · స్పె. అరిసిలు (స్వచ్ఛమైన నెయ్యి) ₹700 · బూందీ లడ్డు ₹400/కిలో · చక్కలు ₹400 · కారపూస ₹400', kn: 'ಅರಿಸಿಲು ₹400 · ಸ್ಪೆ. ಅರಿಸಿಲು (ಶುದ್ಧ ತುಪ್ಪ) ₹700 · ಬೂಂದಿ ಲಡ್ಡು ₹400/ಕೆಜಿ · ಚಕ್ಕಲು ₹400 · ಕಾರಪೂಸ ₹400' },
      img: '/media/food/sankranti-arisilu.jpg', alt: { en: 'Arisilu with sesame', te: 'నువ్వులతో అరిసిలు', kn: 'ಎಳ್ಳಿನೊಂದಿಗೆ ಅರಿಸಿಲು' }, bg: '#3D130F',
      cta: { en: 'Order for Sankranti', te: 'సంక్రాంతికి ఆర్డర్ చేయండి', kn: 'ಸಂಕ್ರಾಂತಿಗೆ ಆರ್ಡರ್ ಮಾಡಿ' },
      msg: 'Hello Balaji Homefoods, I would like to order for Sankranti.\nItems:\nName:\nDelivery address:',
    },
    {
      tag: { en: 'Festival special', te: 'పండుగ ప్రత్యేకం', kn: 'ಹಬ್ಬದ ವಿಶೇಷ' },
      title: { en: 'Special offers on festivals', te: 'పండుగలకు ప్రత్యేక ఆఫర్లు', kn: 'ಹಬ್ಬಗಳಿಗೆ ವಿಶೇಷ ಆಫರ್‌ಗಳು' },
      body: { en: 'We will introduce special offers on festivals — quality, trusted sweets and hots for your celebration. Ask us on WhatsApp what is running this festival.', te: 'పండుగలకు ప్రత్యేక ఆఫర్లు ప్రవేశపెడతాము — మీ వేడుకకు నాణ్యత, నమ్మకమైన తీపి, కారం. ఈ పండుగకు ఏ ఆఫర్ ఉందో వాట్సాప్‌లో అడగండి.', kn: 'ಹಬ್ಬಗಳಿಗೆ ವಿಶೇಷ ಆಫರ್‌ಗಳನ್ನು ಪರಿಚಯಿಸುತ್ತೇವೆ — ನಿಮ್ಮ ಸಂಭ್ರಮಕ್ಕೆ ಗುಣಮಟ್ಟ, ನಂಬಿಕೆಯ ಸಿಹಿ, ಖಾರ. ಈ ಹಬ್ಬಕ್ಕೆ ಯಾವ ಆಫರ್ ಇದೆ ಎಂದು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ.' },
      highlight: { en: 'Quality, trusted sweets and hots for every festival celebration', te: 'ప్రతి పండుగ వేడుకకు నాణ్యత, నమ్మకమైన తీపి, కారం', kn: 'ಪ್ರತಿ ಹಬ್ಬದ ಸಂಭ್ರಮಕ್ಕೆ ಗುಣಮಟ್ಟ, ನಂಬಿಕೆಯ ಸಿಹಿ, ಖಾರ' },
      img: '/media/food/boondi-laddu-v5.jpg', alt: { en: 'Boondi laddu with pistachio', te: 'పిస్తాతో బూందీ లడ్డు', kn: 'ಪಿಸ್ತಾದೊಂದಿಗೆ ಬೂಂದಿ ಲಡ್ಡು' }, bg: '#501B17',
      cta: { en: 'Ask on WhatsApp', te: 'వాట్సాప్‌లో అడగండి', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ' },
      msg: 'Hello Balaji Homefoods, please tell me the festival special offers.',
    },
    {
      tag: { en: 'Combo offer', te: 'కాంబో ఆఫర్', kn: 'ಕಾಂಬೋ ಆಫರ್' },
      title: { en: 'Any podi 1 kg + any pickle 1 kg', te: 'ఏ పొడి అయినా 1 కిలో + ఏ ఊరగాయ అయినా 1 కిలో', kn: 'ಯಾವುದೇ ಪುಡಿ 1 ಕೆಜಿ + ಯಾವುದೇ ಉಪ್ಪಿನಕಾಯಿ 1 ಕೆಜಿ' },
      body: { en: 'Choose any one karam podi (1 kg) and any one pickle (1 kg, except Chicken Pickle) together at one combo price. Quality, trusted home taste for hot rice and ghee.', te: 'ఏదైనా ఒక కారం పొడి (1 కిలో), ఏదైనా ఒక ఊరగాయ (1 కిలో, చికెన్ ఊరగాయ తప్ప) కలిపి ఒకే కాంబో ధరకు. వేడి అన్నం, నెయ్యికి నాణ్యత, నమ్మకమైన ఇంటి రుచి.', kn: 'ಯಾವುದೇ ಒಂದು ಕಾರ ಪುಡಿ (1 ಕೆಜಿ) ಮತ್ತು ಯಾವುದೇ ಒಂದು ಉಪ್ಪಿನಕಾಯಿ (1 ಕೆಜಿ, ಚಿಕನ್ ಉಪ್ಪಿನಕಾಯಿ ಹೊರತುಪಡಿಸಿ) ಒಟ್ಟಿಗೆ ಒಂದೇ ಕಾಂಬೋ ಬೆಲೆಗೆ. ಬಿಸಿ ಅನ್ನ, ತುಪ್ಪಕ್ಕೆ ಗುಣಮಟ್ಟ, ನಂಬಿಕೆಯ ಮನೆಯ ರುಚಿ.' },
      highlight: { en: 'Any karam podi 1 kg + any pickle 1 kg (except Chicken Pickle)', te: 'ఏ కారం పొడి అయినా 1 కిలో + ఏ ఊరగాయ అయినా 1 కిలో (చికెన్ ఊరగాయ తప్ప)', kn: 'ಯಾವುದೇ ಕಾರ ಪುಡಿ 1 ಕೆಜಿ + ಯಾವುದೇ ಉಪ್ಪಿನಕಾಯಿ 1 ಕೆಜಿ (ಚಿಕನ್ ಉಪ್ಪಿನಕಾಯಿ ಹೊರತುಪಡಿಸಿ)' },
      price: '₹1,199', img: '/media/food/podies.webp', alt: { en: 'Karam podi with dals and chillies', te: 'పప్పులు, మిరపకాయలతో కారం పొడి', kn: 'ಬೇಳೆ, ಮೆಣಸಿನಕಾಯಿಯೊಂದಿಗೆ ಕಾರ ಪುಡಿ' }, bg: '#21583D',
      cta: { en: 'Order combo on WhatsApp', te: 'వాట్సాప్‌లో కాంబో ఆర్డర్ చేయండి', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಾಂಬೋ ಆರ್ಡರ್ ಮಾಡಿ' },
      msg: 'Hello Balaji Homefoods, I would like the combo offer — any podi 1 kg + any pickle 1 kg (except Chicken Pickle) at ₹1,199.\nMy podi choice:\nMy pickle choice:\nName:\nDelivery address:',
    },
    {
      tag: { en: 'Combo offer', te: 'కాంబో ఆఫర్', kn: 'ಕಾಂಬೋ ಆಫರ್' },
      title: { en: 'Boondi Laddu + Kara Boondi', te: 'బూందీ లడ్డు + కారా బూందీ', kn: 'ಬೂಂದಿ ಲಡ್ಡು + ಕಾರಾ ಬೂಂದಿ' },
      body: { en: 'Sweet boondi laddu with spicy kara boondi together at one combo price — quality, trusted favourites for festivals and tea time. Pack size confirmed on WhatsApp.', te: 'తీపి బూందీ లడ్డు, కారం బూందీ కలిపి ఒకే కాంబో ధరకు — పండుగలు, టీ సమయానికి నాణ్యత, నమ్మకమైన ఇష్టాలు. ప్యాక్ సైజు వాట్సాప్‌లో నిర్ధారిస్తాము.', kn: 'ಸಿಹಿ ಬೂಂದಿ ಲಡ್ಡು, ಖಾರ ಬೂಂದಿ ಒಟ್ಟಿಗೆ ಒಂದೇ ಕಾಂಬೋ ಬೆಲೆಗೆ — ಹಬ್ಬ, ಚಹಾ ಸಮಯಕ್ಕೆ ಗುಣಮಟ್ಟ, ನಂಬಿಕೆಯ ಇಷ್ಟಗಳು. ಪ್ಯಾಕ್ ಗಾತ್ರ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುತ್ತೇವೆ.' },
      highlight: { en: 'Sweet laddu + spicy kara boondi — festival and tea-time favourites', te: 'తీపి లడ్డు + కారా బూందీ — పండుగ, టీ సమయ ఇష్టాలు', kn: 'ಸಿಹಿ ಲಡ್ಡು + ಖಾರ ಬೂಂದಿ — ಹಬ್ಬ, ಚಹಾ ಸಮಯದ ಇಷ್ಟಗಳು' },
      price: '₹750', img: '/media/food/boondi-laddu-v5.jpg', alt: { en: 'Boondi laddu', te: 'బూందీ లడ్డు', kn: 'ಬೂಂದಿ ಲಡ್ಡು' }, bg: '#7A3B12',
      cta: { en: 'Order combo on WhatsApp', te: 'వాట్సాప్‌లో కాంబో ఆర్డర్ చేయండి', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಾಂಬೋ ಆರ್ಡರ್ ಮಾಡಿ' },
      msg: 'Hello Balaji Homefoods, I would like the Boondi Laddu + Kara Boondi combo at ₹750.\nName:\nDelivery address:',
    },
  ]
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  useEffect(() => {
    if (paused || location.search.includes('static') || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI(v => (v + 1) % slides.length), 4500)
    return () => clearInterval(id)
  }, [paused, slides.length])
  const goTo = (n: number) => setI((n + slides.length) % slides.length)
  const brand: Tri = { en: 'Balaji Home Foods & Caterers', te: 'బాలాజీ హోమ్ ఫుడ్స్ & కేటరర్స్', kn: 'ಬಾಲಾಜಿ ಹೋಮ್ ಫುಡ್ಸ್ & ಕ್ಯಾಟರರ್ಸ್' }
  const highlightsLabel: Tri = { en: 'Offer Highlights', te: 'ఆఫర్ విశేషాలు', kn: 'ಆಫರ್ ವಿಶೇಷಗಳು' }
  return (
    <section aria-label={tr(lang,'Special offers')} className="mx-auto max-w-[1280px] px-3 pt-4 min-[430px]:px-5 lg:px-10 lg:pt-6"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="hanging-stage relative">
        <span className="hanging-rope left-[6%]" aria-hidden /><span className="hanging-rope right-[6%]" aria-hidden />
        <div className="hanging-board relative"
          onTouchStart={e => { touchX.current = e.touches[0].clientX }}
          onTouchEnd={e => { if (touchX.current === null) return; const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 42) goTo(i + (d < 0 ? 1 : -1)); touchX.current = null }}>
          <span className="hanging-eyelet left-[6%]" aria-hidden /><span className="hanging-eyelet right-[6%]" aria-hidden />
          <MarigoldGarland className="pointer-events-none absolute -left-1 top-1 z-20 h-[132px] w-[34px] min-[430px]:left-1 lg:h-[168px] lg:w-[44px]" />
          <MarigoldGarland className="pointer-events-none absolute -right-1 top-1 z-20 h-[132px] w-[34px] -scale-x-100 min-[430px]:right-1 lg:h-[168px] lg:w-[44px]" />
          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.61,.36,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
              {slides.map((sl, k) => (
                <article key={k} aria-hidden={k !== i} className="relative grid min-w-full text-[#FCF7ED] lg:grid-cols-[1.35fr_.85fr]" style={{ background: `linear-gradient(100deg, ${sl.bg} 30%, rgba(28,13,10,.92))` }}>
                  <img src={sl.img} alt="" aria-hidden width={900} height={700} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover opacity-[0.22] lg:w-[58%] lg:opacity-35 [mask-image:linear-gradient(90deg,transparent,black_55%)]" />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/25" aria-hidden />
                  <div className="relative px-9 pb-4 pt-7 text-center min-[430px]:px-12 lg:px-16 lg:pb-14 lg:pt-10 lg:text-left">
                    <p className="text-[13px] font-semibold tracking-[0.08em] text-[#F3E8D5]/95 lg:text-[16px]">{brand[lang]}</p>
                    <p className="mt-2 inline-block rounded-full border border-[#DCA43B]/70 bg-[#DCA43B]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B84E]">{sl.tag[lang]}</p>
                    <h2 className="font-display mx-auto mt-3 max-w-[620px] text-[clamp(30px,8.6vw,42px)] uppercase leading-[1.08] tracking-[0.01em] text-[#FFF6E3] [text-shadow:0_3px_0_rgba(0,0,0,.35)] lg:mx-0 lg:text-[62px]">{sl.title[lang]}</h2>
                    <p className="mx-auto mt-3 max-w-[560px] text-[15px] leading-relaxed text-[#FCF7ED]/90 lg:mx-0 lg:text-[16.5px]">{sl.body[lang]}</p>
                  </div>
                  <div className="relative flex flex-col items-center justify-center px-9 pb-16 pt-1 text-center min-[430px]:px-12 lg:items-start lg:px-10 lg:pb-14 lg:pt-10 lg:text-left">
                    <p className="font-display text-[19px] text-[#E8B84E] lg:text-[24px]">{highlightsLabel[lang]}</p>
                    <p className="mt-2 max-w-[400px] text-[15px] font-medium leading-relaxed text-[#FCF7ED]/95 lg:text-[16px]">{sl.highlight[lang]}</p>
                    {sl.price && <span className="tnum font-display mt-3 text-[44px] leading-none text-[#E8B84E] [text-shadow:0_3px_0_rgba(0,0,0,.35)] lg:text-[54px]">{sl.price}</span>}
                    <a href={waLink(sl.msg)} target="_blank" rel="noreferrer" tabIndex={k === i ? 0 : -1}
                      className="mt-5 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-gradient-to-b from-[#EFC25E] to-[#DCA43B] px-6 py-3 text-[15.5px] font-extrabold text-[#3D130F] shadow-[0_10px_24px_-8px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.6)] transition hover:brightness-105 active:scale-[0.98]">
                      <MessageCircle size={18} /> {sl.cta[lang]}
                    </a>
                    <a href={`tel:+91${PHONE}`} tabIndex={k === i ? 0 : -1} className="tnum mt-3 text-[14px] font-bold tracking-wide text-[#F3E8D5]/90 underline decoration-[#DCA43B]/60 underline-offset-4">Call: {PHONE}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <button onClick={() => goTo(i - 1)} aria-label={tr(lang,'Previous offer')} className="absolute bottom-4 left-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-[#FCF7ED]/50 bg-black/35 text-[#FCF7ED] backdrop-blur transition hover:bg-black/55"><ChevronLeft size={20} /></button>
          <button onClick={() => goTo(i + 1)} aria-label={tr(lang,'Next offer')} className="absolute bottom-4 right-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-[#FCF7ED]/50 bg-black/35 text-[#FCF7ED] backdrop-blur transition hover:bg-black/55"><ChevronRight size={20} /></button>
          <div className="absolute bottom-[26px] left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((_, k) => <button key={k} onClick={() => goTo(k)} aria-label={`${tr(lang,'Special offers')} ${k + 1}`} aria-current={k === i} className={`h-2.5 rounded-full transition-all ${k === i ? 'w-8 bg-[#DCA43B]' : 'w-2.5 bg-[#FCF7ED]/55'}`} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

function Kite({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 92" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M30 4 L52 30 L30 58 L8 30 Z" />
      <path d="M8 30 H52 M30 4 V58" />
      <path d="M30 58 C24 66 36 70 30 78 C26 83 32 86 30 90" />
      <path d="M24 68 l-6-3 M36 74 l6-3 M25 82 l-6-3" />
    </svg>
  )
}

function SankrantiBanner({ lang, add }: { lang: Lang; add: Ctx['add'] }) {
  const copy = {
    tag: { en: 'Happy Sankranti', te: 'సంక్రాంతి శుభాకాంక్షలు', kn: 'ಸಂಕ್ರಾಂತಿ ಶುಭಾಶಯಗಳು' },
    title: { en: 'Celebrate Sankranti with Balaji', te: 'బాలాజీతో సంక్రాంతి జరుపుకోండి', kn: 'ಬಾಲಾಜಿಯೊಂದಿಗೆ ಸಂಕ್ರಾಂತಿ ಆಚರಿಸಿ' },
    body: {
      en: 'Arisilu, boondi laddu, chakkalu and karapusa — quality, trusted festive favourites for your home, pooja and guests.',
      te: 'అరిసిలు, బూందీ లడ్డు, చక్కలు, కారపూస — మీ ఇంటికి, పూజకు, అతిథులకు నాణ్యత, నమ్మకమైన పండుగ ఇష్టాలు.',
      kn: 'ಅರಿಸಿಲು, ಬೂಂದಿ ಲಡ್ಡು, ಚಕ್ಕಲು, ಕಾರಪೂಸ — ನಿಮ್ಮ ಮನೆಗೆ, ಪೂಜೆಗೆ, ಅತಿಥಿಗಳಿಗೆ ಗುಣಮಟ್ಟ, ನಂಬಿಕೆಯ ಹಬ್ಬದ ಇಷ್ಟಗಳು.',
    },
    tap: { en: 'Tap an item to add it to your order', te: 'ఆర్డర్‌కు చేర్చడానికి వస్తువును నొక్కండి', kn: 'ಆರ್ಡರ್‌ಗೆ ಸೇರಿಸಲು ವಸ್ತುವನ್ನು ಒತ್ತಿ' },
    cta: { en: 'Order for Sankranti on WhatsApp', te: 'సంక్రాంతి కోసం వాట్సాప్‌లో ఆర్డర్ చేయండి', kn: 'ಸಂಕ್ರಾಂತಿಗಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ' },
    arisiluAlt: { en: 'Arisilu with sesame, a Sankranti sweet', te: 'నువ్వులతో అరిసిలు, సంక్రాంతి తీపి', kn: 'ಎಳ್ಳಿನೊಂದಿಗೆ ಅರಿಸಿಲು, ಸಂಕ್ರಾಂತಿ ಸಿಹಿ' },
  }
  const items = ['Arisilu', 'Sp. Arisilu (Pure Ghee)', 'Bondhi Laddu', 'Chethi Chakkalu', 'Karaposa']
    .map(n => PRODUCTS.find(p => p.name === n)!).filter(Boolean)
  const label = (n: string) => n === 'Bondhi Laddu' ? 'Boondi Laddu' : n === 'Chethi Chakkalu' ? 'Chakkalu' : n === 'Karaposa' ? 'Karapusa' : n
  const msg = 'Hello Balaji Homefoods, I would like to order for Sankranti.\nItems:\nName:\nDelivery address:'
  return (
    <div data-hero-fade className="relative mx-auto max-w-[1280px] px-5 pt-6 lg:px-10 lg:pt-9">
      <article aria-label={copy.title[lang]} className="sankranti-banner relative overflow-hidden rounded-3xl text-[#FCF7ED] shadow-[0_30px_64px_-30px_rgba(44,23,18,.65)]">
        <MugguBorder className="h-5 w-full text-[#DCA43B] opacity-45" />
        <Kite className="sankranti-kite pointer-events-none absolute right-[38%] top-7 hidden h-20 w-14 text-[#DCA43B] opacity-50 md:block" />
        <Kite className="sankranti-kite sankranti-kite-2 pointer-events-none absolute right-5 top-8 h-14 w-10 text-[#FCF7ED] opacity-35 lg:right-[34%]" />
        <MugguMotif size={120} className="pointer-events-none absolute -left-8 -bottom-10 text-[#DCA43B] opacity-[0.16]" />
        <div className="relative grid items-center gap-6 px-5 py-6 min-[430px]:px-7 lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-11 lg:py-9">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#DCA43B]/60 bg-[#DCA43B]/15 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#E8B84E]">
              <MugguMotif size={16} className="text-[#E8B84E]" /> {copy.tag[lang]}
            </p>
            <h2 className="font-display mt-4 max-w-[640px] text-[clamp(28px,7.6vw,38px)] leading-[1.14] lg:text-[52px]">{copy.title[lang]}</h2>
            <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-[#FCF7ED]/90 lg:text-[17px]">{copy.body[lang]}</p>
            <p className="mt-5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#FCF7ED]/70">{copy.tap[lang]}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {items.map(p => (
                <button key={p.name} onClick={() => add(p)} aria-label={`${tr(lang, 'Add')} ${tr(lang, label(p.name))}`}
                  className="sankranti-chip inline-flex items-center gap-2 rounded-full border border-[#FCF7ED]/35 bg-[#FFFCF6]/10 py-2 pl-4 pr-3 text-[14.5px] font-semibold text-[#FCF7ED] backdrop-blur transition hover:border-[#DCA43B] hover:bg-[#DCA43B]/20 active:scale-[0.98]">
                  {tr(lang, label(p.name))}
                  <span className="tnum font-bold text-[#E8B84E]">{inr(p.price)}{p.perKg ? '/kg' : ''}</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#DCA43B] text-[#2C1712]"><Plus size={13} /></span>
                </button>
              ))}
            </div>
            <a href={waLink(msg)} target="_blank" rel="noreferrer" className="btn btn-wa mt-6"><MessageCircle size={18} /> {copy.cta[lang]}</a>
          </div>
          <div className="relative mx-auto flex items-end gap-3 lg:mx-0">
            <div className="sankranti-arch img-zoom relative w-[150px] overflow-hidden min-[430px]:w-[190px] lg:w-[240px]">
              <img src="/media/food/sankranti-arisilu.jpg" alt={copy.arisiluAlt[lang]} width={700} height={850} loading="eager" decoding="async" className="aspect-[4/5] w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2.5 pt-8 text-center text-[13px] font-bold">{tr(lang, 'Arisilu')} · <span className="tnum text-[#E8B84E]">₹400</span></span>
            </div>
            <div className="sankranti-arch img-zoom relative w-[130px] overflow-hidden max-[429px]:hidden lg:w-[190px]">
              <img src="/media/food/sankranti-laddu.jpg" alt={tr(lang, 'Boondi Laddu')} width={700} height={850} loading="eager" decoding="async" className="aspect-[4/5] w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2.5 pt-8 text-center text-[13px] font-bold">{tr(lang, 'Boondi Laddu')} · <span className="tnum text-[#E8B84E]">₹400/kg</span></span>
            </div>
          </div>
        </div>
        <MugguBorder className="h-5 w-full text-[#DCA43B] opacity-45" />
      </article>
    </div>
  )
}

function Home({ lang, go, add, cart }: Ctx) {
  const featured = ['Bondhi Laddu', 'Sp. Arisilu (Pure Ghee)', 'Kaju Katli', 'Madatha Kaja', 'Chakkidalu', 'Karaposa', 'Ribbon Pakodi', 'Kara Boondi', 'Chicken Pickle', 'Gongura Pickle', 'Mango Pickle', 'Nalla Karam'].map(n => PRODUCTS.find(p => p.name === n)!)
  return (
    <>
      {/* HERO — one focal point */}
      <section className="hero-stage pt-[105px] lg:pt-[117px]">
        <div className="hero-ghost" aria-hidden>Balaji</div>
        <SankrantiBanner lang={lang} add={add} />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 pb-14 pt-10 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-16">
          <div>
            <div data-hero-fade><Label>{tr(lang,'Authentic Indian Cuisine · Andhra Home Foods')}</Label></div>
            <h1 data-hero-fade className="font-display font-hero mt-5 text-[36px] min-[390px]:text-[48px] min-[430px]:text-[52px] lg:text-[clamp(72px,6.2vw,92px)] text-[#501B17]">
              {tr(lang,'Andhra flavours.')}<br /><span className="font-accent text-[#B64B2D]">{tr(lang,'Made like home.')}</span>
            </h1>
            <p data-hero-fade className="mt-6 max-w-[440px] text-[17px] leading-[1.6] text-[#70594A] lg:text-[18px]">
              {tr(lang,'Quality, trusted traditional sweets, savouries, pickles and podies. Explore our menu or speak to us about catering for your next gathering.')}
            </p>
            <div data-hero-fade data-hero-actions className="mt-8 grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 lg:flex lg:gap-4">
              <button onClick={() => go('products')} className="btn btn-dark w-full lg:w-auto">{t('viewProducts', lang)} <ArrowRight size={17} className="btn-arrow" /></button>
              <a href={WA_ORDER} target="_blank" rel="noreferrer" className="btn btn-wa w-full lg:w-auto"><MessageCircle size={18} /> {t('orderWa', lang)}</a>
            </div>
            <p data-hero-fade className="mt-7 text-[14px] font-semibold text-[#70594A]">{tr(lang,'FSSAI Licensed · Open 24/7 · English, Telugu, Kannada')}</p>
          </div>
          <div data-hero-fade className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div className="hero-arch-frame" aria-hidden />
            <MangoBranch className="pointer-events-none absolute -left-2 -top-10 z-20 h-24 w-32 text-[#B64B2D] opacity-[0.22] lg:-left-10 lg:h-32 lg:w-44" />
            <div className="hero-arch img-zoom relative overflow-hidden">
              <img data-hero-img src="/media/food/boondi-laddu-v5.jpg" alt={tr(lang,'Plate of boondi laddu with pistachio')} width={1200} height={1200} fetchPriority="high" decoding="async" className="h-[400px] w-full object-cover object-[50%_50%] min-[430px]:h-[500px] lg:h-[660px]" />
              <div className="hero-vignette" aria-hidden />
            </div>
            <div className="hero-plate">
              <span className="font-display text-[30px] leading-none text-[#501B17]">62</span>
              <span className="text-[12.5px] font-semibold leading-snug text-[#70594A]">{tr(lang,'items on the shelf')}<br />{tr(lang,'sweets · hots · pickles · podies · rice · handi · palle ruchulu')}</span>
              <span className="hero-plate-price tnum">{tr(lang,'from ₹400')}</span>
            </div>
          </div>
        </div>
        <div className="border-y border-[#DFD1BC] bg-[#F3E8D5]/60">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-4 gap-y-2 px-5 py-4 text-[13.5px] font-semibold text-[#501B17] lg:h-[72px] lg:grid-cols-4 lg:items-center lg:px-10 lg:py-0 lg:text-[14.5px]">
            <span>{tr(lang,'62 items on the menu')}</span>
            <span>{tr(lang,'Quality and trusted home taste')}</span>
            <span>{tr(lang,'English · Telugu · Kannada')}</span>
            <span className="lg:text-right">{tr(lang,'Order on WhatsApp ·')} {PHONE}</span>
          </div>
        </div>
      </section>

      <Offers lang={lang} />

      <div className="item-marquee" aria-hidden>
        <div className="item-marquee-track">
          {[0,1].map(k => <span key={k} className="item-marquee-seq">{PRODUCTS.map(p => <span key={p.name}>{tr(lang,p.name)}<i>✦</i></span>)}</span>)}
        </div>
      </div>


      {/* STAR ITEMS — client-named, licensed illustrative photos */}
      <section id="star-items" className="mx-auto max-w-[1280px] px-5 pt-16 lg:px-10 lg:pt-[104px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div data-reveal>
            <Label>{tr(lang,'Star items')}</Label>
            <h2 className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[60px]">{tr(lang,'The ones everyone asks for.')}</h2>
            <p className="mt-3 max-w-[560px] text-[16.5px] leading-relaxed text-[#70594A]">{tr(lang,'Boondi laddu, madatha kaja, chakkalu and karapusa — quality, trusted star items everyone asks for.')}</p>
          </div>
          <button data-reveal onClick={() => go('products')} className="btn btn-ghost">{tr(lang,'Full menu')} <ArrowRight size={17} className="btn-arrow" /></button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {STAR_ITEMS.map(p => { const qty = cart[p.name] || 0; return (
            <article key={p.name} data-reveal className="overflow-hidden rounded-2xl border border-[#DFD1BC] bg-[#FFFCF6]">
              <div className="img-zoom relative overflow-hidden">
                <img src={p.img} alt={`${tr(lang,p.name)} — ${tr(lang,'Star item')}`} width={700} height={850} loading="eager" decoding="async" className="aspect-[4/5] w-full object-cover" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#DCA43B] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#2C1712]"><Star size={12} fill="currentColor" /> {tr(lang,'Star item')}</span>
              </div>
              <div className="p-4 lg:p-5">
                <h3 className="font-display text-[20px] leading-tight text-[#501B17] lg:text-[24px]">{tr(lang, p.name === 'Bondhi Laddu' ? 'Boondi Laddu' : p.name === 'Karaposa' ? 'Karapusa' : p.name === 'Chethi Chakkalu' ? 'Chakkalu' : p.name)}</h3>
                <p className="tnum mt-1 text-[15px] font-semibold text-[#B64B2D]">{inr(p.price)}{p.perKg ? '/kg' : ''}</p>
                <div className="mt-3">{qty === 0
                  ? <button onClick={() => add(p)} className="add-btn" aria-label={`${tr(lang,'Add')} ${tr(lang,p.name)}`}><Plus size={15} /> {tr(lang,'Add')}</button>
                  : <Qty qty={qty} onMinus={() => add(p, -1)} onPlus={() => add(p)} name={p.name} />}</div>
              </div>
            </article>) })}
        </div>
      </section>

      {/* CATEGORIES — aligned grid, all four visible */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-10 lg:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div data-reveal>
            <Label>{tr(lang,'The menu')}</Label>
            <h2 className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[60px]">{tr(lang,'Seven shelves, one kitchen.')}</h2>
          </div>
          <button data-reveal onClick={() => go('products')} className="btn btn-ghost">{tr(lang,'Full menu')} <ArrowRight size={17} className="btn-arrow" /></button>
        </div>
        <div className="cat-grid mt-10">
          {CATS.map((c, ci) => {
            const items = PRODUCTS.filter(p => p.cat === c.id)
            return (
              <button key={c.id} data-reveal onClick={() => go('products', c.id)} className="cat-card group text-left">
                <span className="cat-img img-zoom relative block overflow-hidden">
                  <img src={CAT_IMG[c.id]} alt={lang==='en'?c.en:lang==='te'?c.te:c.kn} width={900} height={1100} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover lg:aspect-[3/4.1]" />
                  <span className="cat-index" aria-hidden>0{ci + 1}</span>
                  <span className="cat-hoverline">{tr(lang,CAT_LINE[c.id])}</span>
                </span>
                <span className="cat-text min-w-0">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[21px] text-[#501B17] min-[360px]:text-[22px] lg:text-[30px]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</span>
                    <ArrowRight size={19} className="shrink-0 translate-y-0.5 text-[#B64B2D] transition-transform duration-[180ms] group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1.5 hidden text-[15px] leading-relaxed text-[#70594A] lg:block">{tr(lang,CAT_LINE[c.id])}</span>
                  <span className="tnum mt-1 block text-[13px] font-semibold text-[#B64B2D] lg:mt-2 lg:text-[13.5px]">{items.some(p => !p.priceOnWhatsApp) ? <>{items.length} {tr(lang,'items · from')} {inr(Math.min(...items.filter(p => !p.priceOnWhatsApp).map(p => p.price)))}</> : <>{items.length} {tr(lang,'items')} · {tr(lang,'Cost on WhatsApp')}</>}</span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* SELECTED MENU — dark ledger, compact */}
      <section className="bg-[#501B17] text-[#FCF7ED]">
        <MugguBorder className="h-6 w-full text-[#DCA43B] opacity-[0.18]" />
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:px-10 lg:py-[72px]">
          <div className="lg:self-center">
            <div data-reveal><Label dark>{tr(lang,'Selected menu')}</Label></div>
            <h2 data-reveal className="font-display mt-3 text-[36px] lg:text-[60px]">{tr(lang,'From our kitchen.')}</h2>
            <p data-reveal className="mt-4 max-w-[360px] text-[16.5px] leading-relaxed text-[#FCF7ED]/85">{tr(lang,'Tap Add to build your order, then send it on WhatsApp. We’ll confirm shipping charges on WhatsApp before dispatch.')}</p>
            <div data-reveal className="mt-7"><button onClick={() => go('products')} className="btn btn-gold">{tr(lang,'View all 62 items')} <ArrowRight size={17} className="btn-arrow" /></button></div>
          </div>
          <div>
            <div className="sig-grid">
              {([
                ['Arisilu', '/media/food/item-arisilu-v2.jpg'],
                ['Chicken Pickle', '/media/food/item-chicken-pickle.webp'],
                ['Palli Pakodi', '/media/food/item-pakodi.webp'],
                ['Mango Pickle', '/media/food/item-mango-pickle.webp'],
              ] as [string, string][]).map(([name, img]) => {
                const p = PRODUCTS.find(x => x.name === name)!
                const qty = cart[p.name] || 0
                return (
                  <div key={name} data-reveal className="sig-card">
                    <div className="img-zoom overflow-hidden"><img src={img} alt={tr(lang,name)} width={600} height={750} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" /></div>
                    <div className="sig-body">
                      <p className="min-w-0 text-[14.5px] font-semibold leading-snug">{tr(lang,p.name)}{p.seasonal && <span className="seasonal-badge">{tr(lang,'Seasonal only')}</span>}</p>
                      <p className="tnum mt-1 text-[14px] font-semibold text-[#DCA43B]">{inr(p.price)}{p.perKg ? '/kg' : ''}</p>
                      <div className="mt-3">{qty === 0
                        ? <button onClick={() => add(p)} className="add-btn add-btn-dark" aria-label={`${tr(lang,'Add')} ${tr(lang,p.name)}`}><Plus size={15} /> {tr(lang,'Add')}</button>
                        : <Qty qty={qty} onMinus={() => add(p, -1)} onPlus={() => add(p)} name={p.name} />}</div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-10 grid gap-x-12 min-[1240px]:grid-cols-2">
              {featured.map((p, i) => <MenuRow key={p.name} p={p} add={add} cart={cart} lang={lang} dark className={i >= 6 ? 'max-lg:hidden' : ''} />)}
            </div>
            <p data-reveal className="mt-5 text-[14.5px] font-medium text-[#FCF7ED]/70">{tr(lang,'Bondhi Laddu, Gavvalu and Chicken Pickle are priced per kg. Pack size for other items is confirmed on WhatsApp.')}</p>
          </div>
        </div>
      </section>

      {/* HOW TO ORDER — three compact columns */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 lg:px-10 lg:py-20">
        <div data-reveal><Label>{tr(lang,'How to order')}</Label></div>
        <h2 data-reveal className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[60px]">{tr(lang,'How to order')}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            ['01', 'Choose your favourites.', 'Add items here, or message the names straight on WhatsApp. Call any time — open 24/7.'],
            ['02', 'Confirm your order on WhatsApp.', 'Pack sizes and shipping charges are confirmed with you before dispatch.'],
            ['03', 'Receive your food.', 'Sweets for the festival shelf, hots for tea time, pickle and podi for hot rice and ghee.'],
          ].map(([n, h, b]) => (
            <div key={n} data-reveal className="border-t-2 border-[#501B17] pt-6">
              <p className="text-[13px] font-bold tracking-[0.10em] text-[#B64B2D]">{n}</p>
              <h3 className="font-display mt-2.5 text-[26px] text-[#501B17]">{tr(lang,h)}</h3>
              <p className="mt-2.5 text-[16px] leading-relaxed text-[#70594A]">{tr(lang,b)}</p>
            </div>
          ))}
        </div>
      </section>

      <Occasions lang={lang} />
      {/* EDITORIAL INTERLUDE — scroll set-piece */}
      <section className="interlude">
        <div className="interlude-media">
          <img data-parallax src="/media/food/pickles.webp" alt={tr(lang,'Andhra pickle with spices')} width={900} height={1385} loading="lazy" decoding="async" />
          <div className="interlude-shade" aria-hidden />
        </div>
        <div className="interlude-copy">
          <p data-reveal className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#DCA43B]">{tr(lang,'The Andhra way')}</p>
          <h2 data-reveal className="font-display">{tr(lang,'Hot rice.')}<br /><span className="font-accent text-[#DCA43B]">{tr(lang,'Ghee.')}</span> {tr(lang,'Pickle.')}</h2>
          <p data-reveal>{tr(lang,'One spoonful can carry the whole meal. That is why the pickle jar and the karam podi tin never leave an Andhra shelf.')}</p>
          <div data-reveal><button onClick={() => go('products', 'pickles')} className="btn btn-gold">{tr(lang,'See the pickles')} <ArrowRight size={17} className="btn-arrow" /></button></div>
        </div>
      </section>

      {/* CATERING FEATURE */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 lg:px-10 lg:pb-[104px]">
        <div data-reveal className="relative overflow-hidden rounded-3xl bg-[#2C1712]">
          <img data-parallax src="/media/food/catering.webp" alt={tr(lang,'South Indian meal served on a banana leaf')} width={1000} height={1393} loading="lazy" className="h-[560px] w-full scale-[1.14] object-cover object-[50%_32%] lg:h-[620px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C1712]/95 via-[#2C1712]/55 to-[#2C1712]/10 lg:bg-gradient-to-r lg:from-[#2C1712]/85 lg:via-[#2C1712]/35 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 lg:p-12">
            <Label dark>{tr(lang,'Balaji Catering')}</Label>
            <h2 className="font-display mt-3 max-w-[720px] text-[clamp(30px,8.5vw,36px)] text-[#FCF7ED] lg:text-[60px]">{tr(lang,'Good food brings everyone together.')}</h2>
            <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-5">
              <p className="max-w-[480px] text-[16.5px] leading-relaxed text-[#FCF7ED]/90">{tr(lang,'Planning a family gathering or celebration? Share your date, guest count and food preferences with our kitchen.')}</p>
              <button onClick={() => go('caterers')} className="btn btn-gold">{tr(lang,'Ask about catering')} <ArrowRight size={17} className="btn-arrow" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="border-t border-[#DFD1BC] bg-[#F3E8D5]/50">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-[104px]">
          <div data-reveal className="collage">
            <div className="img-zoom overflow-hidden rounded-3xl">
              <img src="/media/food/boondi-laddu-v5.jpg" alt={tr(lang,'Plate of boondi laddu with pistachio')} width={1200} height={1200} loading="lazy" className="h-[340px] w-full object-cover lg:h-[460px]" />
            </div>
            <div className="collage-small img-zoom overflow-hidden">
              <img src="/media/food/chakkalu.webp" alt={tr(lang,'Chakkalu, a savoury hot item')} width={900} height={700} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <p className="collage-caption">{tr(lang,'Festival shelf · evening tea')}</p>
          </div>
          <div>
            <div data-reveal><Label>{tr(lang,'The kitchen')}</Label></div>
            <h2 data-reveal className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[60px]">{tr(lang,'The flavours we grew up with.')}</h2>
            <p data-reveal className="mt-5 text-[17px] leading-relaxed text-[#70594A]">{tr(lang,'Laddu and arisilu for festivals, chakkalu and pakodi for evenings, pickles that carry a whole meal, and karam podies for hot rice with ghee.')}</p>
            <ul data-reveal className="mt-6 space-y-3 text-[16px] font-medium text-[#501B17]">
              {['Quality and trusted home taste', 'Quality, trusted menu — 62 items', `FSSAI Lic. No. ${FSSAI}`, 'English, Telugu and Kannada — order in your language'].map(s => (
                <li key={s} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#21583D] text-white"><Check size={14} /></span>{tr(lang,s)}</li>
              ))}
            </ul>
            <div data-reveal className="mt-8"><button onClick={() => go('about')} className="btn btn-ghost">{tr(lang,'About Balaji')} <ArrowRight size={17} className="btn-arrow" /></button></div>
          </div>
        </div>
      </section>

      <Faq lang={lang} />
      <FinalCta lang={lang} />
    </>
  )
}

function Faq({ lang }: { lang: Lang }) {
  const faqs: [string, string][] = lang === 'en' ? [
    ['How do I order?', `Add items on this site and send the list on WhatsApp, or call ${PHONE}. We are open 24/7, in English, Telugu and Kannada.`],
    ['What details should I send on WhatsApp?', 'Item names, quantities, your delivery area and preferred date. We then confirm pack size, shipping charges and the final total before dispatch.'],
    ['What are the shipping charges?', 'We’ll confirm shipping charges on WhatsApp before dispatch, once we know your delivery area and order.'],
    ['Prices are per kg or per pack?', 'Bondhi Laddu (₹400/kg), Gavvalu (₹400/kg) and Chicken Pickle (₹1,200/kg) are priced per kg. For the other priced items, pack size is confirmed on WhatsApp when you order. Non-Veg Handi biryani and Palle Ruchulu cost will be told on WhatsApp.'],
    ['What is on the menu?', '62 items: 19 sweets, 8 hot items, 12 pickles, 9 podies, 5 rice items, 4 Non-Veg Handi biryanis and 5 Palle Ruchulu village non-veg items. Sweets from ₹400, hot items ₹400, pickles ₹500 (chicken ₹1,200/kg), podies ₹750, rice items ₹500/kg in hot boxes — order 2 hours before. Biryani and Palle Ruchulu cost on WhatsApp; prawns fry, bommidailu pulusu and chapala pulusu are limited.'],
    ['Which items suit festivals, tea time and daily meals?', 'Sweets for festivals, pooja and gifting; chakkalu and pakodi for tea time and travel; pickles and karam podies for hot rice, curd rice, idli and dosa.'],
    ['How should I store the food at home?', 'Sweets and hots in a clean, dry, airtight box; pickles and podies with a clean dry spoon, lid closed tightly, away from direct sunlight. Ask on WhatsApp for anything specific to your order.'],
    ['Do you take catering orders?', 'Yes — family gatherings, birthdays, housewarmings, pooja/festival meals and office lunches. Share date, guests, venue and veg/non-veg on the Catering page; menu and price are discussed directly.'],
    ['Is the kitchen licensed?', `Yes, FSSAI Lic. No. ${FSSAI}. It is printed on this site and in the footer.`],
    ['What about quality?', 'Quality and hygiene are our promise — trusted home taste in every sweet, hot item, pickle and podi, made like home.'],
    ['Can I order in Telugu or Kannada?', 'Yes. Use the language selector on this site, or simply message/call in English, Telugu or Kannada.'],
  ] : lang === 'te' ? [
    ['ఎలా ఆర్డర్ చేయాలి?', `ఈ సైట్‌లో వస్తువులు చేర్చి వాట్సాప్‌లో పంపండి, లేదా ${PHONE} కు కాల్ చేయండి. 24/7 తెరిచి ఉంటుంది.`],
    ['వాట్సాప్‌లో ఏ వివరాలు పంపాలి?', 'వస్తువుల పేర్లు, పరిమాణం, డెలివరీ ప్రాంతం, కావాల్సిన తేదీ. తర్వాత ప్యాక్ సైజు, షిప్పింగ్, మొత్తం ధర నిర్ధారిస్తాము.'],
    ['షిప్పింగ్ ఛార్జీలు ఎంత?', 'డెలివరీ ప్రాంతం తెలిసిన తర్వాత, పంపే ముందు వాట్సాప్‌లో నిర్ధారిస్తాము.'],
    ['ధరలు కిలోకా, ప్యాక్‌కా?', 'బొంది లడ్డు, గవ్వలు ₹400/కిలో, చికెన్ ఊరగాయ ₹1,200/కిలో. మిగతా వస్తువుల ప్యాక్ సైజు వాట్సాప్‌లో నిర్ధారిస్తాము.'],
    ['మెనూలో ఏమున్నాయి?', '62 వస్తువులు: 19 తీపి, 8 కారం, 12 ఊరగాయలు, 9 పొడులు, 5 అన్నం వంటకాలు (₹500/కిలో, హాట్ బాక్స్, 2 గంటల ముందు ఆర్డర్), 4 నాన్-వెజ్ హండి బిర్యానీలు, 5 పల్లె రుచులు (ధర వాట్సాప్‌లో).'],
    ['పండుగలు, టీ సమయం, రోజువారీ భోజనానికి ఏవి సరిపోతాయి?', 'పండుగలు, పూజ, బహుమతులకు తీపి; టీ సమయం, ప్రయాణానికి చక్కలు, పకోడీ; వేడి అన్నం, పెరుగన్నం, ఇడ్లీ, దోసకు ఊరగాయలు, కారం పొడులు.'],
    ['ఇంట్లో ఆహారాన్ని ఎలా నిల్వ చేయాలి?', 'తీపి, కారం శుభ్రమైన పొడి గాలి చొరని డబ్బాలో; ఊరగాయలు, పొడులు శుభ్రమైన పొడి చెంచాతో, మూత గట్టిగా, నేరుగా ఎండకు దూరంగా.'],
    ['కేటరింగ్ తీసుకుంటారా?', 'అవును. తేదీ, అతిథులు, వేదిక, శాకాహారం/మాంసాహారం కేటరింగ్ పేజీలో పంపండి.'],
    ['తెలుగు లేదా కన్నడలో ఆర్డర్ చేయవచ్చా?', 'అవును. ఈ సైట్‌లో భాష ఎంపిక వాడండి, లేదా ఇంగ్లీష్, తెలుగు, కన్నడలో సందేశం/కాల్ చేయండి.'],
    ['లైసెన్స్ ఉందా?', `అవును, FSSAI Lic. No. ${FSSAI}.`],
    ['నాణ్యత ఎలా ఉంటుంది?', 'నాణ్యత, శుచి మా వాగ్దానం — ప్రతి తీపి, కారం, ఊరగాయ, పొడిలో నమ్మకమైన ఇంటి రుచి.'],
  ] : [
    ['ಹೇಗೆ ಆರ್ಡರ್ ಮಾಡಬೇಕು?', `ಈ ಸೈಟ್‌ನಲ್ಲಿ ವಸ್ತು ಸೇರಿಸಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ, ಅಥವಾ ${PHONE} ಗೆ ಕರೆ ಮಾಡಿ. 24/7 ತೆರೆದಿರುತ್ತದೆ.`],
    ['ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಯಾವ ವಿವರ ಕಳುಹಿಸಬೇಕು?', 'ವಸ್ತುಗಳ ಹೆಸರು, ಪ್ರಮಾಣ, ವಿತರಣಾ ಪ್ರದೇಶ, ಬೇಕಾದ ದಿನಾಂಕ. ನಂತರ ಪ್ಯಾಕ್ ಗಾತ್ರ, ಶಿಪ್ಪಿಂಗ್, ಒಟ್ಟು ಬೆಲೆ ಖಚಿತಪಡಿಸುತ್ತೇವೆ.'],
    ['ಶಿಪ್ಪಿಂಗ್ ಶುಲ್ಕ ಎಷ್ಟು?', 'ವಿತರಣಾ ಪ್ರದೇಶ ತಿಳಿದ ನಂತರ, ಕಳುಹಿಸುವ ಮೊದಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುತ್ತೇವೆ.'],
    ['ಬೆಲೆ ಕೆಜಿಗೋ, ಪ್ಯಾಕ್‌ಗೋ?', 'ಬೋಂದಿ ಲಡ್ಡು, ಗವ್ವಲು ₹400/ಕೆಜಿ, ಚಿಕನ್ ಉಪ್ಪಿನಕಾಯಿ ₹1,200/ಕೆಜಿ. ಉಳಿದ ವಸ್ತುಗಳ ಪ್ಯಾಕ್ ಗಾತ್ರ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುತ್ತೇವೆ.'],
    ['ಮೆನುವಿನಲ್ಲಿ ಏನಿದೆ?', '62 ವಸ್ತುಗಳು: 19 ಸಿಹಿ, 8 ಖಾರ, 12 ಉಪ್ಪಿನಕಾಯಿ, 9 ಪುಡಿಗಳು, 5 ಅನ್ನದ ಖಾದ್ಯಗಳು (₹500/ಕೆಜಿ, ಹಾಟ್ ಬಾಕ್ಸ್, 2 ಗಂಟೆ ಮೊದಲು ಆರ್ಡರ್)., 4 ನಾನ್-ವೆಜ್ ಹಂಡಿ ಬಿರ್ಯಾನಿ, 5 ಹಳ್ಳಿ ರುಚಿಗಳು (ಬೆಲೆ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ)'],
    ['ಹಬ್ಬ, ಚಹಾ ಸಮಯ, ದೈನಂದಿನ ಊಟಕ್ಕೆ ಯಾವುವು ಸರಿ?', 'ಹಬ್ಬ, ಪೂಜೆ, ಉಡುಗೊರೆಗೆ ಸಿಹಿ; ಚಹಾ ಸಮಯ, ಪ್ರಯಾಣಕ್ಕೆ ಚಕ್ಕಲು, ಪಕೋಡಿ; ಬಿಸಿ ಅನ್ನ, ಮೊಸರನ್ನ, ಇಡ್ಲಿ, ದೋಸೆಗೆ ಉಪ್ಪಿನಕಾಯಿ, ಕಾರ ಪುಡಿಗಳು.'],
    ['ಮನೆಯಲ್ಲಿ ಆಹಾರವನ್ನು ಹೇಗೆ ಸಂಗ್ರಹಿಸಬೇಕು?', 'ಸಿಹಿ, ಖಾರ ಸ್ವಚ್ಛ ಒಣ ಗಾಳಿ ಬಾರದ ಡಬ್ಬಿಯಲ್ಲಿ; ಉಪ್ಪಿನಕಾಯಿ, ಪುಡಿಗಳು ಸ್ವಚ್ಛ ಒಣ ಚಮಚದಿಂದ, ಮುಚ್ಚಳ ಗಟ್ಟಿಯಾಗಿ, ನೇರ ಬಿಸಿಲಿನಿಂದ ದೂರ.'],
    ['ಕೇಟರಿಂಗ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತೀರಾ?', 'ಹೌದು. ದಿನಾಂಕ, ಅತಿಥಿಗಳು, ಸ್ಥಳ, ಸಸ್ಯಾಹಾರ/ಮಾಂಸಾಹಾರ ಕೇಟರಿಂಗ್ ಪುಟದಲ್ಲಿ ಕಳುಹಿಸಿ.'],
    ['ತೆಲುಗು ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಬಹುದೇ?', 'ಹೌದು. ಈ ಸೈಟ್‌ನ ಭಾಷೆ ಆಯ್ಕೆ ಬಳಸಿ, ಅಥವಾ ಇಂಗ್ಲಿಷ್, ತೆಲುಗು, ಕನ್ನಡದಲ್ಲಿ ಸಂದೇಶ/ಕರೆ ಮಾಡಿ.'],
    ['ಪರವಾನಗಿ ಇದೆಯೇ?', `ಹೌದು, FSSAI Lic. No. ${FSSAI}.`],
    ['ಗುಣಮಟ್ಟ ಹೇಗಿರುತ್ತದೆ?', 'ಗುಣಮಟ್ಟ, ಶುಚಿತ್ವ ನಮ್ಮ ಭರವಸೆ — ಪ್ರತಿ ಸಿಹಿ, ಖಾರ, ಉಪ್ಪಿನಕಾಯಿ, ಪುಡಿಯಲ್ಲಿ ನಂಬಿಕೆಯ ಮನೆಯ ರುಚಿ.'],
  ]
  return (
    <section className="mx-auto max-w-[900px] px-5 py-16 lg:py-[104px]">
      <div data-reveal><Label>{tr(lang,'Before you order')}</Label></div>
      <h2 data-reveal className="font-display mt-3 text-[clamp(30px,8.5vw,36px)] text-[#501B17] lg:text-[60px]">{tr(lang,'Asked at the counter.')}</h2>
      <div className="mt-8">
        {faqs.map(([q, a]) => (
          <details key={q} data-reveal className="group border-b border-[#DFD1BC] first:border-t">
            <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 py-4 marker:hidden">
              <span className="flex-1 text-[18px] font-semibold text-[#501B17]">{q}</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#501B17] text-[#501B17] transition-transform duration-300 group-open:rotate-45"><Plus size={16} /></span>
            </summary>
            <p className="max-w-[720px] pb-6 text-[16px] leading-relaxed text-[#70594A]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function FinalCta({ lang }: { lang: Lang }) {
  return (
    <section className="final-cta text-center text-[#FCF7ED]">
      <MugguBorder className="h-6 w-full text-[#DCA43B] opacity-[0.2]" />
      <div className="relative mx-auto max-w-[900px] px-5 py-16 lg:py-24">
        <p data-reveal className="text-[12px] font-semibold uppercase tracking-[0.10em] text-[#DCA43B]">{tr(lang,'Order any time · Open 24/7')}</p>
        <a data-reveal href={`tel:+91${PHONE}`} className="tnum font-display mt-4 block text-[clamp(38px,11.5vw,96px)] leading-none text-[#FFFCF6] transition hover:text-[#DCA43B]">+91 83103 39167</a>
        <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WA_ORDER} target="_blank" rel="noreferrer" className="btn btn-wa"><MessageCircle size={18} /> {tr(lang,'Order on WhatsApp')}</a>
          <a href={`tel:+91${PHONE}`} className="btn btn-ghost-light"><Phone size={17} /> {tr(lang,'Call now')}</a>
        </div>
      </div>
    </section>
  )
}

function Products({ lang, add, cart, catFilter, setCatFilter, openCart }: Ctx & { catFilter: Cat | 'all'; setCatFilter: (c: Cat | 'all') => void; openCart: () => void }) {
  const [q, setQ] = useState('')
  const shown = useMemo(() => CATS.filter(c => catFilter === 'all' || c.id === catFilter)
    .map(c => ({ c, items: PRODUCTS.filter(p => p.cat === c.id && (p.name+' '+tr('te',p.name)+' '+tr('kn',p.name)).toLowerCase().includes(q.toLowerCase())) }))
    .filter(g => g.items.length), [catFilter, q])
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  // Changing category must also take the page to that section. The section
  // has to land below BOTH sticky layers — the fixed header (105px mobile /
  // 117px desktop) and the sticky filter bar under it (~130px mobile with
  // search on its own row, ~74px desktop) — so measure both at click time
  // instead of trusting a hardcoded offset.
  const scrollToCat = (id: Cat | 'all') => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const target = (id === 'all' ? document.querySelector('.menu-cat') : document.getElementById(`menu-${id}`))
        ?? document.getElementById('menu-list-top')
      if (!target) return
      const headerH = document.querySelector('header')?.getBoundingClientRect().height ?? 105
      const barH = document.getElementById('menu-filter-bar')?.getBoundingClientRect().height ?? 0
      const y = target.getBoundingClientRect().top + window.scrollY - headerH - barH - 12
      window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }))
  }
  // Arriving from a home-page category card: go straight to that section
  // instead of leaving the visitor at the menu hero.
  const arrivedWithCat = useRef(catFilter)
  useEffect(() => { if (arrivedWithCat.current !== 'all') scrollToCat(arrivedWithCat.current) }, [])
  const pickCat = (id: Cat | 'all', chip: HTMLButtonElement) => {
    setCatFilter(id)
    // Centre the chip in its own row only — scrollIntoView also tried to
    // move the page vertically and fought the section scroll.
    const row = chip.parentElement
    if (row) {
      const chipRect = chip.getBoundingClientRect(), rowRect = row.getBoundingClientRect()
      row.scrollTo({ left: row.scrollLeft + chipRect.left - rowRect.left - (row.clientWidth - chip.clientWidth) / 2, behavior: 'smooth' })
    }
    scrollToCat(id)
  }
  return (
    <>
      <section className="menu-hero pt-[105px] lg:pt-[117px]">
        <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-10 lg:px-10 lg:pb-10 lg:pt-14">
          <div data-hero-fade className="flex items-center justify-between gap-4"><Label>{tr(lang,'Balaji Homefoods')}</Label></div>
          <h1 data-hero-fade className="font-display mt-3 text-[clamp(34px,9.5vw,42px)] text-[#501B17] lg:text-[76px]">{tr(lang,'Our menu')}</h1>
          <p data-hero-fade className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-[#70594A]">{tr(lang,'Explore all 62 items and build your WhatsApp order. Pack sizes for items not marked /kg, Non-Veg Handi and Palle Ruchulu cost, and shipping charges are confirmed on WhatsApp.')}</p>
        </div>
      </section>
      <div id="menu-filter-bar" className="sticky top-[105px] z-30 border-y border-[#DFD1BC] bg-[#FCF7ED]/97 backdrop-blur lg:top-[117px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-3 min-[400px]:px-5 lg:flex-row lg:items-center lg:px-10">
          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 min-[400px]:-mx-5 min-[400px]:px-5 lg:mx-0 lg:px-0">
          {(['all', ...CATS.map(c => c.id)] as (Cat | 'all')[]).map(id => {
            const n = id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === id).length
            const label = id === 'all' ? tr(lang,'All') : CATS.find(c => c.id === id)![lang === 'en' ? 'en' : lang]
            return (
              <button key={id} onClick={e => pickCat(id, e.currentTarget)} className={`chip-btn ${catFilter === id ? 'chip-active' : 'chip-idle'}`} aria-pressed={catFilter === id}>
                {label} <span className="tnum opacity-70">({n})</span>
              </button>
            )
          })}
          </div>
          <label className="flex h-12 w-full shrink-0 items-center gap-2 rounded-[10px] border border-[#DFD1BC] bg-[#FFFCF6] px-3.5 lg:ml-auto lg:w-auto">
            <Search size={16} className="shrink-0 text-[#70594A]" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder={tr(lang,'Search laddu, pickle…')} className="min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:text-[#70594A]/70 lg:w-[180px] lg:flex-none" aria-label={tr(lang,'Search products')} />
          </label>
        </div>
      </div>
      <div id="menu-list-top" className="mx-auto max-w-[1280px] px-5 py-10 lg:px-10 lg:py-14">
        {shown.length === 0 && (
          <div className="py-14 text-center">
            <ChilliLeaf className="mx-auto h-14 w-16 text-[#B64B2D] opacity-[0.18]" />
            <p className="mt-4 text-[18px] font-medium text-[#70594A]">No item matches “{q}”.</p>
            <button onClick={() => { setQ(''); setCatFilter('all'); scrollToCat('all') }} className="btn btn-ghost mt-5">{tr(lang,'Show all 62 items')}</button>
            <p className="mt-4 text-[15px] text-[#70594A]">{tr(lang,'Or call')} {PHONE} and ask — the kitchen may still make it.</p>
          </div>
        )}
        {shown.map(({ c, items }) => (
          <section key={c.id} id={`menu-${c.id}`} className="menu-cat grid gap-5 py-8 lg:grid-cols-[340px_1fr] lg:gap-14 lg:py-10">
            <div className="flex flex-wrap items-center gap-4 lg:sticky lg:top-40 lg:block lg:self-start">
              <div data-reveal className="cat-head-img img-zoom h-[84px] w-[84px] shrink-0 overflow-hidden lg:h-auto lg:w-auto">
                <img src={CAT_IMG[c.id]} alt={lang==='en'?c.en:lang==='te'?c.te:c.kn} width={900} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover lg:aspect-[4/3]" />
              </div>
              <div className="min-w-0">
                <h2 data-reveal className="font-display text-[26px] text-[#501B17] lg:mt-5 lg:text-[32px]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</h2>
                <p data-reveal className="mt-1 hidden text-[15.5px] leading-relaxed text-[#70594A] lg:mt-2 lg:block">{CAT_INFO[c.id].desc[lang]}</p>
                <p data-reveal className="tnum mt-1 text-[14px] font-semibold text-[#B64B2D] lg:mt-2 lg:text-[13.5px]">{items.some(p => !p.priceOnWhatsApp) ? <>{items.length} {tr(lang,'items · from')} {inr(Math.min(...items.filter(p => !p.priceOnWhatsApp).map(p => p.price)))}</> : <>{items.length} {tr(lang,'items')} · {tr(lang,'Cost on WhatsApp')}</>}</p>
                <p data-reveal className="basis-full mt-2 text-[15px] leading-relaxed text-[#70594A] lg:hidden">{CAT_INFO[c.id].desc[lang]}</p>
                <p data-reveal className="basis-full mt-2 text-[14.5px] leading-relaxed text-[#70594A]"><span className="font-semibold text-[#501B17]">{lang === 'te' ? 'వాడకం: ' : lang === 'kn' ? 'ಬಳಕೆ: ' : 'Good for: '}</span>{CAT_INFO[c.id].use[lang]}</p>
                <p data-reveal className="basis-full mt-1.5 text-[14.5px] leading-relaxed text-[#70594A]"><span className="font-semibold text-[#501B17]">{lang === 'te' ? 'నిల్వ: ' : lang === 'kn' ? 'ಸಂಗ್ರಹ: ' : 'Store: '}</span>{CAT_INFO[c.id].tip[lang]}</p>
              </div>
            </div>
            <div className="menu-list grid content-start gap-x-12 min-[1240px]:grid-cols-2">
              {items.map(p => <MenuRow key={p.name} p={p} add={add} cart={cart}  lang={lang} />)}
            </div>
          </section>
        ))}
        <p data-reveal className="border-t border-[#DFD1BC] pt-6 text-[15px] font-medium text-[#70594A]">{tr(lang,'We’ll confirm shipping charges on WhatsApp before dispatch. Pack size for items not marked /kg is confirmed on WhatsApp.')}</p>
      </div>
      {count > 0 && (
        <button onClick={openCart} className="btn btn-dark fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100vw-24px)] max-w-[430px] -translate-x-1/2 lg:w-auto lg:whitespace-nowrap shadow-[0_16px_36px_-14px_rgba(44,23,18,.65)] lg:bottom-6">
          <ShoppingBag size={18} /> {count} {tr(lang, count === 1 ? 'item' : 'items')} {tr(lang,'selected · Review order')} <ArrowRight size={17} className="btn-arrow" />
        </button>
      )}
    </>
  )
}

function About({ lang, go }: Ctx) {
  const counts = CATS.map(c => ({ c, n: PRODUCTS.filter(p => p.cat === c.id).length }))
  return (
    <>
      <section className="pt-[105px] lg:pt-[117px]">
        <div className="mx-auto max-w-[1280px] px-5 pt-10 lg:px-10 lg:pt-14">
          <div data-hero-fade><Label>{tr(lang,'About Balaji')}</Label></div>
          <h1 data-hero-fade className="font-display mt-3 max-w-[900px] text-[clamp(34px,9.5vw,42px)] text-[#501B17] lg:text-[76px]">{tr(lang,'The flavours we grew up with.')}</h1>
          <div data-hero-fade className="img-zoom mt-8 overflow-hidden rounded-3xl">
            <img src="/media/food/sweet-platter.webp" alt={tr(lang,'A platter of Indian sweets')} width={1200} height={800} fetchPriority="high" className="h-[320px] w-full object-cover lg:h-[520px]" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[55fr_45fr] lg:gap-16">
          <div>
            <MangoBranch className="mb-4 h-14 w-20 text-[#B64B2D] opacity-[0.16]" />
            <p data-reveal className="font-display text-[28px] leading-[1.3] text-[#501B17] lg:text-[36px]">{tr(lang,'Every Andhra home has a shelf that is never empty — laddu when guests come, chakkalu with evening tea, a pickle jar that can carry plain rice.')}</p>
            <p data-reveal className="mt-6 text-[17px] leading-relaxed text-[#70594A]">{tr(lang,'Balaji Homefoods makes that shelf for you: 19 sweets, 8 hot items, 12 pickles, 9 podies, 5 rice items, 4 Non-Veg Handi biryanis and 5 Palle Ruchulu village non-veg items. The same kitchen caters functions through Balaji Catering.')}</p>
            <p data-reveal className="mt-4 text-[17px] leading-relaxed text-[#70594A]">{tr(lang,'Festival sweets being prepared at home. Fresh mango pickle mixed with hot rice. Evening snacks served with tea. That is the food on this menu, and the feeling it is meant to bring back.')}</p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => go('products')} className="btn btn-dark">{tr(lang,'Explore the menu')} <ArrowRight size={17} className="btn-arrow" /></button>
              <button onClick={() => go('caterers')} className="btn btn-ghost">{tr(lang,'Catering enquiry')}</button>
            </div>
          </div>
          <div>
            <div data-reveal className="img-zoom overflow-hidden rounded-2xl">
              <img src="/media/food/laddu-pile.webp" alt={tr(lang,'Fresh laddus piled on a plate')} width={1000} height={667} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
            <dl className="mt-6">
              {[['Visit us', ADDRESS], ['FSSAI Lic. No.', FSSAI], ['Call / WhatsApp', `${PHONE} — open 24/7`], ['Shipping', 'Confirmed on WhatsApp before dispatch'], ['Languages', 'English · తెలుగు · ಕನ್ನಡ']].map(([k, v]) => (
                <div key={k} data-reveal className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFD1BC] py-4 first:border-t">
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.10em] text-[#B64B2D]" >{tr(lang,k)}</dt>
                  <dd className="text-[17px] font-semibold text-[#501B17]">{tr(lang,v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 border-y border-[#DFD1BC] lg:grid-cols-4">
          {counts.map(({ c, n }) => (
            <button key={c.id} data-reveal onClick={() => go('products', c.id)} className="group px-4 py-7 text-left">
              <p className="tnum font-display text-[48px] leading-none text-[#501B17]">{n}</p>
              <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.10em] text-[#70594A]">{lang === 'en' ? c.en : lang === 'te' ? c.te : c.kn}</p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#B64B2D]">{tr(lang,'See items')} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></p>
            </button>
          ))}
        </div>
        <div className="mt-14"><Occasions lang={lang} /></div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div data-reveal className="img-zoom overflow-hidden rounded-2xl"><img src="/media/food/chakkalu.webp" alt={tr(lang,'Chakkalu on a wooden board')} width={900} height={700} loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
          <div data-reveal className="img-zoom overflow-hidden rounded-2xl"><img src="/media/food/pickle-jar.webp" alt={tr(lang,'Mango pickle with spices')} width={900} height={700} loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
        </div>
      </section>
    </>
  )
}

function Caterers({ lang }: Ctx) {
  const [f, setF] = useState({ name: '', date: '', guests: '', venue: '', type: 'Veg', notes: '' })
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const msg = `Hello Balaji Catering, I have a catering enquiry.\nName: ${f.name}\nEvent date: ${f.date}\nGuests: ${f.guests}\nVenue: ${f.venue}\nFood: ${f.type}\nNotes: ${f.notes}`
  const input = 'h-[52px] w-full rounded-[10px] border border-[#DCCDBA] bg-[#FFFCF6] px-4 text-[16px] font-medium outline-none transition focus:border-[#B64B2D]'
  const label = 'mb-2 block text-[12px] font-semibold uppercase tracking-[0.10em] text-[#501B17]'
  return (
    <section className="pt-[105px] lg:pt-[117px]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-10 lg:grid-cols-[55fr_45fr] lg:gap-14 lg:px-10 lg:py-20">
        <div>
          <div data-hero-fade><Label>{tr(lang,'Balaji Catering')}</Label></div>
          <h1 data-hero-fade className="font-display mt-3 text-[clamp(34px,9.5vw,42px)] text-[#501B17] lg:text-[76px]">{tr(lang,'Good food brings everyone together.')}</h1>
          <p data-hero-fade className="mt-4 max-w-[540px] text-[17px] leading-relaxed text-[#70594A]">{tr(lang,'Planning a family gathering or celebration? Share your date, guest count and food preferences with our kitchen. Menu and pricing are discussed with you directly — nothing is fixed without your word.')}</p>
          <div data-hero-fade className="img-zoom mt-8 overflow-hidden rounded-3xl">
            <img src="/media/food/catering-leaf.webp" alt={tr(lang,'Meal served on a banana leaf')} width={1000} height={800} fetchPriority="high" className="h-[190px] w-full object-cover object-[50%_38%] lg:h-[420px]" />
          </div>
          <div className="mt-10 hidden lg:block">
            {[['01', 'Date & guests', 'When, where, and how many people are eating.'], ['02', 'Menu discussion', 'Veg or non-veg, the dishes you want, sweets and hots included.'], ['03', 'Price confirmed', 'Agreed with you before the event. Nothing added later without your word.']].map(([n, h, b]) => (
              <div key={n} data-reveal className="flex gap-6 border-t border-[#DFD1BC] py-6 last:border-b">
                <p className="text-[13px] font-bold tracking-[0.10em] text-[#B64B2D]">{n}</p>
                <div><h2 className="font-display text-[24px] text-[#501B17]">{tr(lang,h)}</h2><p className="mt-1 max-w-[440px] text-[16px] leading-relaxed text-[#70594A]">{tr(lang,b)}</p></div>
              </div>
            ))}
            <a data-reveal href={`tel:+91${PHONE}`} className="mt-7 inline-flex items-center gap-2.5 text-[17px] font-semibold text-[#B64B2D]"><Phone size={18} /> Prefer to talk? {PHONE}</a>
          </div>
        </div>
        <div>
          <form data-hero-fade className="rounded-2xl border border-[#DFD1BC] bg-[#FFFCF6] p-5 sm:p-7 lg:sticky lg:top-28" onSubmit={e => { e.preventDefault(); open(waLink(msg), '_blank') }}>
            <h2 className="font-display text-[32px] text-[#501B17]">{tr(lang,'Catering enquiry')}</h2>
            <div className="mt-6 grid gap-[18px] sm:grid-cols-2">
              <div><label className={label} htmlFor="c-name">{tr(lang,'Your name')}</label><input id="c-name" required value={f.name} onChange={set('name')} className={input} placeholder={tr(lang,'Name')} /></div>
              <div><label className={label} htmlFor="c-date">{tr(lang,'Event date')}</label><input id="c-date" type="date" required value={f.date} onChange={set('date')} className={input} /></div>
              <div><label className={label} htmlFor="c-guests">{tr(lang,'Guests')}</label><input id="c-guests" inputMode="numeric" required value={f.guests} onChange={set('guests')} className={input} placeholder={tr(lang,'e.g. 150')} /></div>
              <div><label className={label} htmlFor="c-type">{tr(lang,'Food')}</label>
                <select id="c-type" value={f.type} onChange={set('type')} className={input}><option>{tr(lang,'Veg')}</option><option value="Non-veg">{tr(lang,'Non-veg')}</option><option value="Veg + Non-veg">{tr(lang,'Veg + Non-veg')}</option></select></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="c-venue">{tr(lang,'Venue / area')}</label><input id="c-venue" required value={f.venue} onChange={set('venue')} className={input} placeholder={tr(lang,'Hall, home, area…')} /></div>
              <div className="sm:col-span-2"><label className={label} htmlFor="c-notes">{tr(lang,'Anything else')}</label><textarea id="c-notes" value={f.notes} onChange={set('notes')} rows={3} className="h-28 w-full rounded-[10px] border border-[#DCCDBA] bg-[#FFFCF6] px-4 py-3.5 text-[16px] font-medium outline-none transition focus:border-[#B64B2D]" placeholder={tr(lang,'Dishes you have in mind, sweets, timing…')} /></div>
            </div>
            <button type="submit" className="btn btn-wa btn-full mt-6"><MessageCircle size={19} /> {tr(lang,'Send enquiry on WhatsApp')}</button>
            <p className="mt-3 text-center text-sm font-medium text-[#70594A]">{tr(lang,'Opens WhatsApp with your details filled in.')}</p>
          </form>
          <div className="mt-10 lg:hidden">
            {[['01', 'Date & guests', 'When, where, and how many people are eating.'], ['02', 'Menu discussion', 'Veg or non-veg, the dishes you want, sweets and hots included.'], ['03', 'Price confirmed', 'Agreed with you before the event. Nothing added later without your word.']].map(([n, h, b]) => (
              <div key={n} data-reveal className="flex gap-6 border-t border-[#DFD1BC] py-6 last:border-b">
                <p className="text-[13px] font-bold tracking-[0.10em] text-[#B64B2D]">{n}</p>
                <div><h2 className="font-display text-[24px] text-[#501B17]">{tr(lang,h)}</h2><p className="mt-1 text-[16px] leading-relaxed text-[#70594A]">{tr(lang,b)}</p></div>
              </div>
            ))}
            <a data-reveal href={`tel:+91${PHONE}`} className="mt-7 inline-flex items-center gap-2.5 text-[17px] font-semibold text-[#B64B2D]"><Phone size={18} /> Prefer to talk? {PHONE}</a>
          </div>
        </div>
      </div>
      <CaterInfo lang={lang} />
    </section>
  )
}

function FeedbackPage({ go, lang }: Ctx) {
  return (
    <section className="pt-[105px] lg:pt-[117px]">
      <div className="mx-auto max-w-[820px] px-5 py-16 text-center lg:py-24">
        <div data-hero-fade><Label>{tr(lang,'Customer feedback')}</Label></div>
        <h1 data-hero-fade className="font-display mt-3 text-[42px] text-[#501B17] lg:text-[64px]">{tr(lang,'Tried our food?')}</h1>
        <p data-hero-fade className="mx-auto mt-5 max-w-[560px] text-[17px] leading-relaxed text-[#70594A]">{tr(lang,'We’d love to hear what you enjoyed. Share your experience with us on WhatsApp. With your permission, we may feature your feedback here.')}</p>
        <div data-hero-fade className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={waLink('Hello Balaji Homefoods, my feedback: ')} target="_blank" rel="noreferrer" className="btn btn-wa"><MessageCircle size={18} /> {tr(lang,'Share feedback on WhatsApp')}</a>
          <button onClick={() => go('products')} className="btn btn-ghost">{tr(lang,'Explore the menu')}</button>
        </div>
      </div>
    </section>
  )
}

function Contact({ lang }: Ctx) {
  const rows: [string, string, string][] = [
    ['Visit us', ADDRESS, MAPS],
    ['Email', EMAIL, `mailto:${EMAIL}`],
    ['Instagram', `@${INSTA}`, `https://www.instagram.com/${INSTA}/`],
    ['Hours', t('open247', lang), ''],
    ['Languages', 'English · తెలుగు · ಕನ್ನಡ', ''],
    ['FSSAI Lic. No.', FSSAI, ''],
  ]
  return (
    <section className="pt-[105px] lg:pt-[117px]">
      <div className="mx-auto max-w-[1280px] px-5 py-10 lg:px-10 lg:py-16">
        <div data-hero-fade><Label>{tr(lang,'Contact Balaji')}</Label></div>
        <h1 data-hero-fade className="font-display mt-3 text-[clamp(34px,9.5vw,42px)] text-[#501B17] lg:text-[76px]">{tr(lang,'Let\'s talk food.')}</h1>
        <a data-hero-fade href={`tel:+91${PHONE}`} className="tnum font-display mt-5 block text-[clamp(31px,9.5vw,64px)] leading-none text-[#501B17] transition hover:text-[#B64B2D]">+91 83103 39167</a>
        <div data-hero-fade className="mt-7 flex flex-wrap gap-3">
          <a href={WA_ORDER} target="_blank" rel="noreferrer" className="btn btn-wa"><MessageCircle size={18} /> {tr(lang,'Message on WhatsApp')}</a>
          <a href={`tel:+91${PHONE}`} className="btn btn-ghost"><Phone size={17} /> {tr(lang,'Call now')}</a>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            {rows.map(([k, v, href]) => (
              <div key={k} data-reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[#DFD1BC] py-5 first:border-t">
                <span className="text-[12px] font-semibold uppercase tracking-[0.10em] text-[#B64B2D]" >{tr(lang,k)}</span>
                {href
                  ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="min-w-0 break-words text-right text-[17px] font-semibold text-[#501B17] transition hover:text-[#B64B2D]">{v}</a>
                  : <span className="text-right text-[17px] font-semibold text-[#501B17]">{v}</span>}
              </div>
            ))}
            <div data-reveal className="mt-6 space-y-3 text-[16px] leading-relaxed text-[#70594A]">
              <p>{tr(lang,'We’ll confirm shipping charges on WhatsApp before dispatch, once we know your delivery area and order.')}</p>
              <p>{tr(lang,'Menu at a glance: 19 sweets (from ₹400), 8 hot items (₹400), 12 pickles (₹500, chicken ₹1,200/kg), 9 podies (₹750), 5 rice items (₹500/kg, hot boxes, order 2 hours before), 4 Non-Veg Handi biryanis and 5 Palle Ruchulu items (cost on WhatsApp) — 62 items in English, Telugu and Kannada.')}</p>
              <p>{tr(lang,'For catering, send event date, guest count, venue and veg/non-veg; menu and price are discussed directly.')}</p>
            </div>
          </div>
          <div data-reveal className="h-fit rounded-2xl bg-[#501B17] p-7 text-[#FCF7ED] sm:p-9">
            <h2 className="font-display text-[32px] leading-[1.15]">{tr(lang,'Order in one message.')}</h2>
            <p className="mt-4 max-w-[440px] text-[16.5px] leading-relaxed text-[#FCF7ED]/88">{tr(lang,'Send these four things and we confirm pack size, shipping and the final total before dispatch:')}</p>
            <ol className="mt-5 space-y-2.5 text-[16px] font-medium text-[#FCF7ED]">
              {['Item names', 'Quantities', 'Delivery area', 'Preferred date'].map((x, i) => (
                <li key={x} className="flex items-center gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#DCA43B] text-[13px] font-bold text-[#DCA43B]" >{i + 1}</span>{tr(lang,x)}</li>
              ))}
            </ol>
            <div className="mt-7">
              <a href={waLink('Hello Balaji Homefoods, I would like to order:\nItems:\nQuantities:\nDelivery area:\nPreferred date:')} target="_blank" rel="noreferrer" className="btn btn-wa btn-full"><MessageCircle size={19} /> {tr(lang,'WhatsApp +91 83103 39167')}</a>
            </div>
            <div className="mt-8 border-t border-[#FCF7ED]/20 pt-6">
              <p className="font-display text-[24px]">{tr(lang,'Tried our food?')}</p>
              <p className="mt-1.5 text-[15.5px] text-[#FCF7ED]/85">{tr(lang,'We would love to hear what you enjoyed.')}</p>
              <a href={waLink('Hello Balaji Homefoods, my feedback: ')} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-[15.5px] font-semibold text-[#DCA43B] hover:text-[#FFFCF6]">{tr(lang,'Share feedback on WhatsApp')} <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
