import { useEffect, useState, type ReactNode } from 'react';
import type { HeadFC } from 'gatsby';
import Seo from '../components/Seo';
import Starfield from '../components/Starfield';
import Cursor from '../components/Cursor';
import {
  ArrowIcon,
  CheckIcon,
  ChipIcon,
  GitHubIcon,
  RobotIcon,
  ShieldIcon,
  SparkIcon,
  TabsIcon,
} from '../components/Icons';
import avatar from '../images/avatar.jpg';
import xdevlabMark from '../images/xdevlab-mark.png';
import appStoreBadge from '../images/app-store-badge.svg';
import notidoIcon from '../images/notido-icon.png';
import notidoHome from '../images/notido-home.webp';
import notidoNote from '../images/notido-note.webp';

const GITHUB_URL = 'https://github.com/DannMolina';
const NOTIDO_APP_STORE_URL = 'https://apps.apple.com/app/id6815755294';
// Notido's site still lives at its SimplyDone address.
const NOTIDO_SITE_URL = 'https://simplydevlab.github.io/simplydone-site/';
const SITE_URL = 'https://simplydevlab.github.io/';

const PAGE_TITLE = 'xdevlab · Building, learning, crafting';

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
      name: 'xdevlab',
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

const RELEASES = [
  { version: '2.0', when: 'Nov 2026', text: 'A full redesign of Home, lists and History, and a new icon.' },
  { version: '2.1', when: 'Nov 2026', text: 'Notes arrive, linked to lists, with search on Home.' },
  { version: '2.2', when: 'Nov 2026', text: 'Note folders, formatting and photo albums.' },
  { version: '3.0', when: 'Now', text: 'SimplyDone becomes Notido, with bottom tabs and a new Home.' },
];

// Both are in stealth: name only, no links or product details.
const STARTUPS = [
  {
    name: 'Eventlyr',
    role: 'Co-founder',
    text: "A startup I co-founded and am building with the team. It's still in stealth, so the details stay under wraps for now.",
    bars: ['26%', '40%', '16%'],
  },
  {
    name: 'Fattbox',
    role: 'Core team',
    text: "In it since day one, building the tech from the ground up, with an early stake in where it goes. Also in stealth, more to share when it ships.",
    bars: ['34%', '18%', '30%'],
  },
];

const TRACKS: { title: string; text: string; icon: ReactNode }[] = [
  { title: 'AI', text: 'How models work, and how to build useful tools on top of them.', icon: <ChipIcon /> },
  {
    title: 'Robotics',
    text: 'Where code meets the physical world: sensors, motors and control.',
    icon: <RobotIcon />,
  },
  { title: 'Cybersecurity', text: "How systems break, and how to build them so they don't.", icon: <ShieldIcon /> },
];

const CAREER = ['Web Developer', 'Mobile App Developer', 'Senior / Project Lead'];
const CURRENT_ROLE = 'Senior Software Engineer';
const BUILDS_WITH = ['TypeScript', 'Node.js', 'Python', 'React Native', 'Expo', 'React'];
const LEARNING = ['AI', 'Robotics', 'Cybersecurity'];

const ROMAN = ['i.', 'ii.', 'iii.'];
const delay = (index: number) => (index > 0 ? ` d${Math.min(index, 3)}` : '');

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

