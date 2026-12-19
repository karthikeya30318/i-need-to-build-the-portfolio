import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Menu, Moon, Send, Sun, X } from 'lucide-react'
import { Button } from './components/ui/button'
import PhotographyPage from './PhotographyPage'

const VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'
const nav = [{ label: 'Home', href: '#home' }, { label: 'About', href: '#about' }, { label: 'Skills', href: '#skills' }, { label: 'Projects', href: '#projects' }, { label: 'Photography', href: '/photography' }, { label: 'Contact', href: '#contact' }]
const projects = [
  { type: 'AI / CONVERSATIONAL APP', title: 'Ryn — AI Chatbot', copy: 'A conversational AI web app with a React interface and FastAPI backend, with optional LangChain helpers for model integrations.', stack: 'React · Vite · Python · FastAPI · LangChain', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/ryn-ai-chatbot' }] },
  { type: 'FULL STACK / EXAM PLATFORM', title: 'ParikshaHub', copy: 'An examination and recruitment platform covering applications and payments, centre allocation, QR-verifiable admit cards, scan processing, scoring, objections, and revisable results.', stack: 'React · TypeScript · Node.js · NATS JetStream', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/ParikshaHub' }] },
  { type: 'SOCIAL IMPACT / WEB', title: 'Donating to Needed', copy: 'A web project focused on helping donations reach people in need.', stack: 'React · Create React App', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/Donating_to_needed' }] },
  { type: 'FINANCE / FULL STACK', title: 'Labhsrot Stock Tracker', copy: 'A stock watchlist and portfolio tracker with stock data, watchlists, portfolio actions, and a Spring Boot backend backed by MySQL.', stack: 'React · Spring Boot · MySQL', repositories: [{ label: 'Frontend repository', href: 'https://github.com/karthikeya30318/labhsrot_frontend' }, { label: 'Backend repository', href: 'https://github.com/karthikeya30318/labhsrot_backend' }] },
  { type: 'FRONT END / WEATHER', title: 'Weather App', copy: 'A React weather application that uses the OpenWeather API to surface current weather information.', stack: 'React · OpenWeather API', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/WeatherApp-built-in-React.Js-uses-openweatherAPI' }] },
  { type: 'FOOD / WEB APP', title: 'Online Food Ordering System', copy: 'A Django-based web application for an online food ordering experience.', stack: 'Django', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/online-food-ordering-system' }] },
  { type: 'PUZZLE / ALGORITHM', title: 'Sudoku Solver', copy: 'Solves a 9×9 Sudoku grid using a backtracking algorithm.', stack: 'Python · Backtracking', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/SUDOKU_SOLVER' }] },
  { type: 'CAREERS / WEB APP', title: 'Way to Work', copy: 'A job portal where job seekers can search and apply for roles, while employers publish listings and manage applicants.', stack: 'Online job portal', repositories: [{ label: 'View GitHub repository', href: 'https://github.com/karthikeya30318/WAY-TO-WORK' }] },
]
const skills = ['Java', 'Spring Boot', 'Python', 'React.js', 'TypeScript', 'FastAPI', 'REST APIs', 'SQL / MySQL', 'Relational Databases', 'Database Design', 'SQL Querying', 'CRUD Operations', 'Generative AI', 'LangChain', 'Computer Vision', 'Gemini API', 'Postman', 'JavaScript', 'Node.js', 'HTML & CSS', 'Git & GitHub', 'API Integration', 'Prompt Engineering', 'Debugging & Testing']
const certificates = [
  { name: 'Google Associate Cloud Engineer', href: 'https://drive.google.com/file/d/15Yl0fjKnEYjjALU1m3BmVYUeDht2WJ5u/view?usp=drive_link' },
  { name: 'Microsoft Certified Azure AI Developer', href: 'https://drive.google.com/file/d/1ZVlm1LruVL9QELZbf18yVEU5mGx3vqeP/view?usp=sharing' },
  { name: 'Salesforce Certified AI Associate', href: 'https://drive.google.com/file/d/1_S4uTpyW7jY5Eu_wxWC8jSPSjtVz2EGX/view?usp=sharing' },
  { name: 'Wipro TalentNext Java Full Stack', href: 'https://drive.google.com/file/d/1ad60h-03sSSFi0gKZ-Wur_PtpS6mlNV2/view?usp=sharing' },
]

function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/photography') return <PhotographyPage />
  return <PortfolioHome />
}

function PortfolioHome() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.animate-on-view')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Portfolio message from ${data.get('name')}`
    const body = `Name: ${data.get('name')}\nReply email: ${data.get('email')}\n\n${data.get('message')}`
    window.location.href = `mailto:karthikeyabanala9@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return <div className="site-shell">
    <header className="site-nav">
      <a className="brand" href="#home" aria-label="Karthikeya Banala home"><img className="brand-icon" src="/study-icon.png" alt="" />Karthikeya Banala<sup>®</sup></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map((item, i) => <a className={i === 0 ? 'active' : ''} href={item.href} key={item.label}>{item.label}</a>)}</nav>
      <div className="nav-actions"><Button variant="glass" className="nav-cta" asChild><a href="#contact">Begin Journey <ArrowUpRight size={14} /></a></Button>
        <Button variant="glass" size="icon" className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</Button>
        <Button variant="glass" size="icon" className="mobile-menu-button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</Button>
      </div>
      {menuOpen && <nav className="mobile-nav liquid-glass" aria-label="Mobile navigation">{nav.map(item => <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}</nav>}
    </header>

    <main>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <video className="hero-video" autoPlay loop muted playsInline aria-hidden="true" poster="" onError={(e) => { e.currentTarget.style.display = 'none' }}><source src={VIDEO} type="video/mp4" /></video>
        <div className="hero-main">
          <div className="hero-content">
            <p className="eyebrow animate-fade-rise"><span className="eyebrow-dot"/> SOFTWARE ENGINEERING · APPLIED AI <span className="eyebrow-line"/></p>
            <h1 id="hero-title" className="animate-fade-rise">Karthikeya<br/><em>Banala</em></h1>
            <p className="hero-copy animate-fade-rise-delay">Software engineer interested in backend systems, full-stack products, and applied AI. I enjoy turning practical ideas into useful software and learning by building.</p>
            <Button variant="glass" size="lg" className="hero-button animate-fade-rise-delay-2" asChild><a href="#projects">Begin Journey <ArrowDown size={16}/></a></Button>
          </div>
        </div>
        <div className="hero-bottom"><span>BUILDING THROUGH CURIOSITY</span><a href="#about">SCROLL TO DISCOVER <ArrowDownRight size={14}/></a><span>JAVA · PYTHON · REACT</span></div>
      </section>

      <section className="intro section-wrap animate-on-view" id="about">
        <div className="section-kicker"><span>01 / THE PERSON</span><span className="kicker-rule"/></div>
        <div className="intro-grid"><div className="intro-lead"><div className="intro-lead-layout"><img className="about-portrait" src="/profile.png" alt="Portrait of Karthikeya Banala" loading="lazy" /><div className="intro-lead-copy"><p className="eyebrow muted-eyebrow">A LITTLE ABOUT ME</p><h2>Thoughtful<br/><em>software.</em></h2><p className="role-label">SOFTWARE ENGINEER · AI ENGINEER INTERN</p></div></div></div><div className="intro-copy"><p className="large-copy">I'm a Computer Science graduate focused on Java backend development, full-stack engineering, and applied AI.</p><p className="muted-copy">As an AI Engineer Intern at TAO Digitals, I worked with Python, computer vision, and Generative AI; built FastAPI endpoints; and integrated Gemini models with LangChain. I enjoy practical problem-solving and building reliable applications.</p><a className="text-link" href="#experience">Explore my experience <ArrowUpRight size={16}/></a></div></div>
        <div className="meta-strip"><span>EDUCATION <b>B.TECH · COMPUTER SCIENCE</b></span><span>FOCUS <b>BACKEND · FULL STACK · AI</b></span><span>OPEN TO <b>SOFTWARE ENGINEERING OPPORTUNITIES</b></span></div>
      </section>

      <section className="skills-section section-wrap animate-on-view" id="skills"><div className="server-leds" aria-hidden="true">{Array.from({length: 112}, (_, i) => { const rackIndex = Math.floor(i / 2); const column = rackIndex % 4; const row = Math.floor(rackIndex / 4); const inset = 2.5 + column * 4.6; const top = 4 + row * 6.8 + ((rackIndex * 7) % 3) * 0.7; const duration = 1.2 + (i % 8) * 0.3; const colors = ['#63e9dc', '#7ac8ff', '#ffc477', '#9e90ff']; const style = { left: i % 2 === 0 ? `${inset}%` : 'auto', right: i % 2 === 1 ? `${inset}%` : 'auto', top: `${top}%`, backgroundColor: colors[i % colors.length], animationDuration: `${duration}s`, animationDelay: `-${((i * 0.43) % duration).toFixed(2)}s` }; return <span key={i} style={style}/> })}</div><div className="section-kicker"><span>02 / THE TOOLKIT</span><span className="kicker-rule"/></div><div className="skills-heading"><h2>Good work starts<br/><em>with good tools.</em></h2><p>Technologies I use across backend, full-stack, and AI application work.</p></div><div className="skill-cloud">{skills.map((skill, i) => <span className={i < 3 ? 'skill-chip featured' : 'skill-chip'} key={skill}>{skill}</span>)}</div><div className="certifications"><p className="eyebrow muted-eyebrow">CERTIFICATIONS</p><div className="cert-list">{certificates.map((c, i) => <a href={c.href} target="_blank" rel="noreferrer" key={c.name}><span>0{i + 1}</span>{c.name}<ArrowUpRight size={14}/></a>)}</div></div></section>

      <section className="experience-section section-wrap animate-on-view" id="experience"><div className="section-kicker"><span>03 / EXPERIENCE</span><span className="kicker-rule"/></div><article className="experience-card"><div><p className="eyebrow muted-eyebrow">INTERNSHIP 01</p><h2>AI Engineer<br/><em>Intern.</em></h2></div><div className="experience-copy"><div className="experience-meta"><strong>TAO Digitals</strong><span>AI ENGINEERING · INTERNSHIP</span></div><p className="muted-copy">Hands-on work in AI, machine learning, and AI application development. Built backend APIs with FastAPI, integrated Gemini models through LangChain, and worked with prompt engineering, input validation, debugging, and endpoint testing in Postman.</p><div className="experience-tags"><span>Python</span><span>Computer Vision</span><span>Generative AI</span><span>FastAPI</span><span>Gemini</span><span>LangChain</span></div></div></article><article className="experience-card experience-card-secondary"><div><p className="eyebrow muted-eyebrow">INTERNSHIP 02</p><h2>Java Full Stack<br/><em>Developer.</em></h2></div><div className="experience-copy"><div className="experience-meta"><strong>Slash Mark</strong><span>JAVA FULL STACK · INTERNSHIP</span></div><p className="muted-copy">Full-stack development internship at Slash Mark.</p><div className="experience-tags"><span>Java</span><span>Spring Boot</span><span>React</span><span>MySQL</span></div></div></article></section>

      <section className="projects-section section-wrap animate-on-view" id="projects"><div className="section-kicker"><span>04 / SELECTED WORK</span><span className="kicker-rule"/></div><div className="projects-heading"><div><p className="eyebrow muted-eyebrow">BUILT WITH CURIOSITY</p><h2>Practical ideas.<br/><em>Made real.</em></h2></div><p className="muted-copy">A selection of distinct projects from my public GitHub repositories. Explore the code and implementation details in each project.</p></div><div className="project-grid">{projects.map((p, i) => <article className="project-card animate-on-view" style={{ transitionDelay: `${(i % 4) * 90}ms` }} key={p.title}><div className={`project-art project-art-${i + 1}`}><span className="art-number">{String(i + 1).padStart(2, '0')}</span><span className="art-note">{p.title}</span><ArrowUpRight size={18}/></div><div className="project-meta"><span>{p.type}</span><span>{p.stack}</span></div><h3>{p.title}</h3><p>{p.copy}</p><div className="project-links">{p.repositories.map((repo) => <a className="text-link" href={repo.href} target="_blank" rel="noreferrer" key={repo.href}>{repo.label} <Github size={15}/></a>)}</div></article>)}</div></section>

      <section className="photo-section section-wrap animate-on-view" id="photography"><div className="section-kicker"><span>05 / THROUGH THE LENS</span><span className="kicker-rule"/></div><div className="photo-heading"><div><p className="eyebrow muted-eyebrow">NATURE PHOTOGRAPHY</p><h2>Looking closer.<br/><em>Seeing differently.</em></h2></div><p className="muted-copy">A separate journal for the nature and landscape photographs I’ve collected. Visit the gallery to explore the full series.</p></div><a className="text-link" href="/photography">Open the photography journal <ArrowUpRight size={16}/></a></section>

      <section className="contact-section section-wrap animate-on-view" id="contact"><div className="section-kicker"><span>06 / THE NEXT CHAPTER</span><span className="kicker-rule"/></div><div className="contact-content"><p className="eyebrow muted-eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let's make<br/><em>something matter.</em></h2><p className="muted-copy">I'm open to software engineering opportunities, thoughtful collaborations, and good conversations. Fill in the form to open a ready-to-send draft in your email app.</p><a className="contact-email" href="mailto:karthikeyabanala9@gmail.com">karthikeyabanala9@gmail.com <ArrowUpRight size={14}/></a></div><form className="contact-form" onSubmit={sendMessage}><label>Your name<input name="name" autoComplete="name" required placeholder="How should I address you?"/></label><label>Your email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label><label className="message-field">Message<textarea name="message" required rows={5} placeholder="What would you like to discuss?"/></label><Button variant="glass" size="lg" type="submit">Open email draft <Send size={15}/></Button></form><div className="contact-links"><a href="https://github.com/karthikeya30318" target="_blank" rel="noreferrer"><Github size={15}/> github.com/karthikeya30318 <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/karthikeyabanala/" target="_blank" rel="noreferrer"><ArrowUpRight size={15}/> linkedin.com/in/karthikeyabanala <ArrowUpRight size={13}/></a></div></section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><img className="brand-icon" src="/study-icon.png" alt="" />Karthikeya Banala<sup>®</sup></a><span>KARTHIKEYA BANALA · SOFTWARE ENGINEER</span><a href="#home">BACK TO TOP ↑</a></footer>

  </div>
}

export default App
