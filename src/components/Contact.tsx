import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolio';
import { buildMailtoHref } from '../utils/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="rounded-3xl bg-[#173727] text-[#F8F6EF] p-8 sm:p-12 md:p-16 overflow-hidden relative">
          {/* Subtle geometric corner linework */}
          <svg
            viewBox="0 0 220 220"
            className="pointer-events-none absolute -right-10 -top-10 w-60 h-60 opacity-20"
            fill="none"
            aria-hidden="true"
          >
            <path d="M110 10 L210 110 L110 210 L10 110 Z" stroke="#B28A45" strokeWidth="1" />
            <path d="M110 40 L180 110 L110 180 L40 110 Z" stroke="#E6EBDD" strokeWidth="0.8" />
            <path d="M110 70 L150 110 L110 150 L70 110 Z" stroke="#B28A45" strokeWidth="0.8" />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="relative z-10 max-w-2xl"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs tracking-[0.09em] text-[#E6EBDD]/80">
              <span>06. Let&apos;s Connect</span>
              <span aria-hidden="true" className="text-[#D7BA7A]">·</span>
              <span className="font-ethiopic text-sm tracking-normal text-[#D7BA7A]">
                {SITE_PROFILE.contactAmharic}
              </span>
            </div>

            <h2 className="mt-5 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8F6EF] text-balance">
              {SITE_PROFILE.contactHeading}
            </h2>

            <p className="mt-5 text-base md:text-[17px] leading-[1.7] text-[#E6EBDD]/82 max-w-xl">
              {SITE_PROFILE.contactCopy}
            </p>

            {/* Primary email actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={buildMailtoHref(SITE_PROFILE.email, 'Hello Natnael — Project Inquiry')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#173727] bg-[#F8F6EF] rounded-lg hover:bg-[#E6EBDD] transition-colors duration-200 whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Send an email</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F8F6EF] border border-[#E6EBDD]/28 rounded-lg hover:border-[#D7BA7A] hover:bg-[#214D37] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#D7BA7A]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="font-mono-tech text-xs sm:text-[13px]">
                      {SITE_PROFILE.email}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Social profiles & location */}
            <div className="mt-12 pt-8 border-t border-[#E6EBDD]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={SITE_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#E6EBDD] hover:text-[#D7BA7A] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={SITE_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#E6EBDD] hover:text-[#D7BA7A] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="inline-flex items-center gap-2 text-sm text-[#E6EBDD]/78">
                <MapPin className="w-4 h-4 text-[#D7BA7A]" />
                <span>{SITE_PROFILE.location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
