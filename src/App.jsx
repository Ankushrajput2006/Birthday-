import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  ChevronDown,
  Flower2,
  Heart,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';

const reasons = [
  'You turned a stranger into my person.',
  'Our endless yapping never gets old.',
  'You listen to every little update.',
  'No story is complete without our screenshots.',
  'You made my school memories unforgettable.',
  'I can share the silliest things with you.',
  'Your laugh makes any day better.',
  'You are my favourite unexpected blessing.',
  'You celebrate every little win with me.',
  'You get me, even when I say nothing.',
  'You are sweet in the smallest ways.',
  'You turn plain days into adventures.',
  'You make silly moments the best ones.',
  'You are honest, kind and so real.',
  'I feel like myself around you.',
  'You are my safe place to ramble.',
  'Your poses and pouts are legendary.',
  'We never need a reason to talk.',
  'You make me smile on the hard days.',
  'I am so proud of who you are becoming.',
  'Because you are simply you. Never change.',
  "I can't imagine my story without you.",
];

const snapshots = [
  ['my favourite hello', 'the tiniest things', 'a day to remember', 'laughing again'],
  ['our kind of chaos', 'little life lately', 'soft sunday', 'the best company'],
  ['one for the camera', 'pretty ordinary magic', 'just us things', 'my happy place'],
  ['a pocketful of memories', 'still smiling', 'you + me', 'always a good day'],
  ['a little bit of everything', 'the ones I keep', 'somewhere together', 'our story, ongoing'],
];

const magazinePages = [
  {
    kicker: 'THE BIRTHDAY ISSUE · 22',
    title: 'For my favourite person',
    note: 'A tiny magazine for someone who makes everything feel a little more like home.',
    image: 3,
    tag: 'A VERY RITIKA KIND OF DAY',
  },
  {
    kicker: 'YOUR 22ND BIRTHDAY ISSUE',
    title: 'The day gets to be all yours',
    note: 'One more trip around the sun, and the world gets to watch you keep becoming yourself. Happy 22nd, bestie.',
    image: 2,
    tag: 'A WHOLE DAY FOR YOU',
  },
  {
    kicker: 'CHAPTER ONE',
    title: 'Once upon a school day…',
    note: 'Somehow, all those ordinary little school days turned into memories I would keep forever.',
    image: 5,
    tag: 'THE BEGINNING OF US',
  },
  {
    kicker: 'LITTLE MOMENTS, KEPT CLOSE',
    title: 'The snapshots I keep',
    note: 'A camera roll full of you is one of my favourite little corners of the world.',
    image: 10,
    tag: 'MY FAVOURITE PHOTO ROLL',
  },
  {
    kicker: 'THE LITTLE THINGS',
    title: 'Our very own language',
    note: 'Endless yapping, screenshots for evidence, and stories with at least twelve side stories.',
    image: 8,
    tag: 'NO CONTEXT NEEDED',
  },
  {
    kicker: 'A PAGE JUST FOR YOU',
    title: 'The magic is in the details',
    note: 'The way you listen. The way you laugh. The way you make room for all of me.',
    image: 12,
    tag: 'THINGS I NEVER WANT TO FORGET',
  },
  {
    kicker: 'A WISH FOR YOUR 22ND',
    title: 'May this year feel like magic',
    note: 'May the next chapter bring you belly laughs, brave dreams, soft mornings, and every bit of love you deserve.',
    image: 15,
    tag: 'HAPPIEST BIRTHDAY, BESTIE',
  },
  {
    kicker: 'TO BE CONTINUED…',
    title: 'Here’s to all the nexts',
    note: 'More adventures, more late-night updates, and a lifetime of reasons to celebrate you.',
    image: 17,
    tag: 'MY FAVOURITE STORY',
  },
];

const photoPath = (number) => `/images/photo${number}.jpg`;
const galleryPhotos = Array.from({ length: 20 }, (_, index) => ({
  src: photoPath(index + 1),
  caption: snapshots[Math.floor(index / 4)][index % 4],
  number: index + 1,
}));

