'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navigation() {
  const { t } = useLanguage();
  const [bgOpacity, setBgOpacity] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Smooth 0→1 over the first 200px of scroll
      setBgOpacity(Math.min(window.scrollY / 200, 1));
      const sections = ['home', 'portfolio', 'o-mnie', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const elTop = el.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY >= elTop - 250) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const start = window.scrollY;
    const targetTop = element.getBoundingClientRect().top + window.scrollY;
    const dist = targetTop - start;
    const dur = 1000;
    let startTime: number | null = null;
    const step = (now: number) => {
      if (!startTime) startTime = now;
      const p = Math.min((now - startTime) / dur, 1);
      const ease = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      window.scrollTo(0, start + dist * ease);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const scrollToBottom = () => {
    const start = window.scrollY;
    const target = document.body.scrollHeight - window.innerHeight;
    const dist = target - start;
    const dur = 1200;
    let startTime: number | null = null;
    const step = (now: number) => {
      if (!startTime) startTime = now;
      const p = Math.min((now - startTime) / dur, 1);
      const ease = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      window.scrollTo(0, start + dist * ease);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const navLinks = [
    { id: 'home', label: t('nav.start') },
    { id: 'portfolio', label: t('nav.portfolio') },
    { id: 'o-mnie', label: 'O mnie' },
  ];

  return (
    <div className="fixed w-full top-0 z-50 flex justify-center pt-3 px-4">
      <nav
        className="w-full max-w-5xl"
        style={{
          background: `rgba(14,14,18,${0.12 + bgOpacity * 0.80})`,
          backdropFilter: `blur(${6 + bgOpacity * 18}px) saturate(${120 + bgOpacity * 60}%)`,
          border: `1px solid rgba(255,255,255,${0.05 + bgOpacity * 0.06})`,
          borderRadius: '16px',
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

          {/* Nav links + right controls all on right */}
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
            <LanguageSwitcher />
            <button
              onClick={scrollToBottom}
              className="px-5 py-2 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95"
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
          </div>
        </div>
      </nav>
    </div>
  );
}
