import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, ChevronLeft, ChevronRight, GraduationCap, Languages, MapPin, Medal, Menu, MessageCircle, Pause, Play, Trophy, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { siteConfig } from './config'
import './App.css'

const images = {
  badminton: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1800&q=85',
  sport: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1800&q=85',
  team: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1800&q=85',
}

function PageEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])
  return null
}

const homeSlides = [
  {
    label: 'PROVIX BADMINTON ACADEMY',
    title: <>Train with<br /><em>purpose.</em></>,
    copy: 'Expert-led badminton coaching for every stage of your game.',
    image: siteConfig.retailCategories[0].image,
    alt: siteConfig.retailCategories[0].imageAlt,
    imagePosition: siteConfig.retailCategories[0].imagePosition,
    primary: 'Explore the Academy',
    route: '/academy',
    secondary: 'Meet PROVIX',
    secondaryRoute: '/about',
  },
  {
    label: 'ONE+ SPORTS · PADEL',
    title: <>Find your<br /><em>court.</em></>,
    copy: siteConfig.retailCategories[1].text,
    image: siteConfig.retailCategories[1].image,
    alt: siteConfig.retailCategories[1].imageAlt,
    imagePosition: siteConfig.retailCategories[1].imagePosition,
    primary: 'Explore Padel',
    route: '/retail',
    secondary: 'Talk to our team',
    secondaryRoute: '/contact',
  },
  {
    label: 'ONE+ SPORTS · SQUASH',
    title: <>Own every<br /><em>corner.</em></>,
    copy: siteConfig.retailCategories[2].text,
    image: siteConfig.retailCategories[2].image,
    alt: siteConfig.retailCategories[2].imageAlt,
    imagePosition: siteConfig.retailCategories[2].imagePosition,
    primary: 'Explore Squash',
    route: '/retail',
    secondary: 'Talk to our team',
    secondaryRoute: '/contact',
  },
  {
    label: 'ONE+ SPORTS · CRICKET',
    title: <>Ready for<br /><em>the moment.</em></>,
    copy: siteConfig.retailCategories[3].text,
    image: siteConfig.retailCategories[3].image,
    alt: siteConfig.retailCategories[3].imageAlt,
    imagePosition: siteConfig.retailCategories[3].imagePosition,
    primary: 'Explore Cricket',
    route: '/retail',
    secondary: 'Talk to our team',
    secondaryRoute: '/contact',
  },
  {
    label: 'ONE+ SPORTS · BASKETBALL',
    title: <>Play above<br /><em>the ordinary.</em></>,
    copy: siteConfig.retailCategories[4].text,
    image: siteConfig.retailCategories[4].image,
    alt: siteConfig.retailCategories[4].imageAlt,
    imagePosition: siteConfig.retailCategories[4].imagePosition,
    primary: 'Explore Basketball',
    route: '/retail',
    secondary: 'Talk to our team',
    secondaryRoute: '/contact',
  },
  {
    label: 'ONE+ SPORTS · PICKLEBALL',
    title: <>Meet your<br /><em>next rally.</em></>,
    copy: siteConfig.retailCategories[5].text,
    image: siteConfig.retailCategories[5].image,
    alt: siteConfig.retailCategories[5].imageAlt,
    imagePosition: siteConfig.retailCategories[5].imagePosition,
    primary: 'Explore Pickleball',
    route: '/retail',
    secondary: 'Talk to our team',
    secondaryRoute: '/contact',
  },
]

