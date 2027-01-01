import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_PROFILE } from '../data/portfolio';
import { resolveActiveSection } from '../utils/portfolio';
import { downloadCvFile } from '../utils/downloadCv';
import { BrandMark } from './BrandMark';

const EASE = [0.16, 1, 0.3, 1] as const;

interface NavbarProps {
  ready?: boolean;
}

export function Navbar({ ready = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets: { id: string; top: number }[] = [];
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          offsets.push({ id: link.id, top: el.offsetTop });
        }
      }

      if (window.scrollY < 260) {
        setActiveId('');
        return;
      }

      setActiveId(resolveActiveSection(offsets, window.scrollY, 220));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F8F6EF]/95 backdrop-blur-md border-b border-[#214D37]/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Custom Ethiopian-minimalist BrandMark */}
        <BrandMark ready={ready} />

        {/* Zone 2: Animated single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#656960]"
        >
          {NAV_LINKS.map((link, index) => {
            const isActive = activeId === link.id;
            return (
              <motion.a
                key={link.id}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: 0.42,
                  delay: 0.08 + index * 0.05,
                  ease: EASE,
                }}
                className={`group/nav relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#173727] ${
                  isActive ? 'text-[#173727]' : ''
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.28, ease: EASE }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B28A45]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#214D37]/50 transition-transform duration-200 ease-out group-hover/nav:scale-x-100"
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* Zone 3: Single subtle availability/contact action */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.45, delay: 0.34, ease: EASE }}
          className="hidden md:flex items-center shrink-0"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#F8F6EF] bg-[#214D37] rounded-full hover:bg-[#173727] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Open to work</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#173727] hover:bg-[#E6EBDD]/80 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Compact animated mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="md:hidden border-b border-[#214D37]/15 bg-[#F8F6EF]/98 backdrop-blur-md px-6 pt-3 pb-6"
          >
            <div className="flex flex-col divide-y divide-[#214D37]/10">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE }}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium text-[#173727] flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B28A45]" />
                </motion.a>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  void downloadCvFile(SITE_PROFILE.cvPath, SITE_PROFILE.cvDownloadName);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F8F6EF] bg-[#214D37] rounded-lg cursor-pointer"
              >
                Download CV
              </button>
              <p className="text-xs text-[#656960] text-center font-mono-tech">
                {SITE_PROFILE.availability} · {SITE_PROFILE.location}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
