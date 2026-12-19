import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from './components/ui/button'

const photographs = [
  { src: '/photos/20220903_122800.webp', alt: 'Clouds above green hills and a distant landscape', caption: 'Clouds over the hills' },
  { src: '/photos/20230330_104020.webp', alt: 'A small beetle resting on fresh green leaves', caption: 'A small visitor in the leaves' },
  { src: '/photos/20230424_184515.webp', alt: 'Warm sunset light falling over the horizon', caption: 'The last light of day' },
  { src: '/photos/20230507_180557.webp', alt: 'Tree branches silhouetted against a sunset sky', caption: 'Silhouettes at dusk' },
  { src: '/photos/20240825_150235.webp', alt: 'A leafy green canopy forming a path through the trees', caption: 'Under the canopy' },
  { src: '/photos/20240825_151228.webp', alt: 'A beetle among green foliage', caption: 'Life among the leaves' },
  { src: '/photos/20230917_182815.webp', alt: 'A crescent moon above a distant evening skyline', caption: 'A quiet evening sky' },
  { src: '/photos/20230114_151842.webp', alt: 'A puppy resting peacefully in soft light', caption: 'A peaceful pause' },
]

export default function PhotographyPage() {
  const [active, setActive] = useState<number | null>(null)
  const close = () => setActive(null)
  const move = (direction: number) => setActive((current) => current === null ? null : (current + direction + photographs.length) % photographs.length)

  useEffect(() => {
    if (active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [active])

  return <div className="site-shell photography-page">
    <header className="site-nav photo-nav">
      <a className="brand" href="/" aria-label="Karthikeya Banala home">Karthikeya Banala<sup>®</sup></a>
      <a className="photo-back" href="/"><ArrowLeft size={15}/> Back to portfolio</a>
      <Button variant="glass" className="nav-cta" asChild><a href="/#contact">Get in touch <ArrowUpRight size={14}/></a></Button>
    </header>
    <main>
      <section className="photo-page-hero section-wrap">
        <div className="photo-hero-layout">
          <div className="photo-hero-copy">
            <p className="eyebrow muted-eyebrow"><span className="photo-live-dot"/> KARTHIKEYA BANALA · PERSONAL PHOTO JOURNAL</p>
            <h1>Small moments,<br/><em>open landscapes.</em></h1>
            <p className="muted-copy">A collection of nature, changing light, and details I’ve come across and photographed.</p>
          </div>
          <aside className="photo-hero-aside" aria-label="About this photography collection">
            <div className="photo-frame-count"><strong>{String(photographs.length).padStart(2, '0')}</strong><span>SELECTED<br/>PHOTOGRAPHS</span></div>
            <p>Quiet places, fleeting light, and the details that invite a closer look.</p>
            <a href="#gallery">EXPLORE THE COLLECTION <ArrowDown size={14}/></a>
          </aside>
        </div>
      </section>
      <section className="photo-gallery section-wrap" id="gallery" aria-label="Nature photography gallery">
        <div className="gallery-heading"><span>FIELD NOTES / SELECTED FRAMES</span><span>LANDSCAPES · WILDLIFE · LIGHT</span></div>
        {photographs.map((photo, index) => <button className={`gallery-card gallery-card-${index + 1}`} key={photo.src} onClick={() => setActive(index)} aria-label={`View photograph: ${photo.caption}`}>
          <img src={photo.src} alt={photo.alt} loading={index > 2 ? 'lazy' : 'eager'} />
          <span className="gallery-caption"><span>{photo.caption}</span><span>{String(index + 1).padStart(2, '0')}</span></span>
        </button>)}
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="/">Karthikeya Banala<sup>®</sup></a><span>PHOTOGRAPHY JOURNAL · KARTHIKEYA BANALA</span><a href="/#home">PORTFOLIO ↑</a></footer>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photography preview" onClick={close}>
      <button className="lightbox-close" aria-label="Close photography preview" onClick={close}><X/></button>
      <button className="lightbox-arrow prev" aria-label="Previous photograph" onClick={(event) => { event.stopPropagation(); move(-1) }}><ChevronLeft/></button>
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}><img className="lightbox-photo" src={photographs[active].src} alt={photographs[active].alt}/><figcaption>{photographs[active].caption} · {String(active + 1).padStart(2, '0')} / {String(photographs.length).padStart(2, '0')}</figcaption></figure>
      <button className="lightbox-arrow next" aria-label="Next photograph" onClick={(event) => { event.stopPropagation(); move(1) }}><ChevronRight/></button>
    </div>}
  </div>
}
