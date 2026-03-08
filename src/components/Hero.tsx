'use client';

import { useEffect, useState } from 'react';
import { portfolio } from '../../portfolio.config';

// ── Download icon ──────────────────────────────────────────────────────
const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 1 0-1.09-1.03l-2.955 3.129V2.75Z" />
    <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
  </svg>
);

// ── Resume download button — auto-detects whether the PDF exists ───────
function DownloadResumeButton({ path }: { path: string }) {
  // null = still checking, true = file found, false = not yet uploaded
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(path, { method: 'HEAD' })
      .then((res) => setAvailable(res.ok))
      .catch(() => setAvailable(false));
  }, [path]);

  // File confirmed present — render a real download link
  if (available === true) {
    return (
      <a
        href={path}
        download
        className="btn-ghost text-base px-8 py-4 inline-flex items-center gap-2"
      >
        <DownloadIcon />
        Download Resume
      </a>
    );
  }

  // Not yet uploaded (or still checking) — show disabled button with tooltip
  return (
    <div className="relative group">
      <button
        disabled
        aria-describedby="resume-tooltip"
        className="btn-ghost text-base px-8 py-4 inline-flex items-center gap-2 opacity-60 cursor-default select-none"
      >
        <DownloadIcon />
        Download Resume
      </button>
      {/* Tooltip */}
      <div
        id="resume-tooltip"
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5
                   px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap
                   bg-zinc-800 dark:bg-zinc-700 text-zinc-100
                   opacity-0 translate-y-1
                   group-hover:opacity-100 group-hover:translate-y-0
                   transition-all duration-200"
      >
        Coming Soon
        {/* Tooltip arrow */}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-zinc-800 dark:border-t-zinc-700" />
      </div>
    </div>
  );
}

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
  </svg>
);

type SocialLink = { href: string; Icon: () => JSX.Element; label: string; accent: string };

export function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);

  const { name, tagline, subtitle, heroStatus, social, email, resume } = portfolio;
  const firstName = name.split(' ')[0];

  // Only render social icons for non-null URLs
  const socialLinks: SocialLink[] = [
    ...(social.github   ? [{ href: social.github,   Icon: GitHubIcon,   label: 'GitHub',   accent: 'hover:text-zinc-900 dark:hover:text-white' }]   : []),
    ...(social.linkedin ? [{ href: social.linkedin, Icon: LinkedInIcon, label: 'LinkedIn', accent: 'hover:text-indigo-600 dark:hover:text-indigo-400' }] : []),
    { href: `mailto:${email}`, Icon: EmailIcon, label: 'Email', accent: 'hover:text-indigo-600 dark:hover:text-indigo-400' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"
      aria-label="Introduction"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.18) 0%, transparent 60%),
            linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      />

      {/* Floating orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-indigo-500/8 dark:bg-indigo-500/10 blur-3xl animate-[float_8s_ease-in-out_infinite]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-purple-500/8 dark:bg-purple-500/10 blur-3xl animate-[float_10s_ease-in-out_2s_infinite]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* Status badge — hidden if heroStatus is null */}
        {heroStatus && (
          <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-sm font-medium transition-all duration-700 delay-[100ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            {heroStatus}
          </div>
        )}

        {/* Name */}
        <h1 className={`text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 transition-all duration-700 delay-[200ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-zinc-900 dark:text-white">Hi, I&apos;m </span>
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {firstName}
          </span>
          <span className="text-zinc-900 dark:text-white">.</span>
        </h1>

        {/* Short tagline — bold, accented */}
        <p className={`text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400 tracking-wide mb-5 transition-all duration-700 delay-[300ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {tagline}
        </p>

        {/* Subtitle — descriptive paragraph */}
        <p className={`text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-12 transition-all duration-700 delay-[400ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {subtitle}
        </p>

        {/* CTA buttons */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-[550ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <a href="#accomplishments" className="btn-primary text-base px-8 py-4">
            See My Work
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
            </svg>
          </a>
          {resume && <DownloadResumeButton path={resume} />}
          <a href="#contact" className="btn-ghost text-base px-8 py-4">
            Get In Touch
          </a>
        </div>

        {/* Social links — only rendered for non-null entries */}
        {socialLinks.length > 0 && (
          <div className={`flex items-center justify-center gap-4 mt-12 transition-all duration-700 delay-[700ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {socialLinks.map((link, i) => (
              <span key={link.label} className="flex items-center gap-4">
                {i > 0 && <span className="w-px h-4 bg-zinc-300 dark:bg-zinc-700" />}
                <a
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  aria-label={link.label}
                  className={`text-zinc-500 dark:text-zinc-500 transition-colors ${link.accent}`}
                >
                  <link.Icon />
                </a>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-600 text-xs tracking-widest uppercase transition-all duration-700 delay-[800ms] ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <span>Scroll</span>
        <span className="animate-bounce">↓</span>
      </div>
    </section>
  );
}
