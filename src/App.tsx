import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  CloudCog,
  Code2,
  Linkedin,
  Mail,
  Menu,
  Network,
  ShieldCheck,
  Users,
  X,
  Zap,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Placeholders — swap these before launch.
// ---------------------------------------------------------------------------
const CONTACT_EMAIL_URL = 'mailto:hello@vantageitpartners.com'; // PLACEHOLDER — swap with real address
const LINKEDIN_URL = 'https://www.linkedin.com/company/PLACEHOLDER_LINKEDIN'; // PLACEHOLDER — swap with real company page

// Hero background videos. Swap each src with real hosted footage (https://, own CDN only).
const HERO_VIDEOS = [
  { label: 'Software & Engineering', src: 'PLACEHOLDER_VIDEO_1' }, // suggested footage: office
  { label: 'DevOps & Cloud', src: 'PLACEHOLDER_VIDEO_2' }, // suggested footage: laptop workspace
  { label: 'Data & Analytics', src: 'PLACEHOLDER_VIDEO_3' }, // suggested footage: handshake / meeting
  { label: 'Leadership Search', src: 'PLACEHOLDER_VIDEO_4' }, // suggested footage: city skyline
];

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

const EASE = 'cubic-bezier(0.4,0,0.2,1)';

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] bg-linear-to-b from-black/80 via-black/40 to-transparent">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
          <a href="#top" className="text-xl italic text-white sm:text-2xl">
            <span className="hidden sm:inline">Vantage IT Partners</span>
            <span className="sm:hidden">Vantage</span>
          </a>

          {/* Desktop nav pill */}
          <div className="liquid-glass hidden items-center gap-1 rounded-full p-1.5 pl-5 font-sans md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 text-sm text-white/90 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-105"
            >
              Get In Touch
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="liquid-glass relative flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          >
            <Menu
              className={`absolute h-5 w-5 transition-all duration-300 ${
                menuOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              className={`absolute h-5 w-5 transition-all duration-300 ${
                menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${menuOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionTimingFunction: EASE }}
          onClick={closeMenu}
        />
        <div className="relative flex h-full flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className={`text-3xl text-white transition-all duration-500 ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{
                transitionTimingFunction: EASE,
                transitionDelay: menuOpen ? `${100 + i * 50}ms` : '0ms',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT_EMAIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className={`mt-6 rounded-full bg-white px-8 py-3 font-sans text-sm font-medium text-black transition-all duration-500 ${
              menuOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
            }`}
            style={{
              transitionTimingFunction: EASE,
              transitionDelay: menuOpen ? '300ms' : '0ms',
            }}
          >
            Get In Touch
          </a>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
function Hero() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const cooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (cooldownRef.current) clearTimeout(cooldownRef.current);
    };
  }, []);

  const switchVideo = (index: number) => {
    if (index === activeVideo || isTransitioning) return;
    setActiveVideo(index);
    setIsTransitioning(true);
    cooldownRef.current = setTimeout(() => setIsTransitioning(false), 1000);
  };

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background video layer */}
      {HERO_VIDEOS.map((video, i) => (
        <video
          key={video.label}
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === activeVideo ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Legibility scrim over the video */}
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-black/70" />

      {/*
        Optional transparent PNG overlay (z-index 1). Uncomment once the real
        asset exists — skip entirely if it looks cluttered.

        <img
          src="PLACEHOLDER_OVERLAY_PNG"
          alt=""
          aria-hidden="true"
          className="drift pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover"
        />
      */}

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-6 pt-32 sm:px-8 md:pt-40">
        <div className="liquid-glass w-fit rounded-full px-4 py-1.5">
          <p className="font-sans text-xs text-white/90 sm:text-sm">
            Trusted by teams hiring across the US tech stack
          </p>
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl leading-[1.1] text-white sm:text-5xl md:text-7xl lg:text-[5.5rem]">
          Talent That Moves
          <br />
          As Fast As You Do
        </h1>

        <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-white/80 sm:text-lg">
          We connect US companies with vetted software, DevOps, cloud, and data
          talent — screened, ready, and placed fast.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 font-sans">
          <a
            href={CONTACT_EMAIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-105"
          >
            Contact Us
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white transition-colors hover:text-white/80"
          >
            View on LinkedIn
          </a>
        </div>

        {/* Video switcher */}
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-sans">
          {HERO_VIDEOS.map((video, i) => (
            <button
              key={video.label}
              type="button"
              onClick={() => switchVideo(i)}
              className={`border-b-2 pb-1 text-xs transition-all duration-300 sm:text-sm ${
                i === activeVideo
                  ? 'border-white text-white'
                  : 'border-transparent text-white/50 hover:text-white/80'
              }`}
            >
              {video.label}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        {/* Bottom stats */}
        <div className="flex flex-col gap-2 pb-10 font-sans text-xs text-white/70 sm:flex-row sm:items-center sm:gap-4 sm:text-sm">
          <span>500+ Candidates Placed</span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span>50+ Client Partnerships</span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span>48hr Avg. Turnaround</span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span>Software · DevOps · Cloud · Data</span>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
const SERVICES = [
  {
    icon: Code2,
    title: 'Software Engineering',
    description: 'Frontend, backend, and full-stack talent, vetted for real-world delivery.',
  },
  {
    icon: CloudCog,
    title: 'DevOps & Cloud',
    description: 'Infrastructure, CI/CD, and cloud engineers who ship reliably.',
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics',
    description: 'Data engineers, analysts, and scientists who turn data into decisions.',
  },
  {
    icon: Users,
    title: 'Leadership Search',
    description: 'Senior and executive hires for teams that need someone day one.',
  },
];

function Services() {
  return (
    <section id="services" className="bg-neutral-950 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-white/50">
          What We Place
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl text-white sm:text-4xl md:text-5xl">
          Services
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="liquid-glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(255,255,255,0.08)]"
            >
              <service.icon className="h-7 w-7 text-white/80" />
              <h3 className="mt-5 text-xl text-white">{service.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/60">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// How It Works
// ---------------------------------------------------------------------------
const STEPS = [
  {
    title: 'Share the Role',
    description: 'Tell us what you’re hiring for and what “great” looks like.',
  },
  {
    title: 'We Screen & Shortlist',
    description: 'We vet for skill, communication, and fit before you see a resume.',
  },
  {
    title: 'You Interview & Hire',
    description: 'Fast turnaround, no fluff, no unqualified pipeline.',
  },
];

function HowItWorks() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="how-it-works" className="bg-black px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-white/50">
          The Process
        </p>
        <h2 className="mt-3 text-3xl text-white sm:text-4xl md:text-5xl">How It Works</h2>

        <div ref={ref} className="relative mt-16">
          {/* Connecting line — horizontal on desktop, vertical on mobile */}
          <div className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-white/15 md:block" />
          <div className="absolute bottom-12 left-1/2 top-8 w-px -translate-x-1/2 bg-white/15 md:hidden" />

          <div className="grid gap-14 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className={`relative flex flex-col items-center text-center transition-all duration-700 ${
                  inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: `${i * 150}ms`, transitionTimingFunction: EASE }}
              >
                <div className="liquid-glass flex h-16 w-16 items-center justify-center rounded-full bg-black/60 text-2xl italic text-white">
                  {i + 1}
                </div>
                <h3 className="mt-6 text-2xl text-white">{step.title}</h3>
                <p className="mt-2 max-w-xs font-sans text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Why Us
// ---------------------------------------------------------------------------
const REASONS = [
  {
    icon: Zap,
    title: 'Speed',
    description: 'Most roles see qualified candidates within 48 hours.',
  },
  {
    icon: ShieldCheck,
    title: 'Rigor',
    description: 'Every candidate is technically and communication-screened before intro.',
  },
  {
    icon: Network,
    title: 'Reach',
    description: 'Deep network across software, DevOps, cloud, and data talent pools.',
  },
];

function WhyUs() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="why-us" className="bg-neutral-950 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-white/50">
          Why Vantage
        </p>
        <h2 className="mt-3 text-3xl text-white sm:text-4xl md:text-5xl">Why Us</h2>

        <div ref={ref} className="mt-12 grid gap-10 md:grid-cols-3">
          {REASONS.map((reason, i) => (
            <div
              key={reason.title}
              className={`transition-all duration-700 ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${i * 150}ms`, transitionTimingFunction: EASE }}
            >
              <div className="liquid-glass flex h-12 w-12 items-center justify-center rounded-xl">
                <reason.icon className="h-6 w-6 text-white/80" />
              </div>
              <h3 className="mt-5 text-2xl text-white">{reason.title}</h3>
              <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-white/60">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Contact / Footer
// ---------------------------------------------------------------------------
function Contact() {
  return (
    <section id="contact" className="bg-black px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="text-4xl text-white sm:text-5xl md:text-6xl">
          Let&rsquo;s Build Your Team
        </h2>
        <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-white/70">
          Reach out directly — we respond fast.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 font-sans">
          <a
            href={CONTACT_EMAIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-105"
          >
            <Mail className="h-4 w-4" />
            Email Us
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-colors hover:text-white/80"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>

        <p className="mt-16 font-sans text-xs text-white/40">
          Vantage IT Partners · City, State {/* PLACEHOLDER — swap with real location */}
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------
export default function App() {
  return (
    <main className="bg-black">
      <Nav />
      <Hero />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Contact />
    </main>
  );
}
