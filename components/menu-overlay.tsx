'use client'

import { useEffect, useRef, useState } from 'react'
import ProgressiveImage from '@/components/progressive-image'

const sectionImages: Record<string, string> = {
  'a-la-carte': '/a-la-carte-v3.jpg',
  cocktail: '/beverage.jpg',
  wine: '/wine-list-v4.jpg',
  }

const alaCarteItems = [
  { name: 'Sourdough Flour Tortilla, Recado Negro Butter', price: '9' },
  { name: '+ Golden Osetra Caviar', suffix: ' 8g', indent: true, price: '25' },
  { name: 'Chicory, Guacachile, Smoked Manchego, Avocado', price: '27' },
  { name: 'Beef Cecina Tlayuda, Edamame, Salsa Veracruzana, Chapulines', price: '31' },
  { name: 'Scallop Crudo, Pickled Oca, Jicama, Totomoxtle, Celery Root', price: '34' },
  { name: 'Squid Sope, Negi, Komatsuna Pesto, Korean Long Pepper Pipián', price: '32' },
  { name: 'Razor Clams Zarandeadas, Pig Ear Cueritos, Salsa Bilbaina', price: '34' },
  { name: 'Surf Clam a la Diabla Toast, Chinese Sausage, Green Tomato', price: '36' },
  { name: 'Esquites, Mushroom Carnitas, Black Truffle, Mimolette', price: '35' },
  { name: 'Hamachi Collar, Chintextle, Cascabel Aioli, Chives', price: '36' },
  { name: 'Duck Enmoladas, Black Garlic Mole, Chicharron, Cotija', price: '41' },
  { name: 'Dry Aged Duck, Salsify, Korean Long Green Pepper Pipian', price: '54' },
]

const wineByGlass = [
  { category: 'Sparkling', items: [
    { name: 'Andre Heucq, Heritage Brut Nature', desc: 'Pinot Meunier • Champagne, FR', price: '29' },
    { name: 'El Bajio Brut', desc: 'Xarel-lo, Macabeo, Ugni Blanc • Valle de Bernal, MX', price: '19' },
  ]},
  { category: 'White', items: [
    { name: 'Jousset, Premier Rendez-Vous \'23', desc: 'Chenin Blanc • Loire, FR', price: '23' },
    { name: 'Stein, Blauschiefer Trocken \'25', desc: 'Riesling • Mosel, DE', price: '19' },
    { name: 'Bodegas Henri Lurton \'20', desc: 'Sauvignon Blanc • Valle de San Vincente, MX', price: '21' },
  ]},
  { category: 'Skin Contact', items: [
    { name: 'Bruma, Plan B \'20', desc: 'Chardonnay • Valle de Guadalupe, MX — Orange', price: '21' },
    { name: 'Romain Le Bars, Lirac \'25', desc: 'Mourvedre • Rhone, FR — Rosé', price: '19' },
  ]},
  { category: 'Red', items: [
    { name: 'Vinos Pijoan, Anniversari \'24', desc: 'Zindandel • Valle de Guadalupe, MX', price: '21' },
    { name: 'Christian Venier, Printemps \'24', desc: 'Pinot Noir • Loire, FR', price: '23' },
  ]},
  { category: 'Sweet', items: [
    { name: 'Seehof, Westhofen Auslese \'23', desc: 'Riesling, Sylvaner • Rheinhessien, DE • 3oz', price: '20' },
  ]},
  { category: 'Sake', items: [
    { name: 'Kato Sake Works, NY NY', desc: 'Jizake • Brooklyn, NY • 3oz', price: '18' },
  ]},
]

const nonAlcoholicItems = [
  { name: 'Soda de Invierno', desc: 'Watermelon Rind Tepache, Avocado Leaf, Sweet Annie', price: '15' },
  { name: 'Mugicha Iced Tea', desc: 'Toasted Barley, Verjus, Coconut Water', price: '15' },
  { name: 'Jamaica', desc: 'Hibiscus, Licorice', price: '14' },
  { name: 'Unified Ferments', desc: 'Snow Chrysanthemum • Brooklyn, NY', price: '14' },
  { name: 'Copenhagen Sparkling Tea Co', desc: 'Lysegrøn • Copenhagen, DK', price: '18' },
  { name: 'Asahi Super-Dry 0.0', desc: 'Lager • Tokyo, JP', price: '9' },
  { name: 'Mexican Coke', desc: '', price: '4' },
]