// Fades each .reveal element in the first time it enters the viewport.
function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function IndexPage() {
  const scrolled = useScrolled();
  useReveal();

  return (
    <>
      <Starfield />
      <Cursor />
      <div className="page">
        <header className={`nav${scrolled ? ' scrolled' : ''}`}>
          <div className="wrap">
            <a className="wordmark" href="#top" aria-label="xdevlab home">
              <img src={xdevlabMark} alt="" width={28} height={28} />
              <span className="wm" aria-hidden="true">
                <b>X</b>DEVLAB
                <i />
              </span>
            </a>
            <nav className="nav-links" aria-label="Main">
              <a href="#work">Work</a>
              <a href="#lab">Lab</a>
              <a href="#about">About</a>
              <a className="btn" href={GITHUB_URL}>
                <GitHubIcon />
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="wrap">
              <a className="status reveal" href="#work">
                <b>New</b>
                <span>
                  SimplyDone is now <strong>Notido 3.0</strong>
                </span>
                <ArrowIcon />
              </a>
              <h1 className="reveal d1">
                Building, learning, <em>crafting.</em>
              </h1>
              <div className="hero-foot reveal d2">
                <p className="lead">
                  <strong>xdevlab</strong> is my personal portfolio: the apps I've shipped, the startups
                  I'm part of, and what I'm learning in AI, robotics and cybersecurity.
                </p>
                <div className="byline">
                  <img src={avatar} alt="" width={44} height={44} />
                  <p>
                    <strong>Dann Russell Molina</strong>
                    Senior Software Engineer · Philippines
                  </p>
                </div>
                <a className="scroll-cue label" href="#work">
                  <i />
                  Scroll
                </a>
              </div>
            </div>
          </section>

          <section className="block" id="work" aria-labelledby="work-heading">
            <div className="wrap">
              <div className="head reveal">
                <div className="index label">
                  <span>01</span>Work
                </div>
                <div>
                  <h2 id="work-heading" className="serif">
                    Shipped, and <em>in the making.</em>
                  </h2>
                  <p>
                    An app that's live on the App Store today, and startups I'm part of, still being built
                    behind the scenes.
                  </p>
                </div>
              </div>

              <article className="feature reveal" data-cursor="gold">
                <div className="feature-copy">
                  <div className="app-id">
                    <img src={notidoIcon} alt="" width={76} height={76} />
                    <div>
                      <h3>Notido</h3>
                      <p className="label">To-do lists &amp; notes</p>
                    </div>
                  </div>

                  <p className="formerly">
                    <s>SimplyDone</s>
                    <span className="to" aria-hidden="true">
                      →
                    </span>
                    Same app, new name and icon
                  </p>

                  <p className="desc">
                    A deliberately simple app for to-do lists and notes.{' '}
                    <span>Lists, tasks, notes, reminders and routines, kept simple.</span>
                  </p>

                  <ul className="whats-new">
                    <li>
                      <CheckIcon />
                      <span>
                        <strong>Tabs at the bottom.</strong> Home, Lists, Notes and Settings, one tap away.
                      </span>
                    </li>
                    <li>
                      <CheckIcon />
                      <span>
                        <strong>A new Lists tab.</strong> Search every list, or filter to Pinned, Active or
                        Completed.
                      </span>
                    </li>
                    <li>
                      <CheckIcon />
                      <span>
                        <strong>A tidier Home.</strong> Up Next, group cards and All Lists, however many lists
                        you keep.
                      </span>
                    </li>
                  </ul>

                  <div className="actions">
                    <a className="store" href={NOTIDO_APP_STORE_URL}>
                      <img src={appStoreBadge} alt="Download on the App Store" width={138} height={46} />
                    </a>
                    <a className="btn" href={NOTIDO_SITE_URL}>
                      Learn more
                      <ArrowIcon />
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

                <div className="feature-art" aria-hidden="true">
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
                      <SparkIcon />
                    </span>
                    <span>
                      <strong>No account</strong>Your lists stay on your iPhone
                    </span>
                  </div>
                </div>
              </article>

              <div className="log">
                <h3 className="index label reveal">Shipping log</h3>
                <ol>
                  {RELEASES.map((release, i) => {
                    const isNow = i === RELEASES.length - 1;
                    return (
                      <li key={release.version} className={`reveal${delay(i)}${isNow ? ' now' : ''}`}>
                        <span className="v">{release.version}</span>
                        <span className={`when label${isNow ? ' lab' : ''}`}>{release.when}</span>
                        <p>{release.text}</p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="ventures">
                {STARTUPS.map((startup, i) => (
                  <article key={startup.name} className={`venture reveal${delay(i)}`}>
                    <div className="top">
                      <span className="label">{startup.role}</span>
                      <span className="tag">Stealth</span>
                    </div>
                    <h3>{startup.name}</h3>
                    <p>{startup.text}</p>
                    <div className="redacted" aria-hidden="true">
                      {startup.bars.map((width, j) => (
                        <i key={j} style={{ width }} />
                      ))}
                    </div>
                  </article>
                ))}
                <article className={`venture more reveal${delay(STARTUPS.length)}`}>
                  <span className="label lab">Currently brewing</span>
                  <p className="serif">More ideas are brewing.</p>
                  <p>Follow along on GitHub to see what ships next.</p>
                </article>
              </div>
            </div>
          </section>

          <section className="block" id="lab" aria-labelledby="lab-heading">
            <div className="wrap">
              <div className="head reveal">
                <div className="index label">
                  <span>02</span>Now exploring
                </div>
                <div>
                  <h2 id="lab-heading" className="serif">
                    Always <em>learning.</em>
                  </h2>
                  <p>
                    Beyond apps, I'm learning three fields that are changing what software can do. Expect
                    experiments here as they take shape.
                  </p>
                </div>
              </div>
              <div className="tracks">
                {TRACKS.map((track, i) => (
                  <article key={track.title} className={`track reveal${delay(i)}`}>
                    <span className="num">{ROMAN[i]}</span>
                    <span className="ico">{track.icon}</span>
                    <h3>{track.title}</h3>
                    <p>{track.text}</p>
                    <span className="tag">Learning</span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="block" id="about" aria-labelledby="about-heading">
            <div className="wrap about">
              <h2 id="about-heading" className="index label reveal">
                <span>03</span>About me
              </h2>
              <div className="about-body">
                <div className="reveal">
                  <p className="quote">
                    From the web, to mobile, to leading teams. This is where I <em>craft my own</em> things.
                  </p>
                  <p className="copy">
                    I started as a web developer, moved into mobile apps, then grew into a senior and project
                    lead role. Today I'm a senior software engineer at another company. xdevlab is my
                    personal portfolio, where I share what I build outside of work: my own apps, the startups
                    I'm part of, and experiments in AI, robotics and cybersecurity.
                  </p>
                </div>
                <aside className="profile-card reveal d1" aria-label="Profile">
                  <div className="who">
                    <img src={avatar} alt="Dann Russell Molina" width={72} height={72} />
                    <div>
                      <strong>Dann Russell Molina</strong>
                      <span className="label">Philippines</span>
                    </div>
                  </div>
                  <ol className="path" aria-label="Career">
                    {CAREER.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                    <li className="now">
                      {CURRENT_ROLE}
                      <span className="label">Now</span>
                    </li>
                  </ol>
                  <div className="stack-group">
                    <span className="label">Builds with</span>
                    <ul className="stack">
                      {BUILDS_WITH.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="stack-group">
                    <span className="label">Learning</span>
                    <ul className="stack learning">
                      {LEARNING.map((field) => (
                        <li key={field}>{field}</li>
                      ))}
                    </ul>
                  </div>
                  <a className="btn" href={GITHUB_URL}>
                    <GitHubIcon />
                    View GitHub
                  </a>
                </aside>
              </div>
            </div>
          </section>

          <section className="contact" aria-labelledby="contact-heading">
            <div className="wrap reveal">
              <span className="label lab">Get in touch</span>
              <h2 id="contact-heading">
                Have an idea worth <em>building?</em>
              </h2>
              <p>I'm always happy to talk about apps, startups, AI, robotics and security.</p>
              <div className="row">
                <a className="btn solid" href={GITHUB_URL}>
                  <GitHubIcon />
                  Say hi on GitHub
                </a>
                <a className="btn" href={NOTIDO_APP_STORE_URL}>
                  Try Notido
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="wrap">
            <span className="label">© {new Date().getFullYear()} xdevlab</span>
            <nav className="label" aria-label="Footer">
              <a href={NOTIDO_SITE_URL}>Notido</a>
              <a href={GITHUB_URL}>GitHub</a>
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}

// Marks JS as running before first paint, so .reveal elements start hidden only when
// the script that fades them in will run.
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
