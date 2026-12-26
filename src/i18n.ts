export type Lang = 'en' | 'te' | 'kn'
export const T: Record<string, Record<Lang, string>> = {
  home: { en: 'Home', te: 'హోమ్', kn: 'ಮುಖಪುಟ' },
  about: { en: 'About Us', te: 'మా గురించి', kn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
  products: { en: 'Products', te: 'ఉత్పత్తులు', kn: 'ಉತ್ಪನ್ನಗಳು' },
  caterers: { en: 'Caterers', te: 'కేటరింగ్', kn: 'ಕೇಟರಿಂಗ್' },
  testimonials: { en: 'Testimonials', te: 'అభిప్రాయాలు', kn: 'ಅಭಿಪ್ರಾಯಗಳು' },
  contact: { en: 'Contact Us', te: 'సంప్రదించండి', kn: 'ಸಂಪರ್ಕಿಸಿ' },
  heroTitle: { en: 'Andhra taste, made like home.', te: 'ఇంటి రుచి, ఆంధ్రా రుచి.', kn: 'ಮನೆಯ ರುಚಿ, ಆಂಧ್ರ ರುಚಿ.' },
  heroSub: { en: 'Sweets, hot items, pickles and podies from Balaji Homefoods — hygienic, tasty, and made with Andhra spices. Catering for your functions too.', te: 'బాలాజీ హోమ్‌ఫుడ్స్ నుండి తీపి, కారం, ఊరగాయలు, పొడులు — శుచిగా, రుచిగా, ఆంధ్రా మసాలాలతో. మీ వేడుకలకు కేటరింగ్ కూడా.', kn: 'ಬಾಲಾಜಿ ಹೋಮ್‌ಫುಡ್ಸ್‌ನಿಂದ ಸಿಹಿ, ಖಾರ, ಉಪ್ಪಿನಕಾಯಿ, ಪುಡಿಗಳು — ಶುಚಿಯಾಗಿ, ರುಚಿಯಾಗಿ, ಆಂಧ್ರ ಮಸಾಲೆಗಳೊಂದಿಗೆ. ನಿಮ್ಮ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಕೇಟರಿಂಗ್ ಕೂಡ.' },
  orderWa: { en: 'Order on WhatsApp', te: 'వాట్సాప్‌లో ఆర్డర్ చేయండి', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ' },
  viewProducts: { en: 'View Products', te: 'ఉత్పత్తులు చూడండి', kn: 'ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ' },
  open247: { en: 'Open 24/7', te: '24/7 తెరిచి ఉంటుంది', kn: '24/7 ತೆರೆದಿರುತ್ತದೆ' },
  add: { en: 'Add', te: 'చేర్చండి', kn: 'ಸೇರಿಸಿ' },
  added: { en: 'Added', te: 'చేర్చబడింది', kn: 'ಸೇರಿಸಲಾಗಿದೆ' },
  yourOrder: { en: 'Your order', te: 'మీ ఆర్డర్', kn: 'ನಿಮ್ಮ ಆರ್ಡರ್' },
  sendOrder: { en: 'Send order on WhatsApp', te: 'వాట్సాప్‌లో ఆర్డర్ పంపండి', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ' },
  shippingNote: { en: 'Shipping charges will be informed after the order.', te: 'ఆర్డర్ తర్వాత షిప్పింగ్ ఛార్జీలు తెలియజేస్తాము.', kn: 'ಆರ್ಡರ್ ನಂತರ ಶಿಪ್ಪಿಂಗ್ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುತ್ತದೆ.' },
  callNow: { en: 'Call Now', te: 'ఇప్పుడే కాల్ చేయండి', kn: 'ಈಗಲೇ ಕರೆ ಮಾಡಿ' },
}
export const t = (k: string, l: Lang) => T[k]?.[l] ?? T[k]?.en ?? k
