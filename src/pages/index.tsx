import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import type { HeadFC } from 'gatsby';
import Seo from '../components/Seo';
import Starfield from '../components/Starfield';
import Cursor from '../components/Cursor';
import { CheckIcon, GitHubIcon, LockIcon, TabsIcon } from '../components/Icons';
import avatar from '../images/avatar.jpg';
import appStoreBadge from '../images/app-store-badge.svg';
import notidoIcon from '../images/notido-icon.png';
import notidoHome from '../images/notido-home.webp';
import notidoNote from '../images/notido-note.webp';

const GITHUB_URL = 'https://github.com/DannMolina';
const NOTIDO_APP_STORE_URL = 'https://apps.apple.com/app/id6815755294';
// Notido's site still lives at its SimplyDone address.
const NOTIDO_SITE_URL = 'https://0xdevlab.github.io/simplydone-site/';
const SITE_URL = 'https://0xdevlab.github.io/';

const PAGE_TITLE = '0xdevlab · Building, learning, crafting';

// Tells search engines who runs the site and what Notido is (schema.org JSON-LD).
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}#person`,
      name: 'Dann Russell Molina',
      jobTitle: 'Senior Software Engineer',
      url: SITE_URL,
      sameAs: [GITHUB_URL],
      knowsAbout: ['TypeScript', 'Node.js', 'Python', 'React Native', 'React', 'Mobile apps', 'Web apps'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: '0xdevlab',
      url: SITE_URL,
      author: { '@id': `${SITE_URL}#person` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Notido',
      alternateName: 'SimplyDone',
      description: 'A deliberately simple app for to-do lists and notes.',
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'iOS, iPadOS',
      softwareVersion: '3.0',
      url: NOTIDO_SITE_URL,
      installUrl: NOTIDO_APP_STORE_URL,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@id': `${SITE_URL}#person` },
    },
  ],
};

const WHATS_NEW = [
  { title: 'Tabs at the bottom.', text: 'Home, Lists, Notes and Settings, one tap away.' },
  { title: 'A new Lists tab.', text: 'Search every list, or filter to Pinned, Active or Completed.' },
  { title: 'A tidier Home.', text: 'Up Next, group cards and All Lists, however many lists you keep.' },
];

// The last release is the current one.
const RELEASES = [
  { version: '2.0', when: 'Nov 2026', text: 'A full redesign of Home, lists and History, and a new icon.' },
  { version: '2.1', when: 'Nov 2026', text: 'Notes arrive, linked to lists, with search on Home.' },
  { version: '2.2', when: 'Nov 2026', text: 'Note folders, formatting and photo albums.' },
  { version: '3.0', when: 'Dec 2026', text: 'SimplyDone becomes Notido, with bottom tabs and a new Home.' },
];

// Both are in stealth: name only, no links or product details.
const STARTUPS = [
  {
    name: 'Eventlyr',
    role: 'Co-founder',
    text: 'A startup I co-founded and am building with the team. The details stay under wraps for now.',
    bars: ['26%', '40%', '16%'],
  },
  {
    name: 'Fattbox',
    role: 'Core team',
    text: 'In it since day one, building the tech from the ground up, with an early stake in where it goes.',
    bars: ['34%', '18%', '30%'],
  },
];

const FIELDS = [
  { title: 'AI', text: 'How models work, and how to build useful tools on top of them.' },
  { title: 'Robotics', text: 'Where code meets the physical world: sensors, motors and control.' },
  { title: 'Cybersecurity', text: "How systems break, and how to build them so they don't." },
];

const CAREER = ['Web developer', 'Mobile app developer', 'Senior / project lead'];
const CURRENT_ROLE = 'Senior software engineer';
const BUILDS_WITH = ['TypeScript', 'Node.js', 'Python', 'React Native', 'Expo', 'React'];

const HEX = '0123456789abcdef';
// How long a stealth name takes to decode, in milliseconds.
const DECODE_MS = 700;

const motionAllowed = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Gives the nav a glass background once the page has scrolled.
function useScrolled(offset = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}

// Calls onEnter the first time the element scrolls into view.
function useFirstView<T extends Element>(onEnter: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      onEnter();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        onEnter();
        observer.disconnect();
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onEnter]);
  return ref;
}

// Scrambles a word into hex characters, then resolves it left to right.
function useDecode(word: string) {
  const [solved, setSolved] = useState(word.length);
  const [noise, setNoise] = useState('');
  const running = useRef(false);

  const run = useCallback(() => {
    if (running.current || !motionAllowed()) return;
    running.current = true;
    const start = performance.now();
    const frame = (now: number) => {
      const done = Math.min(1, (now - start) / DECODE_MS);
      const count = Math.floor(done * word.length);
      setSolved(count);
      setNoise(
        Array.from({ length: word.length - count }, () => HEX[Math.floor(Math.random() * 16)]).join(''),
      );
      if (done < 1) requestAnimationFrame(frame);
      else running.current = false;
    };
    requestAnimationFrame(frame);
  }, [word]);

  return { solved, noise, run };
}