const cocktailItems = [
  { name: 'Kaixo', desc: 'House Vermouth, Gin, Forthave Yellow, Club Soda', price: '20' },
  { name: 'San Pedro', desc: 'Mezcal, Lime, Bitter Orange, Agave, Nopales', price: '20' },
  { name: 'Bikina', desc: 'Charanda Añejo, Badger Flame Beet, Scorpion Pepper, Paisilla', price: '20' },
  { name: 'Makawi', desc: 'Sotol, Smoked Grapefruit, Nectarine, Eucalyptus', price: '19' },
  { name: 'Martini Verde', desc: 'Vodka, Tomatillo and Poblano Brine, Cilantro', price: '22' },
  { name: 'Poinsettia', desc: 'Gin, Blanc Vermouth, Cranberry Red Bitter', price: '21' },
  { name: 'Mi Manera', desc: 'Tequila Reposado, Mango Eau de Vie, Tarragon', price: '23' },
  { name: 'Corajudo', desc: 'Licor 43, Pineapple Amaro, Cold Brew, Tonic', price: '20' },
  { name: 'Chela Nana', desc: 'Carta Blanca Lager, Koji Grilled Pineapple, Jalapeño — Available N/A', price: '17' },
]

const destiladosItems = [
  { name: 'Sotol Flight', desc: 'La Higeura Wheeleri, Leiophyllum, Cedrosanum', price: '25' },
  { name: 'Sotol Parejo, Hermanos Arrieta', desc: 'Leiophyllum • Aldama, Chihuahua', price: '14/24' },
  { name: 'Flor del Desierto, Carnei', desc: 'Vension Pechuga, Wheeleri • Madera, Chihuahua', price: '14/24' },
  { name: 'Cinco Sentidos, Reynaldo Alejandro', desc: 'Tobala • Santa Canterina Albarradas, Oaxaca', price: '18/32' },
  { name: 'Lalocura, Eduardo Angeles', desc: 'Cuishe • Santa Catarina Minas, Oaxaca', price: '24/43' },
  { name: 'Caballito Cerrero, Blanco 46', desc: 'Chato • Amatitán, Jalisco', price: '12/22' },
  { name: 'Arette, Extra Añejo', desc: 'Tequila, Jalisco', price: '20/35' },
]

const beerItems = [
  { name: 'Carta Blanca', desc: 'Mexican Lager • Monterrey, MX • 12oz', price: '9' },
  { name: 'Maine Beer Company, Lunch', desc: 'India Pale Ale • Freeport, ME • 16.9oz', price: '14' },
  { name: 'Monstruo de Agua, Sugoi', desc: 'Lemongrass Golden Ale • CDMX, MX • 12oz', price: '11' },
  { name: "Carta Blanca 'Caguama'", desc: 'Mexican Lager • Monterrey, MX • 32oz', price: '26' },
]

interface MenuOverlayProps {
  isOpen: boolean
  onClose: () => void
  scrollToSection?: 'a-la-carte' | 'cocktail' | 'wine'
}