function Confetti({ active }) {
  if (!active) return null;
  return (
    <div className="confetti-layer" aria-hidden="true">
      {Array.from({ length: 52 }, (_, index) => (
        <motion.i
          key={`${active}-${index}`}
          className={`confetti confetti-${index % 5}`}
          initial={{ y: -30, x: `${(index * 19) % 100}vw`, rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', rotate: index % 2 ? 540 : -540, opacity: [1, 1, 0] }}
          transition={{ duration: 2.4 + (index % 8) * 0.18, delay: (index % 13) * 0.035, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

function Flower({ className = '' }) {
  return (
    <span className={`flower-doodle ${className}`} aria-hidden="true">
      <Flower2 size={26} strokeWidth={1.6} />
    </span>
  );
}

function SectionHeading({ eyebrow, children, subline }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span />{eyebrow}<span /></span>
      <h2>{children}</h2>
      {subline && <p>{subline}</p>}
    </div>
  );
}

function Welcome({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const openGift = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1150);
  };

  return (
    <motion.section
      className="welcome-screen"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
      transition={{ duration: 0.85 }}
    >
      <div className="welcome-orbit orbit-one" />
      <div className="welcome-orbit orbit-two" />
      <Flower className="welcome-flower flower-a" />
      <Flower className="welcome-flower flower-b" />
      <span className="welcome-heart heart-a">♡</span>
      <span className="welcome-heart heart-b">✳</span>
      <motion.div
        className="welcome-card"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <span className="welcome-topline"><Sparkles size={14} /> A LITTLE SOMETHING, MADE WITH LOVE <Sparkles size={14} /></span>
        <p className="script welcome-intro">psst… it’s your day</p>
        <h1>Hey Ritika<span>!</span> <span className="title-heart">♡</span></h1>
        <p className="welcome-copy">Someone special has a little surprise<br className="desktop-break" /> waiting for you…</p>
        <motion.button className={`gift-button ${opening ? 'is-opening' : ''}`} onClick={openGift} whileHover={{ y: -5 }} whileTap={{ scale: 0.96 }} aria-label="Open your birthday surprise">
          <span className="gift-bow"><i /><i /></span>
          <span className="gift-lid" />
          <span className="gift-box"><span className="gift-ribbon" /></span>
          <span className="gift-spark gift-spark-one">✦</span>
          <span className="gift-spark gift-spark-two">✧</span>
        </motion.button>
        <button className="button button-purple welcome-cta" onClick={openGift}>
          Open Your Surprise <span>🎁</span>
        </button>
        <span className="welcome-footnote">best opened with a smile</span>
      </motion.div>
      <div className="welcome-bottom">A SCRAPBOOK OF US <span>·</span> ISSUE NO. 22 <span>·</span>  MADE FOR YOU</div>
    </motion.section>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ['Birthday', '#birthday'],
    ['Our magazine', '#magazine'],
    ['Memories', '#memories'],
    ['22 reasons', '#reasons'],
    ['A little letter', '#letter'],
  ];

  return (
    <header className="site-nav">
      <a className="nav-brand" href="#birthday" aria-label="Ritika, always">
        <span className="brand-flower"><Flower2 size={21} /></span>
        <span>Ritika, <em>always</em></span>
      </a>
      <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Page sections">
        {links.map(([label, target]) => (
          <a key={target} href={target} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a className="nav-heart" href="#finale" aria-label="Jump to the birthday ending"><Heart size={16} fill="currentColor" /></a>
      </nav>
    </header>
  );
}

function PhotoFrame({ photo, className = '', onClick, index, caption }) {
  return (
    <button className={`photo-frame ${className}`} onClick={onClick} aria-label={`Open photograph ${index}${caption ? `: ${caption}` : ''}`}>
      <span className="tape-strip" />
      <span className="photo-image-wrap">
        <img src={photo} alt={caption || `A memory with Ritika, photo ${index}`} loading={index > 2 ? 'lazy' : 'eager'} />
      </span>
      <span className="photo-caption">{caption || 'a little memory ♡'}</span>
    </button>
  );
}

function Hero({ onPhotoClick }) {
  return (
    <section className="hero-section paper-bg" id="birthday">
      <div className="hero-copy">
        <span className="eyebrow hero-eyebrow"><span /> THE WORLD’S LUCKIEST FRIEND <span /></span>
        <p className="script hero-small">Today, everything is about you…</p>
        <h1>Happy <span>22</span>nd<br /><em>birthday,</em><br />Ritika!</h1>
        <p className="hero-message">Some people come into our lives and make everything a little more beautiful, and you’re one of those people for me. I’m so grateful for all the laughter, countless memories, silly moments, and little things that make our friendship so special. Happy Birthday!</p>
        <p className="script hero-signature">With all my love, always. <span>💜</span></p>
        <a className="text-link" href="#magazine">Take a peek inside <ArrowDown size={15} /></a>
      </div>
      <div className="hero-art">
        <div className="hero-photo-backdrop" />
        <PhotoFrame photo={photoPath(1)} index={1} caption="my favourite birthday girl" className="hero-photo" onClick={() => onPhotoClick(0)} />
        <div className="hero-age-sticker"><span>chapter</span><strong>22</strong><span>looks good<br />on you!</span></div>
        <div className="mini-cake" aria-label="A little birthday cake illustration">
          <span className="mini-cake-candle"><i /></span>
          <span className="mini-cake-top"><i /><i /><i /></span>
          <span className="mini-cake-body"><i /><i /><i /></span>
          <span className="mini-cake-plate" />
        </div>
        <Flower className="hero-flower-a" />
        <Flower className="hero-flower-b" />
        <span className="hero-sparkle sparkle-a">✦</span>
        <span className="hero-sparkle sparkle-b">✧</span>
        <span className="hero-sticker">a whole<br />lotta love</span>
      </div>
      <div className="hero-bottom-note"><span>♡</span> OUR 22ND CHAPTER STARTS HERE <span>♡</span></div>
    </section>
  );
}

function Magazine({ onPhotoClick }) {
  const [page, setPage] = useState(0);
  const active = magazinePages[page];

  const changePage = (direction) => setPage((current) => (current + direction + magazinePages.length) % magazinePages.length);

  return (
    <section className="magazine-section section-pad" id="magazine">
      <SectionHeading eyebrow="A LITTLE SOMETHING TO FLIP THROUGH" subline="Little snapshots, big feelings, and all the in-between bits.">
        Our little <em>magazine</em>
      </SectionHeading>
      <div className="magazine-layout">
        <div className="magazine-side-note side-note-left">
          <span className="side-note-star">✳</span>
          <p>the best stories<br />are the ones<br />we make together</p>
          <span>♡♡♡</span>
        </div>
        <div className="magazine-book">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              className="magazine-page"
              key={page}
              initial={{ opacity: 0, rotateY: page > 0 ? 14 : -14, x: page > 0 ? 30 : -30 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: page > 0 ? -12 : 12, x: page > 0 ? -26 : 26 }}
              transition={{ duration: 0.45, ease: [0.2, 0.7, 0.3, 1] }}
            >
              <div className="magazine-inner">
                <div className="magazine-art-area">
                  <PhotoFrame
                    photo={photoPath(active.image)}
                    index={active.image}
                    caption={active.tag.toLowerCase()}
                    className="magazine-photo"
                    onClick={() => onPhotoClick(active.image - 1)}
                  />
                  <span className="magazine-photo-sticker">♡</span>
                  <Flower className="magazine-flower" />
                </div>
                <div className="magazine-text-area">
                  <span className="magazine-kicker">{active.kicker}</span>
                  <h3>{active.title}</h3>
                  <p>{active.note}</p>
                  <span className="script magazine-script">love you most ♡</span>
                  <span className="magazine-pageno">RITIKA’S MAGAZINE · {String(page + 1).padStart(2, '0')}</span>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
          <div className="magazine-controls">
            <button onClick={() => changePage(-1)} aria-label="Previous magazine page"><ArrowLeft size={17} /></button>
            <div className="page-indicators" aria-label={`Page ${page + 1} of ${magazinePages.length}`}>
              {magazinePages.map((_, index) => <button key={index} className={index === page ? 'page-dot current' : 'page-dot'} onClick={() => setPage(index)} aria-label={`Go to magazine page ${index + 1}`} />)}
            </div>
            <span className="page-count">0{page + 1} <i>/</i> 0{magazinePages.length}</span>
            <button onClick={() => changePage(1)} aria-label="Next magazine page"><ArrowRight size={17} /></button>
          </div>
        </div>
        <div className="magazine-side-note side-note-right">
          <BookOpen size={22} strokeWidth={1.3} />
          <p>made of<br />memories &<br />a little magic</p>
          <span>flip me →</span>
        </div>
      </div>
    </section>
  );
}

function Gallery({ onSelect }) {
  return (
    <section className="gallery-section section-pad" id="memories">
      <SectionHeading eyebrow="THE CAMERA ROLL I’D KEEP FOREVER" subline="Twenty little windows into a friendship I’m very glad I found.">
        Our <em>memories</em>
      </SectionHeading>
      <p className="gallery-hint"><Camera size={14} /> tap a photo to make it a little bigger</p>
      <div className="photo-collage">
        {galleryPhotos.map((photo, index) => (
          <PhotoFrame
            key={photo.number}
            photo={photo.src}
            index={photo.number}
            caption={photo.caption}
            className={`gallery-polaroid polaroid-${index % 10}`}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
      <div className="gallery-footer-note"><span>developed with love</span><i>♡</i><span>kept forever</span></div>
    </section>
  );
}

function Reasons() {
  const [revealedCount, setRevealedCount] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    if (!isRevealing) return undefined;
    const timer = window.setInterval(() => {
      setRevealedCount((current) => {
        if (current >= reasons.length) {
          window.clearInterval(timer);
          setIsRevealing(false);
          return current;
        }
        return current + 1;
      });
    }, 105);
    return () => window.clearInterval(timer);
  }, [isRevealing]);

  const discover = () => {
    if (isRevealing) return;
    if (revealedCount === reasons.length) {
      setRevealedCount(0);
      window.setTimeout(() => setIsRevealing(true), 80);
    } else {
      setIsRevealing(true);
    }
  };

  return (
    <section className="reasons-section section-pad" id="reasons">
      <div className="reasons-paper">
        <Flower className="reasons-flower reasons-flower-a" />
        <Flower className="reasons-flower reasons-flower-b" />
        <SectionHeading eyebrow="TWENTY-TWO LITTLE THINGS I ADORE" subline="I could have written a hundred. Here are twenty-two to start.">
          22 reasons <em>why you’re you</em>
        </SectionHeading>
        <div className="reason-intro">
          <span>♡</span>
          <p>in no particular order… except you’re my favourite in all of them</p>
          <span>♡</span>
        </div>
        <div className="reason-grid">
          {reasons.map((reason, index) => (
            <AnimatePresence key={reason}>
              {index < revealedCount && (
                <motion.article
                  className="reason-card"
                  initial={{ opacity: 0, y: 18, rotate: index % 2 ? 3 : -3, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, rotate: index % 2 ? 1.4 : -1.4, scale: 1 }}
                  transition={{ duration: 0.38, delay: (index % 4) * 0.025, ease: 'easeOut' }}
                  whileHover={{ y: -7, rotate: 0, scale: 1.025 }}
                >
                  <span className="reason-tape" />
                  <div className="reason-image"><img src={`/images/reasons/reason-${String(index + 1).padStart(2, '0')}.jpg`} alt={`Ritika, reason ${index + 1}`} loading="lazy" /><span className="reason-heart">♡</span></div>
                  <span className="reason-number">REASON {String(index + 1).padStart(2, '0')}</span>
                  <p>{reason}</p>
                  <Flower className="reason-flower" />
                </motion.article>
              )}
            </AnimatePresence>
          ))}
        </div>
        {revealedCount < reasons.length && (
          <button className="button button-purple reveal-button" onClick={discover} disabled={isRevealing}>
            {isRevealing ? `Unfolding the love… ${revealedCount}/22` : 'Discover All 22 Reasons'} <Heart size={15} fill="currentColor" />
          </button>
        )}
        {revealedCount === reasons.length && <p className="reasons-finale script">And if you ever forget, I’ll tell you all over again. ♡</p>}
      </div>
    </section>
  );
}

function Letter() {
  const [open, setOpen] = useState(false);
  return (
    <section className="letter-section section-pad" id="letter">
      <SectionHeading eyebrow="A NOTE, JUST FOR YOU" subline="This one’s for the moments you need a little reminder.">
        A little letter <em>for you</em>
      </SectionHeading>
      <div className={`letter-envelope ${open ? 'envelope-open' : ''}`}>
        <div className="envelope-back" />
        <motion.article
          className="letter-paper"
          initial={false}
          animate={{ y: open ? -104 : 4, rotate: open ? -1 : 0 }}
          transition={{ type: 'spring', stiffness: 95, damping: 16 }}
        >
          <span className="letter-top-script">my dearest Ritika,</span>
          <span className="letter-date">A LITTLE NOTE FOR YOUR 22ND</span>
          <div className="letter-content">
            <p>Dear Ritika,</p>
            <p>I honestly don’t know how to explain how special you have become to me.</p>
            <p>It’s funny how we were once almost strangers, and now you’re someone I can’t imagine my everyday life without.</p>
            <p>From endless conversations and random screenshots to silly jokes and unforgettable memories, every little thing means so much.</p>
            <p>Thank you for being yourself, for listening, for understanding, and for making ordinary days special.</p>
            <p>I hope this year brings you everything you’ve ever wished for. You deserve happiness, success, love, adventures and countless beautiful moments.</p>
            <p>Never stop being the amazing person you are.</p>
            <p>Happy 22nd Birthday!</p>
            <p className="letter-signoff">With all my love,<br />Always yours. <span>💜</span></p>
          </div>
          <span className="letter-seal">R</span>
          <span className="letter-bottom-script">always, always ♡</span>
        </motion.article>
        <div className="envelope-front"><span className="envelope-monogram">R <i>♡</i></span></div>
        <button className="envelope-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Tuck this love away' : 'Open your letter'} <ChevronDown size={15} className={open ? 'chevron-up' : ''} />
        </button>
      </div>
    </section>
  );
}

function Celebration() {
  const [blown, setBlown] = useState(false);
  const celebrate = () => {
    if (!blown) window.dispatchEvent(new Event('birthday-confetti'));
    setBlown((previous) => !previous);
  };
  return (
    <section className={`celebration-section ${blown ? 'cake-celebrated' : ''}`} id="celebrate">
      <div className="celebration-copy">
        <span className="eyebrow"><span /> YOUR WISH, YOUR RULES <span /></span>
        <h2>Make a wish,<br /><em>Ritika!</em></h2>
        <p>Twenty-two candles, one very special girl. Close your eyes and make it a good one.</p>
        <button className="button button-cream" onClick={celebrate}>{blown ? 'Light them again' : 'Blow the Candles'} <Sparkles size={15} /></button>
        {blown && <motion.p className="wish-message" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}>May all your softest wishes find their way to you. ♡</motion.p>}
      </div>
      <div className={`birthday-cake ${blown ? 'candles-out' : ''}`} aria-label="A birthday cake with twenty-two candles">
        <div className="cake-candles">
          {Array.from({ length: 22 }, (_, index) => <span className="cake-candle" key={index} style={{ height: `${15 + (index % 4) * 3}px` }}><i /></span>)}
        </div>
        <div className="cake-tier cake-tier-top"><span className="icing-drip" /></div>
        <div className="cake-tier cake-tier-middle"><span className="icing-drip" /></div>
        <div className="cake-tier cake-tier-bottom"><span className="icing-drip" /></div>
        <div className="cake-plate" />
        <Flower className="cake-flower" />
        <span className="cake-spark cake-spark-one">✦</span><span className="cake-spark cake-spark-two">✧</span>
      </div>
    </section>
  );
}

function Finale() {
  return (
    <footer className="finale-section" id="finale">
      <span className="finale-orbit finale-orbit-one" /><span className="finale-orbit finale-orbit-two" />
      <Flower className="finale-flower finale-flower-left" /><Flower className="finale-flower finale-flower-right" />
      <span className="finale-heart finale-heart-left">♡</span><span className="finale-heart finale-heart-right">♡</span>
      <span className="eyebrow"><span /> LOVE YOU TO THE MOON & BACK <span /></span>
      <p className="script finale-script">and that’s the wrap, girl…</p>
      <h2>AND THAT’S<br />THE WRAP, GIRL! <span>💜</span></h2>
      <div className="finale-age">22</div>
      <p className="finale-message">22 years of you and countless more memories to make.</p>
      <p className="finale-signoff">Happy Birthday, Ritika. I’m so glad you’re part of my story.</p>
      <a className="back-to-top" href="#birthday"><ArrowDown size={14} /> BACK TO THE BEGINNING</a>
      <span className="finale-footer">MADE WITH ALL MY LOVE · ALWAYS YOURS ♡</span>
    </footer>
  );
}

function Lightbox({ photo, onClose, onMove }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onMove(1);
      if (event.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onMove]);

  return (
    <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label="Photo viewer">
      <button className="lightbox-close" onClick={onClose} aria-label="Close photograph"><X /></button>
      <button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); onMove(-1); }} aria-label="Previous photograph"><ArrowLeft /></button>
      <motion.div className="lightbox-frame" key={photo.number} initial={{ opacity: 0, y: 10, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} onClick={(event) => event.stopPropagation()}>
        <img src={photo.src} alt={photo.caption} />
        <p>{photo.caption} <span>♡</span></p>
      </motion.div>
      <button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); onMove(1); }} aria-label="Next photograph"><ArrowRight /></button>
      <span className="lightbox-hint">use ← → to wander through the memories</span>
    </motion.div>
  );
}

function Scrapbook() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const movePhoto = (direction) => setLightboxIndex((index) => (index + direction + galleryPhotos.length) % galleryPhotos.length);

  const handlePhotoClick = (index) => setLightboxIndex((index + galleryPhotos.length) % galleryPhotos.length);

  return (
    <motion.div className="scrapbook" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <Navigation />
      <main>
        <Hero onPhotoClick={handlePhotoClick} />
        <Magazine onPhotoClick={handlePhotoClick} />
        <Gallery onSelect={handlePhotoClick} />
        <Reasons />
        <Letter />
        <Celebration />
        <Finale />
      </main>
      <AnimatePresence>
        {lightboxIndex !== null && <Lightbox photo={galleryPhotos[lightboxIndex]} onClose={() => setLightboxIndex(null)} onMove={movePhoto} />}
      </AnimatePresence>
    </motion.div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [confettiCount, setConfettiCount] = useState(0);

  useEffect(() => {
    const onCelebration = () => setConfettiCount((count) => count + 1);
    window.addEventListener('birthday-confetti', onCelebration);
    return () => window.removeEventListener('birthday-confetti', onCelebration);
  }, []);

  const enterScrapbook = () => {
    setOpened(true);
    setConfettiCount((count) => count + 1);
  };

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {opened ? <Scrapbook key="scrapbook" /> : <Welcome key="welcome" onOpen={enterScrapbook} />}
      </AnimatePresence>
      {opened && <Confetti active={confettiCount} />}
    </div>
  );
}
