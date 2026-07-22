import { useState } from 'react';
import { Menu, X, ArrowRight, CheckCircle, Star, Clock, DollarSign, MessageSquare, Shield, Users, Zap } from 'lucide-react';

const NAV_LINKS: { label: string; id: string }[] = [
  { label: 'Home', id: 'hero' },
  { label: 'Services', id: 'services' },
  { label: 'Workflow', id: 'why' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Pricing', id: 'cta' },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const WHY_ITEMS = [
  {
    icon: DollarSign,
    title: '10% Flat Fee — No Hidden Costs',
    body: 'Traditional agencies take 30–50%. We take 10%. 90% of your editing budget goes directly to the specialist editor assigned to your project.',
    badge: '90% to your editor',
  },
  {
    icon: Users,
    title: 'Niche-Matched Specialists',
    body: "We don't assign a generalist editor to your gaming channel. You get a gaming editor — someone who lives and breathes your content type.",
    badge: 'Not generalists',
  },
  {
    icon: Clock,
    title: 'Real Deadlines. Real Accountability.',
    body: "Missed deadline = free project. That's our policy. We don't give excuses — we give results within the timeframe we agree on.",
    badge: '3–5 day turnaround',
  },
  {
    icon: Shield,
    title: 'No Lock-In. No Retainers Required.',
    body: 'Pay per project or set up a monthly volume deal. Either way, no minimum commitments, no setup fees, and no cancellation penalties.',
    badge: 'Start anytime',
  },
  {
    icon: MessageSquare,
    title: 'Direct Communication via Discord',
    body: 'No ticket queues, no account managers. You talk directly to your editor in a private Discord channel. Revisions are fast and collaborative.',
    badge: 'Zero friction',
  },
  {
    icon: Star,
    title: 'Verified 5-Star Track Record',
    body: 'Every review on our Discord server is from a real client who received and approved their project. No fake reviews, no inflated ratings.',
    badge: '5.0 average rating',
  },
];

const STATS = [
  { value: '120+', label: 'Projects Delivered', sub: 'Videos edited, thumbnails designed, channels grown' },
  { value: '4.5★', label: 'Trustpilot Rating', sub: '5.0 on Discord · verified reviews' },
  { value: '10%', label: 'Flat Agency Fee', sub: '90% of your budget goes directly to your editor' },
  { value: '48h', label: 'Rush Turnaround', sub: 'Rush delivery for urgent projects, guaranteed' },
];

const SERVICES = [
  {
    title: 'YouTube Video Editing',
    body: 'High-retention edits that keep viewers watching till the end.',
  },
  {
    title: 'Thumbnail Design',
    body: 'Scroll-stopping thumbnails that boost CTR and views.',
  },
  {
    title: 'YouTube Shorts',
    body: 'Viral short-form edits built for maximum reach.',
  },
  {
    title: 'Channel Automation',
    body: 'We handle your content engine so you can focus on growth.',
  },
];

const TESTIMONIALS = [
  {
    quote: '10/10 services. Best team completed within the deadline of 1 hour and best quality, no revisions needed.',
    name: 'Mr SYTH',
    service: 'Thumbnail Design',
    date: 'Dec 2024',
  },
  {
    quote: 'ExtoArts is super professional and creative. They delivered my work on time with amazing quality. Highly recommend!',
    name: 'MANIK KAMBOJ',
    service: 'Motion Graphics',
    date: 'Nov 2024',
  },
  {
    quote: 'I really liked the service, and the bot was ready within the time that was promised.',
    name: 'Directional',
    service: 'Script + Thumbnail + Logo',
    date: 'Oct 2024',
  },
  {
    quote: "Got a script, thumbnail, and logo made and I'm really impressed. Everything came out clean, creative, and exactly what I needed. Super affordable too. Honestly, great work for the price.",
    name: 'Verified Creator',
    service: 'Script + Thumbnail + Logo',
    date: 'Apr 2025',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-black font-[Geist,sans-serif] text-white">

      {/* ── Sticky Navbar ── */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16 bg-black/60 backdrop-blur-md border-b border-white/[0.06]">
        <div className="flex items-center gap-10">
          <span onClick={() => scrollTo('hero')} className="text-lg font-semibold tracking-tight text-white sm:text-xl cursor-pointer">Extoarts</span>
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.id} onClick={() => scrollTo(link.id)} className="text-sm text-white/70 transition-colors hover:text-white cursor-pointer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <button
          data-testid="button-lets-talk-desktop"
          onClick={() => scrollTo('cta')}
          className="hidden md:block rounded-lg bg-white px-5 py-2 text-sm font-medium text-black hover:scale-105 transition-transform"
        >
          Start a Project
        </button>

        <button
          data-testid="button-mobile-menu"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden active:scale-90 transition-transform"
        >
          <span className={`absolute transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'}`}>
            <Menu size={22} className="text-white" />
          </span>
          <span className={`absolute transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'}`}>
            <X size={22} className="text-white" />
          </span>
        </button>
      </header>

      {/* ── Mobile Menu ── */}
      <div className={`fixed inset-x-0 top-0 z-40 bg-black/98 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'h-screen opacity-100' : 'h-0 opacity-0 pointer-events-none'}`}>
        <div className={`flex h-full flex-col justify-center px-8 transition-all duration-500 delay-100 ${mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <nav className="flex flex-col gap-6 mb-8">
            {NAV_LINKS.map((link) => (
              <a key={link.id} onClick={() => { scrollTo(link.id); setMobileMenuOpen(false); }} className="text-3xl font-medium text-white/90 hover:text-white cursor-pointer transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <button
            data-testid="button-lets-talk-mobile"
            onClick={() => { scrollTo('cta'); setMobileMenuOpen(false); }}
            className="mt-6 self-start rounded-full bg-white px-8 py-3.5 text-base font-medium text-black hover:scale-105 transition-transform"
          >
            Start a Project
          </button>
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section id="hero" className="relative h-screen w-full overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: '70% center' }}
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/70" />

        {/* Hero Content */}
        <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-12 pt-32 sm:pb-16 sm:pt-40 md:px-12 md:pb-20 md:pt-44 lg:px-16">
          <div className="max-w-3xl">
            <p
              className="mb-4 text-xs text-white/80 sm:mb-6 sm:text-sm tracking-widest uppercase"
              style={{ animation: 'fadeSlideUp 0.8s ease 0.2s both' }}
            >
              YouTube Video Editing &amp; Thumbnail Design
            </p>
            <h1
              className="text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
              style={{ animation: 'fadeSlideUp 0.8s ease 0.4s both' }}
            >
              Where<br />You Are<br />Valued.
            </h1>
          </div>

          <div>
            <p
              className="mb-6 max-w-sm text-sm leading-relaxed text-white/60 sm:max-w-lg sm:text-base md:text-lg"
              style={{ animation: 'fadeSlideUp 0.8s ease 0.7s both' }}
            >
              YouTube video editing, thumbnail design, and Shorts for creators who want real results. Flat 10% agency fee — 90% goes directly to your editor.
            </p>
            <div
              className="flex flex-wrap items-center gap-4"
              style={{ animation: 'fadeSlideUp 0.8s ease 0.9s both' }}
            >
              <button
                data-testid="button-explore-work"
                onClick={() => scrollTo('why')}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:scale-105 transition-transform sm:px-6 sm:py-3"
              >
                Let's Clear Things Up
                <ArrowRight size={16} />
              </button>
              <a onClick={() => scrollTo('why')} className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer">
                How We Work →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-white/[0.08] bg-white/[0.03]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.value} className="flex flex-col gap-1 px-8 py-10 md:py-12">
              <span className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{stat.value}</span>
              <span className="text-sm font-medium text-white/80">{stat.label}</span>
              <span className="mt-1 text-xs leading-relaxed text-white/40">{stat.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why ExtoArts ── */}
      <section id="why" className="scroll-mt-20 px-6 py-24 md:px-12 md:py-32 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-white/40">Why ExtoArts</p>
          <h2 className="mb-16 max-w-xl text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Why YouTube Creators Choose ExtoArts.
          </h2>

          <div className="grid gap-px bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col gap-4 bg-black p-8 hover:bg-white/[0.03] transition-colors">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.07]">
                    <Icon size={16} className="text-white/70" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-medium text-white leading-snug">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-white/50">{item.body}</p>
                  </div>
                  <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1 text-xs text-white/60">
                    <CheckCircle size={11} className="text-white/40" />
                    {item.badge}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={() => scrollTo('cta')} className="rounded-lg bg-white px-6 py-2.5 text-sm font-medium text-black hover:scale-105 transition-transform">
              See Pricing
            </button>
            <button onClick={() => scrollTo('why')} className="rounded-lg border border-white/20 px-6 py-2.5 text-sm font-medium text-white/80 hover:border-white/40 hover:text-white transition-colors">
              How We Work
            </button>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="scroll-mt-20 border-t border-white/[0.08] bg-white/[0.02] px-6 py-24 md:px-12 md:py-32 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-white/40">Our Services</p>
          <h2 className="mb-16 text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Crafted for Creators.
          </h2>

          <div className="grid gap-px bg-white/[0.07] sm:grid-cols-2">
            {SERVICES.map((svc, i) => (
              <div key={svc.title} className="group flex flex-col justify-between gap-8 bg-black p-8 hover:bg-white/[0.03] transition-colors">
                <div>
                  <span className="mb-5 block text-xs text-white/30">0{i + 1}</span>
                  <h3 className="mb-3 text-xl font-medium text-white">{svc.title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{svc.body}</p>
                </div>
                <a className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white cursor-pointer group-hover:text-white/80">
                  Explore <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="portfolio" className="scroll-mt-20 border-t border-white/[0.08] px-6 py-24 md:px-12 md:py-32 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-white/40">Our Work</p>
          <h2 className="mb-4 text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Built for Creators.
          </h2>
          <p className="mb-16 text-sm text-white/40">
            5.0 average · verified creators on Discord
          </p>

          <div className="grid gap-px bg-white/[0.07] sm:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="flex flex-col justify-between gap-6 bg-black p-8 hover:bg-white/[0.03] transition-colors">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-white/70 text-white/70" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-white/70 flex-1">"{t.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.service}</p>
                  </div>
                  <span className="rounded-full border border-white/[0.1] px-3 py-1 text-xs text-white/40">{t.date} · Verified</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm text-white/60 hover:border-white/30 hover:text-white transition-colors cursor-pointer">
              4.5 on Trustpilot <ArrowRight size={13} />
            </a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm text-white/60 hover:border-white/30 hover:text-white transition-colors cursor-pointer">
              Verified on YTJobs <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section id="cta" className="scroll-mt-20 border-t border-white/[0.08] bg-white/[0.02] px-6 py-28 md:px-12 md:py-40 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs uppercase tracking-widest text-white/40">Start Today</p>
          <h2 className="mb-6 text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Ready to level up<br />your channel?
          </h2>
          <p className="mb-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
            Get a custom quote in hours. No commitment, no sales script. Just real editors doing great work.
          </p>

          <div className="flex flex-wrap items-center gap-5 mb-12">
            <button
              data-testid="button-start-project"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-medium text-black hover:scale-105 transition-transform"
            >
              Start a Project <ArrowRight size={15} />
            </button>
            <a onClick={() => scrollTo('portfolio')} className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors cursor-pointer">
              View Portfolio <ArrowRight size={13} />
            </a>
          </div>

          <div className="flex flex-wrap gap-6">
            {['No lock-in contracts', '3–5 day turnaround', '5.0 rated on Discord'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-white/40">
                <CheckCircle size={14} className="text-white/30" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.08] px-6 py-8 md:px-12 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <span className="text-sm font-semibold tracking-tight text-white/70">Extoarts</span>
          <p className="text-xs text-white/30">© {new Date().getFullYear()} ExtoArts. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Discord'].map((link) => (
              <a key={link} className="text-xs text-white/40 hover:text-white transition-colors cursor-pointer">{link}</a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}