export default function MenuOverlay({ isOpen, onClose, scrollToSection }: MenuOverlayProps) {
  const [activeSection, setActiveSection] = useState<'a-la-carte' | 'cocktail' | 'wine'>('a-la-carte')
  // The header swaps "Menu" for the label of the section currently scrolled
  // up under the sticky header. Empty string means show "Menu".
  const [headerLabel, setHeaderLabel] = useState('')
  // Strictly mobile = below the md (768px) breakpoint, where the nav becomes a
  // hamburger. On mobile every listed text gets +2px.
  const [isMobile, setIsMobile] = useState(false)
  const wineRef = useRef<HTMLDivElement>(null)
  const alaCarteRef = useRef<HTMLDivElement>(null)
  const cocktailRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    if (scrollToSection) {
      const refMap = { 'a-la-carte': alaCarteRef, cocktail: cocktailRef, wine: wineRef }
      const target = refMap[scrollToSection]?.current
      const scrollEl = scrollRef.current
      if (target && scrollEl) {
        // Jump directly within the menu's own scroll container. A smooth
        // scrollIntoView during the overlay's open transition could get
        // interrupted and leave the menu stuck near A La Carte.
        const id = window.setTimeout(() => {
          const offset =
            target.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top + scrollEl.scrollTop
          scrollEl.scrollTop = offset
        }, 50)
        return () => window.clearTimeout(id)
      }
    } else if (scrollRef.current) {
      // Reset any stale scroll position from a previous open so the header
      // starts at "Menu" instead of a section label.
      scrollRef.current.scrollTop = 0
      setHeaderLabel('')
    }
  }, [isOpen, scrollToSection])

  useEffect(() => {
    // The <html> element has overflow-y: scroll, so the scrollbar (and its
    // gutter) is permanently reserved. Toggling body overflow doesn't change
    // the layout width, and the standalone/nav logos share padding so the
    // logo position stays constant when the panel opens.
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const imageEl = imageRef.current
    const scrollEl = scrollRef.current
    if (!imageEl || !scrollEl) return
    const forwardWheel = (e: WheelEvent) => {
      e.preventDefault()
      scrollEl.scrollBy({ top: e.deltaY, behavior: 'auto' })
    }
    imageEl.addEventListener('wheel', forwardWheel, { passive: false })
    return () => imageEl.removeEventListener('wheel', forwardWheel)
  }, [isOpen])

  useEffect(() => {
    const scrollEl = scrollRef.current
    if (!scrollEl) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.section
            if (id === 'a-la-carte' || id === 'cocktail' || id === 'wine') {
              setActiveSection(id as 'a-la-carte' | 'cocktail' | 'wine')
            }
          }
        })
      },
      { root: scrollEl, threshold: 0.15 },
    )
    if (alaCarteRef.current) observer.observe(alaCarteRef.current)
    if (cocktailRef.current) observer.observe(cocktailRef.current)
    if (wineRef.current) observer.observe(wineRef.current)
    return () => observer.disconnect()
  }, [isOpen])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Swap the header "Menu" for the label of the section whose heading has
  // scrolled up past the top of the scroll container (mobile and desktop).
  useEffect(() => {
    const scrollEl = scrollRef.current
    if (!scrollEl || !isOpen) {
      setHeaderLabel('')
      return
    }
    const labels: Record<string, string> = {
      'tasting-menu': 'Tasting Menu',
      'a-la-carte': 'A La Carte',
      cocktail: 'Cocktail',
      destilados: 'Destilados',
      wine: 'Wine by the Glass',
      beer: 'Beer',
      'non-alcoholic': 'Non-Alcoholic',
    }
    const order = ['tasting-menu', 'a-la-carte', 'cocktail', 'destilados', 'wine', 'beer', 'non-alcoholic']
    const onScroll = () => {
      const top = scrollEl.getBoundingClientRect().top
      let current = ''
      for (const id of order) {
        const el = scrollEl.querySelector(`[data-section="${id}"]`) as HTMLElement | null
        if (!el) continue
        // Heading top has crossed above the container top (cut off by the
        // header). Strictly above by a few px so a section that is flush with
        // the top (e.g. right after scrollIntoView on open) doesn't count —
        // its heading is still fully visible, so the header keeps "Menu".
        if (el.getBoundingClientRect().top < top - 4) {
          current = labels[id]
        }
      }
      setHeaderLabel(current)
    }
    onScroll()
    scrollEl.addEventListener('scroll', onScroll, { passive: true })
    return () => scrollEl.removeEventListener('scroll', onScroll)
  }, [isOpen, isMobile])

  const bump = isMobile ? 2 : 0
  const base: React.CSSProperties = { fontSize: `${16 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }
  // On strictly mobile, every section's item text shares one (narrower) max
  // width; on larger screens each section keeps its own wider value.
  const alaCarteNameMax = isMobile ? '320px' : '490px'
  const itemNameMax = isMobile ? '320px' : '420px'
  // Intro paragraphs (a la carte + wine) share a narrower width on mobile.
  const introMax = isMobile ? '440px' : '540px'

  return (
    <div
      className="fixed inset-0 flex flex-col"
      style={{
        zIndex: 60,
        backgroundColor: '#7c7c7c',
        transform: isOpen ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: isOpen ? 'all' : 'none',
      }}
    >
      <style>{`*::-webkit-scrollbar{display:none}`}</style>

      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0 p-6" style={{ paddingTop: 'calc(24px + env(safe-area-inset-top))' }}>
        <h1 className="text-black uppercase" style={{ fontSize: '24px', letterSpacing: '-0.02em', fontWeight: 400 }}>
          {headerLabel || 'Menu'}
        </h1>
        <button
          onClick={onClose}
          className="menu-close nav-link text-black uppercase flex items-center justify-end lg:justify-center cursor-pointer"
          style={{ height: '40px', fontSize: '28px', lineHeight: '1', fontWeight: 400, background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
          aria-label="Close menu"
        >
          X
        </button>
      </div>

      {/* Body */}
      <div className="flex overflow-hidden justify-between" style={{ flex: '1 1 0', minHeight: 0 }}>

        {/* Left — scrollable list */}
        <div
          ref={scrollRef}
          className="overflow-y-auto w-full lg:w-1/2 pr-9 lg:pr-5"
          style={{
            padding: '16px 24px 48px 24px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            letterSpacing: '-0.02em',
          }}
        >
          {/* Tasting Menu — mobile only; on desktop it lives in the dining side panel */}
          {isMobile && (
            <div data-section="tasting-menu" style={{ marginBottom: '56px' }}>
              <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
                Tasting Menu
              </h2>
              <p className="text-black mb-4" style={{ ...base }}>
                At Corima, our Tasting Menu consists of approximately 7-12 courses and is priced at $140 per person.
              </p>
              <p className="text-black mb-4" style={{ ...base }}>
                As of January 5, 2027, our tasting menu will be $162 per person. We look forward to welcoming you to Corima.
              </p>
              <p className="text-black mb-4" style={{ ...base }}>
                The menu is a seasonal expression of what Northern Mexican cuisine means to Chef Fidel Caballero rooted in tradition, shaped by place, but constantly evolving. The menu changes throughout the year, guided by what is freshest and most vibrant at the farmers market, allowing each dish to tell a story through technique, memory, and ingredients. We often refer to this approach as Progressive Mexican: respectful of heritage but open to reinterpretation and discovery.
              </p>
              <p className="text-black mb-2" style={{ ...base }}>
                To accompany your tasting menu, we offer three distinct beverage pairings:
              </p>
              <ul className="text-black mb-4 flex flex-col" style={{ ...base }}>
                <li>Mexican Spirit Pairing - $95</li>
                <li>Traditional Beverage Pairing - $85</li>
                <li>Non-Alcoholic Pairing - $75</li>
              </ul>
              <p className="text-black" style={{ ...base }}>
                We are unable to accommodate most allergies or dietary restrictions but please e-mail{' '}
                <a href="mailto:info@corimanyc.com" className="underline hover:opacity-60 transition">
                  info@corimanyc.com
                </a>{' '}
                and we will do our best to accommodate if possible.
              </p>
            </div>
          )}

          {/* A La Carte */}
          <div ref={alaCarteRef} data-section="a-la-carte">
            <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
              A La Carte
            </h2>
            <p className="text-black mb-6" style={{ ...base, fontSize: '14px', maxWidth: introMax }}>
              Our a la carte menu changes with the seasons and market availability. Below is a sample menu from 12/5/26. Dishes are subject to change.
            </p>
            <div className="flex flex-col">
              {alaCarteItems.map((item, i) => (
                <div key={i} className="flex items-start justify-between py-4">
                  <p
                    className="text-black flex-1 min-w-0"
                    style={{ ...base, maxWidth: alaCarteNameMax, textTransform: 'uppercase', paddingLeft: 'indent' in item && item.indent ? '24px' : 0 }}
                  >
                    {item.name}
                    {'suffix' in item && item.suffix ? (
                      <span style={{ textTransform: 'none' }}>{item.suffix}</span>
                    ) : null}
                  </p>
                  <p className="text-black flex-shrink-0 text-right" style={{ ...base, marginLeft: '40px' }}>
                    {item.price || '—'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cocktail */}
          <div ref={cocktailRef} data-section="cocktail" style={{ marginTop: '56px' }}>
            <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
              Cocktail
            </h2>
            <div className="flex flex-col">
              {cocktailItems.map((item, i) => (
                <div key={i} className="flex items-start justify-between py-4">
                  <div className="flex-1 min-w-0" style={{ maxWidth: itemNameMax }}>
                      <p className="text-black" style={{ ...base, textTransform: 'uppercase' }}>{item.name}</p>
                      <p className="text-black" style={{ ...base, fontSize: `${14 + bump}px`, marginTop: '2px' }}>{item.desc}</p>
                  </div>
                  <p className="text-black flex-shrink-0 text-right" style={{ ...base, marginLeft: '40px' }}>
                    {item.price || '—'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Destilados */}
          <div data-section="destilados" style={{ marginTop: '56px' }}>
            <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
              Destilados <span style={{ textTransform: 'none' }}>1oz / 2oz</span>
            </h2>
            <div className="flex flex-col">
              {destiladosItems.map((item, i) => (
                <div key={i} className="flex items-start justify-between py-4">
                  <div className="flex-1 min-w-0" style={{ maxWidth: itemNameMax }}>
                    <p className="text-black" style={{ ...base, textTransform: 'uppercase' }}>{item.name}</p>
                    <p className="text-black" style={{ ...base, fontSize: `${14 + bump}px`, marginTop: '2px' }}>{item.desc}</p>
                  </div>
                  <p className="text-black flex-shrink-0 text-right" style={{ ...base, marginLeft: '40px' }}>
                    {item.price || '—'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Wine */}
          <div ref={wineRef} data-section="wine" style={{ marginTop: '56px' }}>
            <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
              Wine by the Glass
            </h2>
            <p className="text-black mb-10" style={{ ...base, fontSize: '14px', maxWidth: introMax }}>
              We offer a rotating selection of wines by the glass, which change frequently. We additionally have an extensive list of wines by the bottle, along with our offering of agaves.
            </p>
            {wineByGlass.map((group, gi) => (
              <div key={gi} style={{ marginBottom: '32px' }}>
                <p className="text-black uppercase mb-1" style={{ ...base, fontSize: `${12 + bump}px`, letterSpacing: '0.08em' }}>
                  {group.category}
                </p>
                <div className="flex flex-col">
                  {group.items.map((item, i) => (
                    <div key={i} className="flex items-start justify-between py-3">
                      <div className="flex-1 min-w-0" style={{ maxWidth: itemNameMax }}>
                        <p className="text-black" style={{ ...base, textTransform: 'uppercase' }}>{item.name}</p>
                        <p className="text-black" style={{ ...base, fontSize: `${14 + bump}px`, marginTop: '2px' }}>{item.desc}</p>
                      </div>
                      <p className="text-black flex-shrink-0 text-right" style={{ ...base, marginLeft: '40px' }}>
                        {item.price}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Beer */}
          <div data-section="beer" style={{ marginTop: '56px' }}>
            <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
              Beer
            </h2>
            <div className="flex flex-col">
              {beerItems.map((item, i) => (
                <div key={i} className="flex items-start justify-between py-3">
                  <div className="flex-1 min-w-0" style={{ maxWidth: itemNameMax }}>
                    <p className="text-black" style={{ ...base, textTransform: 'uppercase' }}>{item.name}</p>
                    <p className="text-black" style={{ ...base, fontSize: `${14 + bump}px`, marginTop: '2px' }}>{item.desc}</p>
                  </div>
                  <p className="text-black flex-shrink-0 text-right" style={{ ...base, marginLeft: '40px' }}>
                    {item.price || '—'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Non-Alcoholic */}
          <div data-section="non-alcoholic" style={{ marginTop: '56px' }}>
            <h2 className="text-black uppercase mb-4" style={{ fontSize: `${20 + bump}px`, letterSpacing: '-0.02em', fontWeight: 400 }}>
              Non-Alcoholic
            </h2>
            <div className="flex flex-col">
              {nonAlcoholicItems.map((item, i) => (
                <div key={i} className="flex items-start justify-between py-3">
                  <div className="flex-1 min-w-0" style={{ maxWidth: itemNameMax }}>
                    <p className="text-black" style={{ ...base, textTransform: 'uppercase' }}>{item.name}</p>
                    {item.desc && (
                      <p className="text-black" style={{ ...base, fontSize: `${14 + bump}px`, marginTop: '2px' }}>{item.desc}</p>
                    )}
                  </div>
                  <p className="text-black flex-shrink-0 text-right" style={{ ...base, marginLeft: '40px' }}>
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right — scroll-aware image, top aligned with the section heading */}
        <div
          ref={imageRef}
          className="hidden lg:block flex-shrink-0 relative overflow-hidden"
          style={{ marginRight: '24px', marginTop: '16px', width: '550px', alignSelf: 'flex-start', height: 'calc(100% - 16px)' }}
        >
          {Object.entries(sectionImages).map(([section, src]) => (
            <ProgressiveImage
              key={section}
              src={src}
              alt={section}
              className="absolute inset-0 h-full object-cover transition-opacity duration-700"
              style={{ width: '550px', opacity: activeSection === section ? 1 : 0 }}
            />
          ))}
        </div>

      </div>
    </div>
  )
}
