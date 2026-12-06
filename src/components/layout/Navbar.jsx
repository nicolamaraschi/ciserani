import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Smartphone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Optically balanced 3 + 3 links around the centered Re Smile logo (which links to Home)
  const leftLinks = [
    { name: 'Chi Siamo', path: '/chi-siamo' },
    { name: 'Team', path: '/team' },
    { name: 'Specializzazioni', path: '/specializzazioni' },
  ];

  const rightLinks = [
    { name: 'I Nostri Lavori', path: '/i-nostri-lavori' },
    { name: 'News', path: '/news' },
    { name: 'Contatti', path: '/contatti' },
  ];

  const mobileLinks = [
    { name: 'Home', path: '/' },
    ...leftLinks,
    ...rightLinks,
  ];

  const renderDesktopLink = (link) => {
    const isActive = location.pathname === link.path;
    return (
      <Link
        key={link.path}
        to={link.path}
        className={`relative py-1.5 font-serif text-[16px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-300 group ${
          isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <span>{link.name}</span>
        <span
          className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#4da8bd] transition-transform duration-300 origin-center ${
            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Tier 1: Symmetric Architectural Utility Bar (Desktop) */}
      <div
        className={`hidden md:block bg-slate-900 text-slate-300 border-b border-white/10 transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-9 grid grid-cols-[1fr_auto_1fr] items-center text-[11px] tracking-wide">
          {/* Left Info: Address + Email */}
          <div className="flex items-center justify-start gap-3.5 min-w-0">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Via+degli+Zuccaro+5,+20146+Milano"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <MapPin size={12} className="text-[#67bdd1] shrink-0" />
              <span>Via degli Zuccaro, 5 · Milano</span>
            </a>
            <span className="h-3 w-px bg-white/15 shrink-0" />
            <a
              href="mailto:info@studioresmile.it"
              className="flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <Mail size={12} className="text-[#67bdd1] shrink-0" />
              <span>info@studioresmile.it</span>
            </a>
          </div>

          {/* Center Eyebrow */}
          <div className="hidden xl:flex items-center justify-center px-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
            Dal 1979 · Milano
          </div>

          {/* Right Info: Landline + Mobile + Socials */}
          <div className="flex items-center justify-end gap-3.5">
            <a
              href="tel:02427289"
              className="flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone size={12} className="text-[#67bdd1] shrink-0" />
              <span>02.427289</span>
            </a>
            <span className="h-3 w-px bg-white/15 shrink-0" />
            <a
              href="tel:+393522174766"
              className="flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Smartphone size={12} className="text-[#67bdd1] shrink-0" />
              <span>352 217 4766</span>
            </a>
            <span className="h-3 w-px bg-white/15 shrink-0" />
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/studio_drciserani/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Re Smile"
                className="text-slate-300 hover:text-[#67bdd1] transition-colors"
              >
                <Instagram size={13} />
              </a>
              <a
                href="https://www.facebook.com/ciseraniroberto/?locale=it_IT"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook Re Smile"
                className="text-slate-300 hover:text-[#67bdd1] transition-colors"
              >
                <Facebook size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tier 2: Perfectly Symmetric Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          scrolled || isOpen
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-slate-200/80'
            : 'bg-white/85 backdrop-blur-md border-slate-200/50'
        }`}
      >
        <div
          className={`max-w-7xl w-full mx-auto px-6 transition-all duration-300 ${
            scrolled ? 'h-[64px]' : 'h-[72px]'
          }`}
        >
          {/* Desktop 3-Column Symmetric Grid: [Left Links] | [Centered Logo] | [Right Links] */}
          <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center h-full">
            {/* Left Links */}
            <div className="flex items-center justify-end gap-7 lg:gap-10 pr-8 lg:pr-14">
              {leftLinks.map(renderDesktopLink)}
            </div>

            {/* Dead-Center Logo */}
            <Link
              to="/"
              aria-label="Re Smile Home"
              className="flex items-center justify-center px-2 group"
            >
              <img
                src="/logoScritta.png"
                alt="Re Smile"
                className={`w-auto object-contain transition-all duration-300 group-hover:opacity-85 ${
                  scrolled ? 'h-8' : 'h-9 lg:h-10'
                }`}
              />
            </Link>

            {/* Right Links */}
            <div className="flex items-center justify-start gap-7 lg:gap-10 pl-8 lg:pl-14">
              {rightLinks.map(renderDesktopLink)}
            </div>
          </div>

          {/* Mobile Symmetric Bar: [Quick Call] | [Centered Logo] | [Menu Toggle] */}
          <div className="md:hidden grid grid-cols-[40px_1fr_40px] items-center h-full">
            <a
              href="tel:02427289"
              aria-label="Chiama Studio Re Smile"
              className="w-10 h-10 rounded-full bg-slate-100 text-slate-900 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <Phone size={18} />
            </a>

            <Link to="/" aria-label="Re Smile Home" className="flex items-center justify-center">
              <img
                src="/logoScritta.png"
                alt="Re Smile"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <button
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer with All Studio Info */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl"
            >
              <div className="px-6 py-6 flex flex-col space-y-4">
                {mobileLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-serif text-xl font-bold transition-colors ${
                      location.pathname === link.path
                        ? 'text-slate-900'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* Contact & Social Details in Mobile Drawer */}
                <div className="pt-5 mt-2 border-t border-slate-100 space-y-3 text-sm text-slate-600">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Via+degli+Zuccaro+5,+20146+Milano"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5"
                  >
                    <MapPin size={15} className="text-[#4da8bd] shrink-0" />
                    <span>Via degli Zuccaro, 5 · 20146 Milano</span>
                  </a>
                  <a href="mailto:info@studioresmile.it" className="flex items-center gap-2.5">
                    <Mail size={15} className="text-[#4da8bd] shrink-0" />
                    <span>info@studioresmile.it</span>
                  </a>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href="tel:02427289"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 bg-slate-900 text-white py-3 px-4 rounded-xl text-sm font-semibold"
                    >
                      <Phone size={15} />
                      <span>02.427289</span>
                    </a>
                    <a
                      href="tel:+393522174766"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 bg-slate-100 text-slate-900 py-3 px-4 rounded-xl text-sm font-semibold"
                    >
                      <Smartphone size={15} />
                      <span>352 217 4766</span>
                    </a>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href="https://www.instagram.com/studio_drciserani/"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-full bg-slate-100 text-slate-700 hover:text-slate-900"
                      aria-label="Instagram"
                    >
                      <Instagram size={16} />
                    </a>
                    <a
                      href="https://www.facebook.com/ciseraniroberto/?locale=it_IT"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-full bg-slate-100 text-slate-700 hover:text-slate-900"
                      aria-label="Facebook"
                    >
                      <Facebook size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
