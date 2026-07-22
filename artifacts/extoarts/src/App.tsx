import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-[Geist,sans-serif]">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '70% center' }}
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Navbar */}
      <div className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
          Extoarts
        </span>
        <nav className="ml-10 hidden items-center gap-8 md:flex">
          {['Home', 'Projects', 'Studio', 'Reach Us'].map((link) => (
            <a key={link} className="text-sm text-white/80 transition-colors hover:text-white cursor-pointer">
              {link}
            </a>
          ))}
        </nav>
        
        <button data-testid="button-lets-talk-desktop" className="hidden md:block rounded-lg bg-white px-5 py-2 text-sm font-medium text-black hover:scale-105 transition-transform">
          Let's Talk
        </button>

        <button 
          data-testid="button-mobile-menu"
          onClick={() => setMobileMenuOpen(v => !v)} 
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden active:scale-90 transition-transform"
        >
          <span className={`absolute transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'}`}>
            <Menu size={22} className="text-white" />
          </span>
          <span className={`absolute transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'}`}>
            <X size={22} className="text-white" />
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute inset-x-0 top-0 z-20 bg-black/98 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'h-screen opacity-100' : 'h-0 opacity-0 pointer-events-none'}`}>
        <div className={`flex h-full flex-col justify-center px-8 transition-all duration-500 delay-100 ${mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <nav className="flex flex-col gap-6 mb-8">
            {['Home', 'Projects', 'Studio', 'Reach Us'].map(link => (
              <a key={link} onClick={() => setMobileMenuOpen(false)} className="text-3xl font-medium text-white/90 hover:text-white cursor-pointer transition-colors">
                {link}
              </a>
            ))}
          </nav>
          <button data-testid="button-lets-talk-mobile" onClick={() => setMobileMenuOpen(false)} className="mt-6 self-start rounded-full bg-white px-8 py-3.5 text-base font-medium text-black hover:scale-105 transition-transform">
            Let's Talk
          </button>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 flex h-[calc(100vh-80px)] flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        <div className="max-w-3xl">
          <p
            className="mb-4 text-xs text-white/90 sm:mb-6 sm:text-sm"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.2s both' }}
          >
            Brand &amp; Visual Storytelling
          </p>
          <h1
            className="text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.4s both' }}
          >
            Shaping visual /<br />narratives, /<br />one pixel at a time.
          </h1>
        </div>

        <div>
          <p
            className="mb-5 max-w-sm text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.7s both' }}
          >
            Turning vision into reality through craft, motion, and an endless pursuit of beauty.
          </p>
          <button
            data-testid="button-explore-work"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:scale-105 transition-transform sm:px-6 sm:py-3"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.9s both' }}
          >
            Explore Work
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}