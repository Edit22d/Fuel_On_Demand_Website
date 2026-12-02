import { useEffect, useState } from 'react'

// Respect the site's base path (/Fuel_On_Demand_Website/) so the logo loads everywhere
const BASE = import.meta.env.BASE_URL
const LOGO = `${BASE}assets/logo-emblem.png`

// Each page lives at its own address, e.g. #/how, #/features
const routes = ['home', 'how', 'features', 'safety', 'partners', 'faq', 'download'] as const
type Route = (typeof routes)[number]
const hrefFor = (route: Route) => (route === 'home' ? '#/' : `#/${route}`)
function readRoute(): Route {
  const name = window.location.hash.replace(/^#\/?/, '')
  return (routes as readonly string[]).includes(name) ? (name as Route) : 'home'
}

type IconName = 'arrow' | 'calendar' | 'check' | 'clock' | 'drop' | 'menu' | 'pin' | 'shield' | 'star' | 'wallet' | 'x'

const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></>,
  check: <path d="m5 12 4 4L19 7"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  drop: <path d="M12 3c3 4 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 3-6 6-10Z"/>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></>,
  shield: <><path d="m12 3 8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z"/><path d="m9 12 2 2 4-4"/></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h5M3 10h18"/></>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const features = [
  ['pin', 'Exact-location delivery', 'Drop a pin wherever you are parked and we will come directly to you.'],
  ['shield', 'Certified & metered', 'Every delivery uses sealed, calibrated equipment handled by verified professionals.'],
  ['clock', 'Live arrival tracking', 'Follow your delivery in real time with accurate updates from dispatch to arrival.'],
  ['wallet', 'Simple secure payments', 'Pay safely in the app with a clear total shown before you confirm.'],
] as const