function StealthCard({ startup, delayMs }: { startup: (typeof STARTUPS)[number]; delayMs: number }) {
  const { solved, noise, run } = useDecode(startup.name);
  const onEnter = useCallback(() => {
    window.setTimeout(run, delayMs);
  }, [run, delayMs]);
  const ref = useFirstView<HTMLElement>(onEnter);

  return (
    <article ref={ref} className="venture" onPointerEnter={run}>
      <p className="role">
        <b>{startup.role}</b>, in stealth
      </p>
      <h3 aria-label={startup.name}>
        {startup.name.slice(0, solved)}
        {[...noise].map((char, i) => (
          <span key={i} className="g" aria-hidden="true">
            {char}
          </span>
        ))}
      </h3>
      <p>{startup.text}</p>
      <div className="redacted" aria-hidden="true">
        {startup.bars.map((width, i) => (
          <i key={i} style={{ width }} />
        ))}
      </div>
    </article>
  );
}

function ShippingLog() {
  const [drawn, setDrawn] = useState(false);
  const onEnter = useCallback(() => setDrawn(true), []);
  const ref = useFirstView<HTMLDivElement>(onEnter);

  return (
    <div ref={ref} className={`log${drawn ? ' in' : ''}`}>
      <h3>Shipping log</h3>
      <ol>
        {RELEASES.map((release, i) => (
          <li key={release.version} className={i === RELEASES.length - 1 ? 'current' : undefined}>
            <span className="v">{release.version}</span>
            <span className="when">{release.when}</span>
            <p>{release.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function NotidoFeature() {
  const artRef = useRef<HTMLDivElement>(null);

  // The phones drift a little with a mouse or pen, the front one more than the back.
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const art = artRef.current;
    if (!art || event.pointerType === 'touch' || !motionAllowed()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    art.style.setProperty('--px', String(((event.clientX - rect.left) / rect.width - 0.5) * 2));
    art.style.setProperty('--py', String(((event.clientY - rect.top) / rect.height - 0.5) * 2));
  };
  const onPointerLeave = () => {
    artRef.current?.style.removeProperty('--px');
    artRef.current?.style.removeProperty('--py');
  };

  return (
    <article className="feature" data-cursor="gold" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="feature-copy">
        <div className="app-id">
          <img src={notidoIcon} alt="" width={76} height={76} />
          <div>
            <h2 id="notido-heading">Notido</h2>
            <p>To-do lists and notes for iPhone and iPad</p>
          </div>
        </div>

        <p className="formerly">
          Formerly <s>SimplyDone</s>. Same app, new name and icon.
        </p>
        <p className="desc">
          A deliberately simple app for to-do lists and notes.{' '}
          <span>Lists, tasks, notes, reminders and routines, kept simple.</span>
        </p>

        <ul className="whats-new">
          {WHATS_NEW.map((item) => (
            <li key={item.title}>
              <CheckIcon />
              <span>
                <strong>{item.title}</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>

        <div className="actions">
          <a className="store" href={NOTIDO_APP_STORE_URL}>
            <img src={appStoreBadge} alt="Download on the App Store" width={138} height={46} />
          </a>
          <a className="btn" href={NOTIDO_SITE_URL}>
            Visit the Notido site
          </a>
        </div>

        <div className="facts">
          <div>
            <strong>Free</strong>Pro once, no subscription
          </div>
          <div>
            <strong>iPhone</strong>and iPad
          </div>
          <div>
            <strong>7</strong>languages
          </div>
        </div>
      </div>

      <div ref={artRef} className="feature-art" aria-hidden="true">
        <div className="phone back">
          <div className="screen">
            <img src={notidoNote} alt="" width={520} height={1131} loading="lazy" />
          </div>
        </div>
        <div className="phone front">
          <div className="screen">
            <img src={notidoHome} alt="" width={600} height={1305} loading="lazy" />
          </div>
        </div>
        <div className="chip a">
          <span className="dot">
            <TabsIcon />
          </span>
          <span>
            <strong>Bottom tabs</strong>New in 3.0
          </span>
        </div>
        <div className="chip b">
          <span className="dot">
            <LockIcon />
          </span>
          <span>
            <strong>No account</strong>Your lists stay on your iPhone
          </span>
        </div>
      </div>
    </article>
  );
}

// The brand name in running text, set in the logo's typeface so the 0 never reads as an O.
const Brand = () => (
  <span className="brand">
    <b>0</b>xdevlab
  </span>
);

export default function IndexPage() {
  const scrolled = useScrolled();

  return (
    <>
      <Starfield />
      <Cursor />
      <div className="page">
        <header className={`nav${scrolled ? ' scrolled' : ''}`}>
          <div className="wrap">
            <a className="wordmark" href="#top" aria-label="0xdevlab home">
              <span className="wm" aria-hidden="true">
                <b className="zero">0</b>
                <b>x</b>DEVLAB
                <i className="cur" />
              </span>
            </a>
            <nav className="nav-links" aria-label="Main">
              <a href="#notido">Work</a>
              <a href="#learning">Learning</a>
              <a href="#about">About</a>
              <a className="btn" href={GITHUB_URL} aria-label="GitHub">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </nav>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="wrap">
              <h1>
                <span className="w">Building,</span> <span className="w">learning,</span>{' '}
                <span className="w">
                  <em>crafting</em>
                </span>
                <i className="cur" aria-hidden="true" />
              </h1>

              <div className="intro">
                <p className="lead">
                  <strong>
                    <Brand />
                  </strong>{' '}
                  is where I share what I build outside my day job: the apps I've shipped, the startups I'm
                  part of, and what I'm learning in AI, robotics and cybersecurity.
                </p>
                <div className="byline">
                  <img src={avatar} alt="" width={44} height={44} />
                  <p>
                    <strong>Dann Russell Molina</strong>
                    Senior software engineer, Philippines
                  </p>
                </div>
              </div>

              <nav className="now" aria-label="Current work">
                <a className="notido" href="#notido" data-cursor="gold">
                  <img className="glyph" src={notidoIcon} alt="" width={40} height={40} />
                  <strong>Notido 3.0</strong>
                  <span>To-do lists and notes, on the App Store</span>
                </a>
                {STARTUPS.map((startup) => (
                  <a key={startup.name} href="#startups">
                    <span className="glyph blank" aria-hidden="true">
                      {startup.name[0]}
                    </span>
                    <strong>{startup.name}</strong>
                    <span>{startup.role}, in stealth</span>
                  </a>
                ))}
              </nav>
            </div>
          </section>

          <section className="block" id="notido" aria-labelledby="notido-heading">
            <div className="wrap">
              <NotidoFeature />
              <ShippingLog />
            </div>
          </section>

          <section className="block" id="startups" aria-labelledby="startups-heading">
            <div className="wrap">
              <h2 id="startups-heading">Startups I'm part of</h2>
              <p className="sub">Both are still in stealth, so for now it's names only.</p>
              <div className="ventures">
                {STARTUPS.map((startup, i) => (
                  <StealthCard key={startup.name} startup={startup} delayMs={i * 180} />
                ))}
              </div>
              <p className="more">
                More ideas are brewing. <a href={GITHUB_URL}>Follow along on GitHub</a> to see what ships next.
              </p>
            </div>
          </section>

          <section className="block" id="learning" aria-labelledby="learning-heading">
            <div className="wrap">
              <h2 id="learning-heading">What I'm learning</h2>
              <p className="sub">
                Three fields that are changing what software can do. Experiments will show up here as they take
                shape.
              </p>
              <div className="fields">
                {FIELDS.map((field) => (
                  <div key={field.title}>
                    <h3>{field.title}</h3>
                    <p>{field.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="block" id="about" aria-labelledby="about-heading">
            <div className="wrap about">
              <div>
                <h2 id="about-heading">
                  From the web, to mobile, to leading teams. This is where I craft my own things.
                </h2>
                <p className="copy">
                  I started as a web developer, moved into mobile apps, then grew into a senior and project lead
                  role. Today I'm a senior software engineer at another company, and I build my own apps and
                  startups on the side.
                </p>
              </div>
              <aside className="profile" aria-label="Profile">
                <div className="who">
                  <img src={avatar} alt="Dann Russell Molina" width={72} height={72} />
                  <div>
                    <strong>Dann Russell Molina</strong>
                    <span>Philippines</span>
                  </div>
                </div>
                <ol className="path" aria-label="Career">
                  {CAREER.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                  <li className="current">
                    {CURRENT_ROLE} <em>Now</em>
                  </li>
                </ol>
                <p className="stack-title">Builds with</p>
                <ul className="stack">
                  {BUILDS_WITH.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <a className="btn" href={GITHUB_URL}>
                  <GitHubIcon />
                  View GitHub
                </a>
              </aside>
            </div>
          </section>

          <section className="contact" aria-labelledby="contact-heading">
            <div className="wrap">
              <h2 id="contact-heading">Have an idea worth building?</h2>
              <p>I'm always happy to talk about apps, startups, AI, robotics and security.</p>
              <div className="row">
                <a className="btn solid" href={GITHUB_URL}>
                  <GitHubIcon />
                  Say hi on GitHub
                </a>
                <a className="btn" href={NOTIDO_APP_STORE_URL}>
                  Try Notido
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="wrap">
            <span>
              © {new Date().getFullYear()} <Brand />
            </span>
            <nav aria-label="Footer">
              <a href={NOTIDO_SITE_URL}>Notido</a>
              <a href={GITHUB_URL}>GitHub</a>
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}

// Marks JS as running before first paint, so the hero entrance and the shipping log start
// hidden only when the script that plays them will run.
const MARK_JS = "document.documentElement.classList.add('js')";

export const Head: HeadFC = () => (
  <Seo title={PAGE_TITLE}>
    <script dangerouslySetInnerHTML={{ __html: MARK_JS }} />
    <link
      rel="preload"
      href="/fonts/InstrumentSerif-Regular.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />
    <link
      rel="preload"
      href="/fonts/InstrumentSerif-Italic.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />
    <link rel="preload" href="/fonts/D-DIN-Bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <script type="application/ld+json">{JSON.stringify(STRUCTURED_DATA)}</script>
  </Seo>
);
