'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navigation() {
  const { t } = useLanguage();
  const [bgOpacity, setBgOpacity] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastClickTime = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setBgOpacity(Math.min(window.scrollY / 200, 1));
      if (Date.now() - lastClickTime.current < 650) return;
      const sections = ['home', 'o-mnie', 'portfolio', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const elTop = el.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY >= elTop - 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const smoothScrollTo = (targetY: number) => {
    const start = window.scrollY;
    const dist = targetY - start;
    if (Math.abs(dist) < 1) return;
    const duration = 400;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      window.scrollTo(0, start + dist * ease);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    lastClickTime.current = Date.now();
    const element = document.getElementById(sectionId);
    if (!element) return;
    const navHeight = 72;
    const top = element.getBoundingClientRect().top + window.scrollY - navHeight;
    smoothScrollTo(top);
  };

  const scrollToBottom = () => {
    setMobileOpen(false);
    smoothScrollTo(document.body.scrollHeight);
  };

  const navLinks = [
    { id: 'home', label: t('nav.start') },
    { id: 'o-mnie', label: 'O mnie' },
    { id: 'portfolio', label: t('nav.portfolio') },
  ];

  return (
    <>
      {/* Mobile backdrop — zamyka menu po tapnięciu poza nim */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="fixed w-full top-0 z-50 flex justify-center pt-3 px-4">
        <nav
          className="w-full max-w-5xl"
          style={{
            background: `rgba(14,14,18,${0.12 + bgOpacity * 0.80})`,
            backdropFilter: `blur(${6 + bgOpacity * 18}px) saturate(${120 + bgOpacity * 60}%)`,
            border: `1px solid rgba(255,255,255,${0.05 + bgOpacity * 0.06})`,
            borderRadius: mobileOpen ? '16px 16px 0 0' : '16px',
            boxShadow: bgOpacity > 0.3 ? `0 8px 40px rgba(0,0,0,${bgOpacity * 0.6})` : 'none',
            transition: 'background 0.1s linear, backdrop-filter 0.1s linear, box-shadow 0.1s linear',
          }}
        >
          <div className="px-5 py-3 flex items-center gap-6">
            {/* Brand - left */}
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center hover:opacity-80 transition-opacity duration-300 flex-shrink-0"
            >
              <Image
                src="/krecik.png"
                alt="WIKAK Logo"
                width={38}
                height={38}
                className="object-cover rounded-full"
                draggable={false}
              />
            </button>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Nav links — desktop only */}
            <div className="hidden md:flex items-center gap-7 mr-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="relative text-sm font-medium transition-colors duration-200 select-none pb-0.5"
                    style={{ color: isActive ? '#ffffff' : 'rgba(255,255,255,0.5)' }}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-white"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Language switcher — desktop only */}
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>

              {/* Współpraca button — desktop only */}
              <button
                onClick={scrollToBottom}
                className="hidden md:block px-5 py-2 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  background: 'rgba(24,24,32,1)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.5)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(42,42,55,1)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(24,24,32,1)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.22)';
                }}
              >
                Współpraca
              </button>

              {/* Hamburger — mobile only */}
              <button
                className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded-xl transition-colors duration-200"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="block w-[18px] h-[2px] bg-white rounded-full"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.18 }}
                  className="block w-[18px] h-[2px] bg-white rounded-full"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="block w-[18px] h-[2px] bg-white rounded-full"
                />
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: 'easeInOut' }}
                className="overflow-hidden md:hidden"
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(10,10,14,0.98)',
                  borderRadius: '0 0 16px 16px',
                }}
              >
                <div className="px-5 py-4 flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        onClick={() => scrollToSection(link.id)}
                        className="w-full text-left px-4 py-4 rounded-xl text-base font-semibold transition-all duration-200 cursor-pointer"
                        style={{
                          color: isActive ? '#ffffff' : 'rgba(255,255,255,0.55)',
                          background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                          WebkitTapHighlightColor: 'transparent',
                          touchAction: 'manipulation',
                        }}
                      >
                        {link.label}
                      </button>
                    );
                  })}

                  <div className="mt-2 pt-3 border-t flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <LanguageSwitcher />
                    <button
                      onClick={scrollToBottom}
                      className="px-5 py-2 rounded-full text-sm font-bold text-white transition-all duration-200 active:scale-95"
                      style={{
                        background: 'rgba(24,24,32,1)',
                        border: '1px solid rgba(255,255,255,0.22)',
                        boxShadow: '0 2px 12px rgba(0,0,0,0.5)',
                        WebkitTapHighlightColor: 'transparent',
                        touchAction: 'manipulation',
                      }}
                    >
                      Współpraca
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </>
  );
}