const faqs = [
  ['How quickly can fuel arrive?', 'Most deliveries arrive within 12–20 minutes, depending on your location and current traffic. You can track your delivery live in the app.'],
  ['What types of fuel can I order?', 'Choose from premium petrol, ultra diesel and high-performance fuel. The app confirms compatibility with your saved vehicle.'],
  ['Is each delivery safely measured?', 'Yes. Fuel is transported in certified containers and dispensed through sealed, calibrated metering equipment.'],
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRoute())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const current = (r: Route) => (route === r ? 'page' : undefined)

  return (
    <div className="app-shell">
      <nav className="nav">
        <div className="wrap nav-inner">
          <a href={hrefFor('home')} className="brand" aria-label="FuelUp">
            <img src={LOGO} alt="" />
            <span>Fuel<span>Up</span></span>
          </a>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href={hrefFor('how')} aria-current={current('how')} onClick={() => setMenuOpen(false)}>How it works</a>
            <a href={hrefFor('features')} aria-current={current('features')} onClick={() => setMenuOpen(false)}>Features</a>
            <a href={hrefFor('safety')} aria-current={current('safety')} onClick={() => setMenuOpen(false)}>Safety</a>
            <a href={hrefFor('partners')} aria-current={current('partners')} onClick={() => setMenuOpen(false)}>Partners</a>
            <a href={hrefFor('faq')} aria-current={current('faq')} onClick={() => setMenuOpen(false)}>FAQ</a>
          </div>
          <a href={hrefFor('download')} className="button primary nav-cta">Download the app</a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>
      </nav>

      <main>
        {route === 'home' && (
          <div className="page page-home">
        <header className="hero" id="top">
          <div className="hero-photo" aria-hidden="true" />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span /> Fuel delivery, on demand</div>
              <h1>Running low?<br/><span>We’re already close.</span></h1>
              <p>Fuel delivered safely to your exact location. No queues, no detours—just genuine fuel and a verified professional on the way.</p>
              <div className="actions">
                <a href={hrefFor('download')} className="button primary">Get the app <Icon name="arrow" size={18}/></a>
                <a href={hrefFor('partners')} className="button secondary">Become a partner</a>
              </div>
              <div className="trust-row">
                <span><Icon name="shield" size={17}/> Verified partners</span>
                <span><Icon name="clock" size={17}/> Live tracking</span>
                <span><Icon name="wallet" size={17}/> Secure payments</span>
              </div>
            </div>
          </div>
          <div className="delivery-status">
            <span className="status-icon"><Icon name="pin" /></span>
            <span><small>Delivery status</small><strong>Arriving in 14 minutes</strong></span>
            <i />
          </div>
        </header>

        <section className="proof-strip">
          <div className="wrap">
            <span><Icon name="pin"/>Delivered to your exact spot</span>
            <span><Icon name="shield"/>Certified delivery partners</span>
            <span><Icon name="calendar"/>Order now or schedule</span>
            <span><Icon name="star"/>Rewards on every order</span>
          </div>
        </section>

          </div>
        )}

        {route === 'how' && (
          <div className="page page-how">
        <section className="section light" id="how">
          <div className="wrap">
            <div className="section-heading">
              <div className="eyebrow">How it works</div>
              <h2>From running low to back on the road.</h2>
              <p>No station visits. Build your order in a few taps and we handle the rest.</p>
            </div>
            <div className="steps">
              {[
                ['01', 'Choose your fuel', 'Select the right fuel and the amount your vehicle needs.'],
                ['02', 'Pin your location', 'Use your live position or select a safe delivery point.'],
                ['03', 'Track your driver', 'Watch your verified delivery partner approach in real time.'],
                ['04', 'Refuel & go', 'Your fuel is metered, delivered safely and confirmed in-app.'],
              ].map(([number, title, text]) => (
                <article className="step-card" key={number}>
                  <span className="step-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Icon name="arrow" />
                </article>
              ))}
            </div>
          </div>
        </section>

          </div>
        )}

        {route === 'features' && (
          <div className="page page-features">
        <section className="section dark" id="features">
          <div className="wrap feature-layout">
            <div className="section-heading">
              <div className="eyebrow">A better way to refuel</div>
              <h2>Everything you need, wherever you stop.</h2>
              <p>Built around reliability, clarity, and your safety from the moment you order.</p>
            </div>
            <div className="feature-grid">
              {features.map(([icon, title, text]) => (
                <article className="feature-card" key={title}>
                  <span className="feature-icon"><Icon name={icon}/></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

          </div>
        )}

        {route === 'safety' && (
          <div className="page page-safety">
        <section className="delivery-banner" id="safety">
          <div className="rider-photo" aria-hidden="true" />
          <div className="wrap rider-inner">
            <div className="rider-copy">
              <div className="eyebrow"><span /> Safe delivery, wherever you are</div>
              <h2>Real help. Right where you need it.</h2>
              <p>Whether you are stuck roadside or simply short on time, a trained delivery professional brings certified fuel directly to your vehicle.</p>
              <ul>
                <li><Icon name="check"/> Sealed and calibrated equipment</li>
                <li><Icon name="check"/> Trained, verified delivery partners</li>
                <li><Icon name="check"/> Full trip and delivery tracking</li>
              </ul>
              <a href={hrefFor('download')} className="button primary">Order fuel now <Icon name="arrow" size={18}/></a>
            </div>
          </div>
        </section>

          </div>
        )}

        {route === 'partners' && (
          <div className="page page-partners">
        <section className="section partner" id="partners">
          <div className="wrap partner-grid">
            <div>
              <div className="eyebrow">Partner with us</div>
              <h2>Deliver more than fuel. Deliver peace of mind.</h2>
            </div>
            <div>
              <p>Join our network of trained delivery professionals. Work flexibly, access smart routing, and earn with every safe delivery.</p>
              <a href={hrefFor('download')} className="text-link">Register as a delivery partner <Icon name="arrow" size={18}/></a>
            </div>
          </div>
        </section>

          </div>
        )}

        {route === 'faq' && (
          <div className="page page-faq">
        <section className="section faq-section" id="faq">
          <div className="wrap faq-layout">
            <div className="section-heading">
              <div className="eyebrow">Good to know</div>
              <h2>Your questions, answered.</h2>
              <p>Everything you need to order confidently.</p>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <article className={`faq-item ${faqOpen === index ? 'open' : ''}`} key={question}>
                  <button onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} aria-expanded={faqOpen === index}>
                    {question}<span>{faqOpen === index ? '−' : '+'}</span>
                  </button>
                  <div><p>{answer}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

          </div>
        )}

        {route === 'download' && (
          <div className="page page-download">
        <section className="download" id="download">
          <div className="wrap">
            <img src={LOGO} alt="" />
            <div>
              <div className="eyebrow">Ready when you are</div>
              <h2>Fuel that comes to you.</h2>
              <p>Order, pay, and track your first delivery in minutes.</p>
            </div>
            <div className="actions">
              <a className="button primary" href="https://play.google.com" target="_blank" rel="noreferrer">Google Play</a>
              <a className="button secondary" href="https://apps.apple.com" target="_blank" rel="noreferrer">App Store</a>
            </div>
          </div>
        </section>
          </div>
        )}

      </main>

      <footer>
        <div className="wrap footer-inner">
          <a href={hrefFor('home')} className="brand"><img src={LOGO} alt=""/><span>Fuel<span>Up</span></span></a>
          <p>Fuel at your convenience. Anytime, anywhere.</p>
          <span>© 2026 FuelUp</span>
        </div>
      </footer>
    </div>
  )
}