function HomePoster() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (paused || hovered || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % homeSlides.length), 6500)
    return () => window.clearInterval(timer)
  }, [hovered, paused])

  function chooseSlide(index: number) {
    setActive((index + homeSlides.length) % homeSlides.length)
    setPaused(true)
  }

  return (
    <section
      className="home-poster"
      aria-label="Featured PROVIX highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setPaused(true)}
    >
      {homeSlides.map((slide, index) => (
        <div
          key={slide.label}
          className={`poster-slide${active === index ? ' active' : ''}`}
          aria-hidden={active !== index}
          inert={active !== index}
        >
          <img className="poster-photo" src={slide.image} alt={slide.alt} loading="eager" style={{ objectPosition: slide.imagePosition }} />
          <div className="poster-content">
            <div className="poster-kicker"><span className="live-dot" />{slide.label}</div>
            <h1>{slide.title}</h1>
            <p>{slide.copy}</p>
            <div className="button-row">
              <Link className="button button-primary" to={slide.route}>{slide.primary}<ArrowRight size={18} /></Link>
              <Link className="button button-glass" to={slide.secondaryRoute}>{slide.secondary}<ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className="poster-caption"><MapPin size={14} /><span className="poster-location">UAE</span><span className="poster-divider" /><span className="poster-description">Sports for every stage</span></div>
          <div className="poster-number">{String(index + 1).padStart(2, '0')}<span> / {String(homeSlides.length).padStart(2, '0')}</span></div>
          <img className="poster-watermark" src="/assets/provix-logo.png" alt="PROVIX official logo" />
        </div>
      ))}
      <div className="poster-controls" aria-label="Poster carousel controls">
        <button className="poster-arrow" onClick={() => chooseSlide(active - 1)} aria-label="Previous featured poster"><ChevronLeft size={19} /></button>
        <div className="poster-pagination">
          {homeSlides.map((slide, index) => (
            <button key={slide.label} className={index === active ? 'current' : ''} onClick={() => chooseSlide(index)} aria-label={`Show poster ${index + 1}: ${slide.label}`} aria-current={index === active ? 'true' : undefined}>
              <span>{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
        <button className="poster-arrow" onClick={() => chooseSlide(active + 1)} aria-label="Next featured poster"><ChevronRight size={19} /></button>
        <button className="poster-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play automatic posters' : 'Pause automatic posters'}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </div>
      <div className={`poster-progress${paused || hovered ? ' stopped' : ''}`} key={`${active}-${paused}-${hovered}`} />
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const nav = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/academy', 'Academy'],
    ['/retail', 'ONE+ SPORTS'],
    ['/contact', 'Contact'],
  ] as const

  return (
    <header className="header">
      <Link className="brand" to="/" aria-label="PROVIX home">
        <img src="/assets/provix-logo.png" alt="PROVIX" />
      </Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
        {nav.map(([path, label]) => (
          <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>
        ))}
        <Link className="nav-cta" to="/academy" onClick={() => setOpen(false)}>Join Our Academy</Link>
      </nav>
    </header>
  )
}

function Footer() {
  const year = 2026
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src="/assets/provix-logo.png" alt="PROVIX" />
          <p>Professional sports coaching and sports retail solutions across the UAE and GCC.</p>
        </div>
        <div><h4>Explore</h4><Link to="/about">About PROVIX</Link><Link to="/academy">Badminton Academy</Link><Link to="/retail">ONE+ SPORTS</Link></div>
        <div><h4>Connect</h4><Link to="/contact">Contact Us</Link>{siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}<a href={siteConfig.socialUrl || '#'} target="_blank" rel="noreferrer">Instagram</a></div>
      </div>
      <div className="footer-bottom"><span>© {year} PROVIX. All rights reserved.</span><span>UAE · GCC</span></div>
    </footer>
  )
}

function FloatingContact() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(pathname !== '/' && pathname !== '/academy')

  useEffect(() => {
    const updateVisibility = () => {
      const poster = document.querySelector('.home-poster')
      setVisible(pathname !== '/academy' && (pathname !== '/' || !poster || window.scrollY > poster.getBoundingClientRect().height))
    }
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [pathname])

  if (!visible) return null
  return <WhatsAppButton className="floating-contact" message="Hello PROVIX, I would like to know more about your sports programmes and services." label="Chat with our team" />
}

function WhatsAppButton({ message, label = 'WhatsApp Us', className = '' }: { message: string; label?: string; className?: string }) {
  const href = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`
  return <a className={`button button-whatsapp ${className}`} href={href} target="_blank" rel="noreferrer"><MessageCircle size={18} />{label}</a>
}

function Home() {
  return (
    <>
      <HomePoster />
      <section className="section intro">
        <div className="section-heading reveal"><p className="eyebrow">THE PROVIX GROUP</p><h2>Sport, developed and delivered with purpose.</h2><p className="intro-copy">A connected approach to coaching, athlete growth and sports equipment.</p></div>
        <div className="feature-grid">
          <Link className="feature-card reveal" to="/academy">
            <div className="feature-card-visual"><img src="/Image.jpg" alt="Badminton coaching session" /></div>
            <div className="feature-card-copy">
              <p className="feature-card-kicker">PROVIX ACADEMY</p>
              <h3>Build your game.</h3>
              <p className="feature-card-description">Structured badminton coaching for juniors and adults, from first session to competitive play.</p>
              <span className="feature-card-link">Explore coaching <ArrowRight size={16} /></span>
            </div>
          </Link>
          <Link className="feature-card retail-card reveal" to="/retail">
            <div className="feature-card-visual feature-card-mosaic" aria-hidden="true">
              {siteConfig.retailCategories.map((category) => <img key={category.name} src={category.image} alt="" style={{ objectPosition: category.imagePosition }} />)}
            </div>
            <div className="feature-card-copy">
              <p className="feature-card-kicker">ONE+ SPORTS</p>
              <h3>Gear for every game.</h3>
              <p className="feature-card-description">Explore equipment for badminton, padel, squash and cricket, all in one place.</p>
              <span className="feature-card-link">Explore retail <ArrowRight size={16} /></span>
            </div>
          </Link>
        </div>
      </section>
      <section className="section expertise">
        <div className="expertise-layout">
          <div className="expertise-intro">
            <p className="eyebrow">OUR EXPERTISE</p>
            <div>
              <h2>From first session to next-level performance.</h2>
              <p>One connected approach to developing players and helping them find the right gear for every game.</p>
            </div>
            <div className="expertise-brands"><span>PROVIX ACADEMY</span><span>ONE+ SPORTS</span></div>
          </div>
          <div className="expertise-grid">
            {[
              ['Professional Badminton Coaching', 'Build technique, movement and match confidence with structured coaching.'],
              ['Kids Sports Development', 'Age-appropriate sessions that grow coordination, focus and a love of sport.'],
              ['Adult Coaching', 'Flexible training shaped around your goals, pace and experience.'],
              ['Individual Training', 'Focused one-to-one sessions tailored to your game and progress.'],
              ['Sports Equipment', 'Find quality gear and accessories for practice, competition and beyond.'],
              ['UAE & GCC Retail', 'Supporting players and teams across the UAE and the wider region.'],
            ].map(([title, description], i) => (
              <article className="expertise-card reveal" key={title}>
                <span className="expertise-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section partner">
        <div className="partner-logo"><img src="/assets/one-sports-logo.jpg" alt="ONE+ SPORTS" /></div>
        <div><p className="eyebrow">PROVIX RETAIL PARTNER</p><h2>Everything sport.<br />All in one place.</h2><p>Explore a wide range of sports equipment and accessories through ONE+ SPORTS.</p><Link className="text-link" to="/retail">Explore ONE+ SPORTS <ArrowRight size={18} /></Link></div>
      </section>
      <section className="final-cta"><p className="eyebrow">START YOUR JOURNEY</p><h2>Ready to elevate your game?</h2><p>Whether you’re looking to train, equip your team or learn more about PROVIX, start a conversation with us.</p><div className="button-row"><Link className="button button-primary" to="/academy">Join Our Academy <ArrowRight size={18} /></Link><Link className="button button-outline" to="/contact">Contact Our Team</Link></div></section>
    </>
  )
}

function About() {
  return (
    <>
      <PageBanner eyebrow="WHO WE ARE" title="Building sport with purpose." copy="PROVIX is a UAE-based sports company bringing together coaching and sports retail." image={images.team} />
      <section className="section two-col"><div><p className="eyebrow">COMPANY OVERVIEW</p><h2>A connected sports organisation.</h2></div><div><p>PROVIX operates at the intersection of athlete development and sports retail. Through its badminton academy and partnership with ONE+ SPORTS, the company serves athletes, families and sports enthusiasts across the UAE and GCC.</p></div></section>
      <section className="values"><article><span>01</span><h3>Our Vision</h3><p>To create meaningful opportunities for people to participate, improve and excel through sport.</p></article><article><span>02</span><h3>Our Mission</h3><p>To deliver professional coaching and accessible sports solutions with commitment and integrity.</p></article><article><span>03</span><h3>Our Values</h3><p>Excellence, development, service and a lasting respect for sport.</p></article></section>
      <section className="section partnership"><img src="/assets/one-sports-logo.jpg" alt="ONE+ SPORTS" /><div><p className="eyebrow">PROVIX × ONE+ SPORTS</p><h2>Coaching and equipment, working together.</h2><p>Our partnership connects performance development with quality sporting equipment.</p><Link className="text-link" to="/retail">Discover the partnership <ArrowRight size={18} /></Link></div></section>
    </>
  )
}

function PageBanner({ eyebrow, title, copy, image }: { eyebrow: string; title: string; copy: string; image: string }) {
  return <section className="page-banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(5,21,49,.94), rgba(5,21,49,.35)), url(${image})` }}><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></div></section>
}

