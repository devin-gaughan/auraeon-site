import React, { useState, useEffect } from 'react'

const products = [
  {
    title: "The Solar Camping Blueprint",
    tag: "Guide #1 · 31 Pages",
    desc: "Complete guide to off-grid solar power. Panel sizing, battery banks, wiring diagrams, and 3 full setup guides from weekend camper to full-time RV.",
    price: "$29",
    url: "https://auraeon.gumroad.com/l/hvyfjz",
    cover: "/covers/cover_1_solar_blueprint.png"
  },
  {
    title: "Off-Grid Adventure Handbook",
    tag: "Guide #2 · 30 Pages",
    desc: "The complete guide to self-sufficient outdoor living. Solar, water purification, navigation, fire, emergency preparedness, and Leave No Trace.",
    price: "$39",
    url: "https://auraeon.gumroad.com/l/ftxgc",
    cover: "/covers/cover_2_adventure_handbook.png"
  },
  {
    title: "Adventure-Ready Solar Kit Planner",
    tag: "Guide #3 · 24 Pages",
    desc: "Interactive workbook with fill-in worksheets. Energy audit, panel sizing, battery calculator, shopping list, and trip performance logs.",
    price: "$19",
    url: "https://auraeon.gumroad.com/l/nobdsb",
    cover: "/covers/cover_3_solar_planner.png"
  },
  {
    title: "Beginner's Field Guide to Solar Power",
    tag: "Guide #4 · 23 Pages",
    desc: "From sunlight to electricity. How solar cells work, panel types, home solar, economics, and the future of photovoltaic technology.",
    price: "$24",
    url: "https://auraeon.gumroad.com/l/odmipn",
    cover: "/covers/cover_4_beginners_guide.png"
  },
  {
    title: "Solar Tech for the Curious Mind",
    tag: "Guide #5 · 23 Pages",
    desc: "Deep dive into photovoltaic science. Quantum physics, the Shockley-Queisser limit, perovskites, space solar, and speculative frontiers.",
    price: "$19",
    url: "https://auraeon.gumroad.com/l/piaucw",
    cover: "/covers/cover_5_curious_mind.png"
  }
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="/">
          <img src="/logo.png" alt="Auraeon" className="nav-logo" />
        </a>
        <ul className="nav-links">
          <li><a href="#guides">Guides</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="mailto:contact@auraeon.com">Contact</a></li>
          <li><a href="#guides" className="nav-cta">Shop Guides</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <span className="hero-badge">Solar · Outdoor · Adventure</span>
        <h1>Power Your Adventures<br />with <em>Science</em></h1>
        <p className="hero-sub">
          Expert digital guides that bridge the gap between photovoltaic engineering 
          and practical outdoor living. Designed for the curious, built for the adventurous.
        </p>
        <div className="hero-actions">
          <a href="#guides" className="btn-primary">Browse Guides ↓</a>
          <a href="#about" className="btn-secondary">Learn More</a>
        </div>
        <span className="hero-scroll">scroll to explore</span>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-item">
          <div className="num">131</div>
          <div className="label">Pages of Content</div>
        </div>
        <div className="trust-item">
          <div className="num">5</div>
          <div className="label">Expert Guides</div>
        </div>
        <div className="trust-item">
          <div className="num">30+</div>
          <div className="label">Photos & Diagrams</div>
        </div>
        <div className="trust-item">
          <div className="num">$19</div>
          <div className="label">Starting Price</div>
        </div>
      </div>

      {/* PRODUCTS */}
      <section className="products-section" id="guides">
        <div className="section-header">
          <div className="eyebrow">Digital Library</div>
          <h2>The Auraeon Guide Collection</h2>
          <p>
            Every guide is grounded in real science, packed with practical advice, 
            and designed to make complex topics genuinely accessible.
          </p>
        </div>
        <div className="products-grid">
          {products.map((p, i) => (
            <a href={p.url} target="_blank" rel="noopener noreferrer" key={i} className="product-card">
              <img src={p.cover} alt={p.title} className="product-card-img" />
              <div className="product-card-body">
                <div className="product-card-tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="product-card-footer">
                  <span className="product-price">{p.price}</span>
                  <span className="product-btn">Get the Guide →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* DISCOUNT BANNER */}
      <div className="discount-banner">
        <h3>Launch Special: 50% Off Any Guide</h3>
        <p>Use the code below at checkout for half off your first purchase.</p>
        <div className="discount-code">ADVENTURE50</div>
      </div>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="section-header">
          <div className="eyebrow">About Auraeon</div>
          <h2>Science Meets Adventure</h2>
        </div>
        <div className="about-content">
          <p>
            Auraeon was founded on a simple belief: the best outdoor experiences 
            are built on a foundation of real understanding. Not marketing buzzwords. 
            Not forum opinions. Actual physics, engineering, and field-tested knowledge.
          </p>
          <p>
            Our guides are written by engineers who camp, not marketers who google. 
            Every recommendation is grounded in the science of how things actually work — 
            from the photovoltaic effect in your solar panel to the thermodynamics of 
            your camp stove. We explain the "why" so you can make better decisions 
            in the field, not just follow someone else's gear list.
          </p>
          <p>
            Based in Vancouver, WA. Powered by curiosity and sunlight.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <img src="/logo.png" alt="Auraeon" style={{ height: 36, filter: 'brightness(10)' }} />
            <p>
              Expert digital guides for solar power, off-grid camping, and outdoor 
              adventures. From photovoltaic science to practical system design.
            </p>
          </div>
          <div>
            <h4>Guides</h4>
            <ul className="footer-links">
              <li><a href="https://auraeon.gumroad.com/l/hvyfjz" target="_blank" rel="noopener noreferrer">Solar Camping Blueprint</a></li>
              <li><a href="https://auraeon.gumroad.com/l/ftxgc" target="_blank" rel="noopener noreferrer">Off-Grid Handbook</a></li>
              <li><a href="https://auraeon.gumroad.com/l/nobdsb" target="_blank" rel="noopener noreferrer">Solar Kit Planner</a></li>
              <li><a href="https://auraeon.gumroad.com/l/odmipn" target="_blank" rel="noopener noreferrer">Beginner's Field Guide</a></li>
              <li><a href="https://auraeon.gumroad.com/l/piaucw" target="_blank" rel="noopener noreferrer">Solar Tech Deep Dive</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="mailto:contact@auraeon.com">Contact</a></li>
              <li><a href="https://auraeon.gumroad.com" target="_blank" rel="noopener noreferrer">Gumroad Store</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 Auraeon LLC, Vancouver, WA. All rights reserved.</span>
          <span>contact@auraeon.com</span>
        </div>
      </footer>
    </>
  )
}