function AcademyCoachProfile() {
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null)
  const coachingHistory = [
    { role: 'Head Coach, Badminton Department', organisation: 'Ajman University', period: '2026–2027' },
    { role: 'Head Coach', organisation: 'Alraed Sports, Abu Dhabi', period: '2024–2026' },
    { role: 'Head Coach', organisation: 'Alraed Sports, Dubai', period: '2023–2024' },
    { role: 'Head Coach', organisation: 'Indian Social Cultural Centre, Fujairah / Kalba', period: '2022–2023' },
    { role: 'Head Coach', organisation: 'Indian Social Club, Ras Al Khaimah', period: '2021–2022' },
    { role: 'Senior Coach', organisation: 'Bangalore, India', period: '2018–2019' },
  ]
  const uaeResults = [
    'UAE Fire Rallies Senior Tour — MD 35 runner-up, 2026',
    'Emirates NBD UAE Badminton Seniors Elite Tour — MD 35 runner-up, 2026',
    'ISC Abu Dhabi Badminton Championship — runner-up, 2024',
    'Shuttle Time Dubai Badminton Championship — runner-up, 2023',
    'AE Badminton Federation Open 80+ Championship — runner-up, 2021',
    'Indian Club Dubai Air Badminton Open — runner-up, 2018',
    'Seven Sees Badminton Championship — winner, 2018',
    'Umm Al Quwain Indian Association Open Badminton Championship — winner, 2018',
  ]
  const qualifications = [
    { name: 'BWF Level 1 Coaching Certification', detail: 'August 2022', issuer: 'Badminton World Federation' },
    { name: 'NS-NIS India SAI Certified', detail: 'May 2026 · Bangalore SAI Centre', issuer: 'Sports Authority of India' },
    { name: 'Strength & Conditioning Level 1', detail: '2025', issuer: 'International University Strength and Conditioning Association (IUSCA)' },
  ]
  const experienceHighlights = [
    { label: 'HEAD COACH EXPERIENCE', value: '8 years', detail: 'Eight years of head coaching across badminton programmes in India and the UAE.', position: 'experience' },
    { label: 'COACHING LEADERSHIP', value: '6 appointments', detail: 'Head Coach and Senior Coach roles across India and the UAE.', position: 'leadership' },
    { label: 'BWF WORLD MD RANK', value: 'Career best 497', detail: 'World Men’s Doubles ranking · BWF ID 41947 · UAE.', position: 'ranking' },
    { label: 'UAE CHAMPIONSHIPS', value: 'Two title wins', detail: 'Winner · Seven Sees Championship, 2018; winner · Umm Al Quwain Indian Association Open, 2018.', position: 'winner' },
  ]

  return (
    <div className="coach-profile">
      <section className="coach-hero" aria-labelledby="coach-name">
        <div className="coach-hero-copy">
          <p className="eyebrow">PROVIX ACADEMY · LEADERSHIP</p>
          <h2 id="coach-name">Mithun<br /><span>Pilakka.</span></h2>
          <p className="coach-title">CEO &amp; Head Coach</p>
          <p className="coach-bio">A coach, competitor and leader. Mithun brings nearly eight years of experience to building athletes with sound technique, physical readiness and the confidence to compete.</p>
          <p className="coach-bio">As CEO of PROVIX, he leads with the same belief that shapes his coaching: progress is built one purposeful session at a time.</p>
          <div className="coach-contact-links">
            <a href="https://www.instagram.com/mithunpilakka/" target="_blank" rel="noreferrer">Follow Mithun on Instagram <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="coach-portrait">
          <div className="coach-portrait-orbit" aria-hidden="true" />
          <img src="/assets/Subject.png" alt="Mithun Pilakka, PROVIX CEO and head coach" />
          <span className="coach-portrait-caption"><span className="coach-status-dot" />LEADERSHIP · PERFORMANCE · PURPOSE</span>
          {experienceHighlights.map((highlight, index) => {
            const isActive = activeHighlight === index
            return (
              <button
                type="button"
                key={highlight.position}
                className={`coach-orbit-card coach-orbit-card--${highlight.position}${isActive ? ' is-active' : ''}`}
                aria-expanded={isActive}
                aria-controls={`coach-highlight-detail-${index}`}
                aria-label={`${highlight.label}: ${highlight.value}. ${isActive ? 'Hide' : 'Show'} details`}
                onClick={() => setActiveHighlight(isActive ? null : index)}
              >
                <span className="coach-orbit-label">{highlight.label}</span>
                <strong>{highlight.value}</strong>
                <span className="coach-orbit-detail" id={`coach-highlight-detail-${index}`} aria-hidden={!isActive}>{highlight.detail}</span>
                <span className="coach-orbit-action">{isActive ? 'Close detail' : 'Explore detail'} <span aria-hidden="true">{isActive ? '−' : '+'}</span></span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="coach-experience" aria-labelledby="coach-experience-title">
        <div className="coach-experience-heading">
          <div><p className="eyebrow">COACHING EXPERIENCE</p><h3 id="coach-experience-title">A career built around athlete development.</h3></div>
          <p>From senior coaching in Bangalore to leading badminton programmes in the UAE, each role adds a new chapter to Mithun’s work on court.</p>
        </div>
        <div className="coach-details">
          <div className="coach-history">
            <div className="coach-section-heading">
              <p className="eyebrow">CAREER TIMELINE</p>
              <h3>Leading from the front.</h3>
            </div>
            <ol className="coach-timeline">
              {coachingHistory.map((item) => (
                <li key={`${item.organisation}-${item.period}`}>
                  <span className="coach-timeline-period">{item.period}</span>
                  <div><h4>{item.organisation}</h4><p>{item.role}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="coach-specialisms">
            <p className="eyebrow">COACHING APPROACH</p>
            <h3>More than technique.</h3>
            <p>Good coaching sees the whole athlete. Mithun’s work brings the key pieces of development together:</p>
            <ul>
              <li><span><BriefcaseBusiness size={17} /></span><div><strong>Leadership &amp; team management</strong><p>Building a focused, supportive team culture.</p></div></li>
              <li><span><Medal size={17} /></span><div><strong>Fitness &amp; conditioning</strong><p>Developing physical readiness alongside court skills.</p></div></li>
              <li><span><Award size={17} /></span><div><strong>Talent &amp; athlete development</strong><p>Recognising potential and supporting steady progress.</p></div></li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="coach-achievements" aria-labelledby="coach-achievements-title">
        <div className="coach-achievements-heading">
          <div><p className="eyebrow">COMPETITIVE RECORD</p><h3 id="coach-achievements-title">Earned through<br />every rally.</h3></div>
          <p>From UAE podium finishes to international competition, Mithun’s playing experience informs the perspective he brings to coaching.</p>
        </div>
        <div className="coach-results-grid">
          <article className="coach-results-card">
            <div className="coach-results-title"><Trophy size={21} /><div><span>UAE</span><h4>Championship results</h4></div></div>
            <ul>{uaeResults.map((result) => <li key={result}>{result}</li>)}</ul>
          </article>
          <article className="coach-results-card coach-international-card">
            <div className="coach-results-title"><Medal size={21} /><div><span>INTERNATIONAL</span><h4>On the world stage</h4></div></div>
            <ul>
              <li>Apacs Kazakhstan International Series — quarter-finalist, 2023</li>
              <li>Manama Bahrain International Challenge — participant, 2023</li>
            </ul>
            <div className="coach-results-note">Competitive experience across UAE and international badminton.</div>
          </article>
        </div>
      </section>

      <section className="coach-credentials">
        <div className="coach-credentials-heading">
          <p className="eyebrow">QUALIFICATIONS &amp; BACKGROUND</p>
          <h3>Committed to<br />getting better.</h3>
          <p>Professional training, a multidisciplinary education and a global outlook underpin Mithun’s work with athletes.</p>
        </div>
        <div className="coach-qualifications">
          {qualifications.map((qualification) => (
            <article key={qualification.name}>
              <span className="coach-qualification-icon"><GraduationCap size={19} /></span>
              <div><h4>{qualification.name}</h4><p>{qualification.issuer}</p><span>{qualification.detail}</span></div>
            </article>
          ))}
          <article className="coach-languages">
            <span className="coach-qualification-icon"><Languages size={19} /></span>
            <div><h4>Languages</h4><p>English · Hindi · Tamil</p></div>
          </article>
          <article className="coach-contact-card">
            <span className="coach-qualification-icon"><MessageCircle size={19} /></span>
            <div><h4>Get in touch</h4><a href="tel:+971508937075">+971 50 893 7075</a><a href="mailto:mithunpilaka@gmail.com">mithunpilaka@gmail.com</a></div>
          </article>
        </div>
      </section>

      <section className="coach-education">
        <div><p className="eyebrow">EDUCATION</p><h3>A broad foundation.</h3></div>
        <ul>
          <li><strong>Diploma in Computer &amp; Hardware</strong><span>Nirmalagiri College, Kannur, Kerala</span></li>
          <li><strong>Microsoft Certified IT Professional</strong></li>
          <li><strong>CNC Programmer cum Operator</strong><span>Government ITI, Kannur</span></li>
          <li><strong>Higher Secondary</strong><span>Board of Secondary Education, Kerala State</span></li>
          <li><strong>SSLC</strong><span>Board of Examination, Kerala State</span></li>
        </ul>
      </section>
    </div>
  )
}

function Academy() {
  const [faq, setFaq] = useState<number | null>(0)
  const faqs = [
    ['What age groups can join?', 'Programme suitability varies by level and individual needs. Contact us to discuss the appropriate option.'],
    ['Do you offer beginner coaching?', 'Yes. Beginner and foundation coaching is available across suitable programmes.'],
    ['Are adult sessions available?', 'Yes. Adult coaching options include beginner-friendly and skill-development sessions.'],
    ['Can I book individual coaching?', 'Yes. One-on-one personal coaching enquiries can be made directly through the contact options.'],
    ['How can I enquire about schedules?', 'Use the WhatsApp or contact form to request current programme and schedule information.'],
  ]
  return (
    <>
      <PageBanner eyebrow="PROVIX BADMINTON ACADEMY" title="Develop Your Game. Elevate Your Performance." copy="Professional badminton coaching designed to build skills, confidence and performance." image={images.badminton} />
      <section className="section academy-intro"><div><p className="eyebrow">COACHING PROGRAMMES</p><h2>Training with direction.</h2></div><div><p>Choose a programme that fits your age, experience and goals. Each pathway is built around developing your game through badminton.</p></div></section>
      <AcademyCoachProfile />
      <section className="programmes">
        {siteConfig.academyPrograms.map((program, i) => (
          <article className={i === 4 ? 'personal' : ''} key={program.name}>
            <div className="program-image"><img src={program.image} alt={program.imageAlt} loading="lazy" style={{ objectPosition: program.imagePosition }} /><span>0{i + 1}</span></div>
            <div className="program-copy"><p className="eyebrow">BADMINTON PROGRAMME</p><h3>{program.name}</h3><p>{program.text}</p></div>
          </article>
        ))}
      </section>
      <section className="academy-enquiry"><div><p className="eyebrow">YOUR NEXT STEP</p><h2>Find the right programme for you.</h2><p>Tell us what you’re looking for and the PROVIX team can help you choose a coaching pathway.</p></div><WhatsAppButton message="Hello PROVIX, I am interested in badminton coaching. Could you help me choose the right programme?" label="Enquire About Coaching" /></section>
      <section className="section faq"><div><p className="eyebrow">ACADEMY FAQ</p><h2>Questions, answered.</h2></div><div className="faq-list">{faqs.map(([q, a], i) => <article key={q}><button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}><span>{q}</span><b>{faq === i ? '−' : '+'}</b></button>{faq === i && <p>{a}</p>}</article>)}</div></section>
    </>
  )
}

function Retail() {
  const [slide, setSlide] = useState(0)
  const slides = siteConfig.retailCategories
  useEffect(() => {
    const timer = window.setInterval(() => setSlide(s => (s + 1) % slides.length), 5000)
    return () => window.clearInterval(timer)
  }, [slides.length])

  const cricketCategories = ['Cricket bats and pads', 'Batting gloves and helmets', 'Protective gear and cricket shoes', 'Bags, balls and wicket-keeping equipment', 'Training accessories and cricket essentials', 'Equipment enquiries for players and teams']
  return (
    <>
      <PageBanner eyebrow="ONE+ SPORTS" title="Your Game. Your Gear. Your Advantage." copy="Quality sports equipment and accessories for players across the UAE and GCC." image={images.team} />
      <section className="carousel" aria-label="Promotional offers">
        {slides.map((category, i) => <article key={category.name} className={slide === i ? 'slide active' : 'slide'} style={{ backgroundImage: `linear-gradient(90deg, rgba(6,20,43,.88) 0%, rgba(6,20,43,.48) 56%, rgba(6,20,43,.12) 100%), linear-gradient(0deg, rgba(6,20,43,.32), transparent 42%), url(${category.image})`, backgroundPosition: category.imagePosition }} aria-hidden={slide !== i} inert={slide !== i}><div><p>ONE+ SPORTS · {category.name.toUpperCase()}</p><h2>{category.name}, ready for play.</h2><span>{category.text}</span><WhatsAppButton message={`Hello ONE+ SPORTS, I would like to enquire about ${category.name} equipment.`} label={`Ask about ${category.name}`} /></div></article>)}
        <button className="carousel-arrow prev" onClick={() => setSlide((slide - 1 + slides.length) % slides.length)} aria-label="Previous slide"><ChevronLeft /></button>
        <button className="carousel-arrow next" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide"><ChevronRight /></button>
        <div className="dots">{slides.map((_, i) => <button key={i} onClick={() => setSlide(i)} className={slide === i ? 'active' : ''} aria-label={`Go to slide ${i + 1}`} />)}</div>
      </section>
      <section className="section sports-range">
        <div className="sports-range-heading">
          <div><p className="eyebrow">SHOP BY SPORT</p><h2>Every sport, its own collection.</h2></div>
          <p>Explore dedicated collections for training, match day and everything in between.</p>
        </div>
        <div className="sport-sections">
          {siteConfig.retailCategories.map((category, i) => (
            <article className={`sport-section sport-section-${category.slug}`} id={`sport-${category.slug}`} key={category.slug}>
              <div className="sport-section-copy">
                <p className="eyebrow">0{i + 1} / ONE+ SPORTS</p>
                <h3>{category.name}</h3>
                <p>{category.text}</p>
                {category.slug === 'cricket' && <ul className="sport-category-list">{cricketCategories.map((item) => <li key={item}>{item}</li>)}</ul>}
              </div>
              <div className={`sport-gallery sport-gallery-count-${category.gallery.length}`}>
                {category.gallery.map((photo) => <figure className={`sport-gallery-item${photo.contain ? ' sport-gallery-item-contain' : ''}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" style={{ objectPosition: photo.objectPosition }} /></figure>)}
              </div>
            </article>
          ))}
        </div>
        <div className="sports-range-cta">
          <WhatsAppButton message="Hello ONE+ SPORTS, I am interested in sports equipment. Could you help me find the right collection?" label="Enquire About Equipment" />
          <a className="button button-outline" href={siteConfig.retailSocialUrl} target="_blank" rel="noreferrer">ONE+ SPORTS Instagram</a>
        </div>
      </section>
      <section className="shipping"><div><p className="eyebrow">UAE & GCC SHIPPING</p><h2>Serving sports enthusiasts across the region.</h2></div><div><p>Contact our team for UAE service, GCC shipping enquiries, product recommendations and bulk orders.</p><WhatsAppButton message="Hello ONE+ SPORTS, I would like to enquire about product availability and shipping." /></div></section>
      <section className="section store"><div><p className="eyebrow">VISIT OUR STORE</p><h2>ONE+ SPORTS<br />Ras Al Khaimah</h2><p>{siteConfig.storeAddress}</p><div className="button-row"><a className="button button-primary" href="https://maps.google.com/?q=Ras+Al+Khaimah+United+Arab+Emirates" target="_blank" rel="noreferrer">Get Directions</a><WhatsAppButton message="Hello ONE+ SPORTS, I would like to visit your store." /></div></div><div className="map-placeholder"><span>MAP</span><p>Ras Al Khaimah, UAE</p></div></section>
    </>
  )
}

function Contact() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const fields = [
      `Name: ${String(data.get('name') || '').trim()}`,
      `Email: ${String(data.get('email') || '').trim() || 'Not provided'}`,
      `Phone: ${String(data.get('phone') || '').trim() || 'Not provided'}`,
      `Enquiry type: ${String(data.get('type') || '').trim()}`,
      `Subject: ${String(data.get('subject') || '').trim() || 'Not provided'}`,
      `Message: ${String(data.get('message') || '').trim()}`,
    ]
    const message = `Hello PROVIX, I have an enquiry.\n\n${fields.join('\n')}`
    const href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageBanner eyebrow="CONTACT PROVIX" title="Let’s talk sports." copy="Find the right team for your coaching, product or partnership enquiries." image={images.sport} />
      <section className="section contact-layout">
        <aside><p className="eyebrow">CONTACT OPTIONS</p><h2>How can we help?</h2><div className="contact-options"><article><span>01</span><h3>General Enquiries</h3><p>Company, partnerships and general questions.</p></article><article><span>02</span><h3>Academy Enquiries</h3><p>Coaching programmes and training information.</p></article><article><span>03</span><h3>Retail Enquiries</h3><p>Products, equipment recommendations and shipping.</p></article></div></aside>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-grid">
            <label>Full Name<input name="name" placeholder="Your name" autoComplete="name" required /></label>
            <label>Email Address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
            <label>Phone Number<input name="phone" type="tel" placeholder="+971" autoComplete="tel" /></label>
            <label>Enquiry Type<select name="type" defaultValue="General"><option>General</option><option>Academy</option><option>Retail</option><option>Partnership</option></select></label>
            <label className="full">Subject<input name="subject" placeholder="How can we help?" /></label>
            <label className="full">Message<textarea name="message" rows={6} placeholder="Tell us about your enquiry" required /></label>
          </div>
          <p className="contact-form-note">WhatsApp will open with your enquiry ready for you to send.</p>
          <button className="button button-primary" type="submit"><MessageCircle size={18} />Continue to WhatsApp</button>
        </form>
      </section>
    </>
  )
}

function NotFound() {
  return <section className="not-found"><p className="eyebrow">404</p><h1>Page not found.</h1><Link className="button button-primary" to="/">Return Home</Link></section>
}

export default function App() {
  return (
    <>
      <PageEffects /><Header />
      <main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/academy" element={<Academy />} /><Route path="/retail" element={<Retail />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main>
      <FloatingContact />
      <Footer />
    </>
  )
}
