import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowUpRight, Check, Copy, Send} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.contact-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }, sectionRef);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);

    // Open user's mail client pre-filled as a reliable static-site handoff
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply Email: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative px-5 py-20 sm:px-8 lg:px-12 lg:py-28 lg:pb-32"
    >
      <div className="mx-auto max-w-[1260px]">
        <div className="contact-reveal mb-14">
          <p className="font-mono-tabular text-xs tracking-[0.14em] text-neutral-500">
            04 · Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-5xl text-balance">
            Let&apos;s build something deliberate.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-white/[0.09] pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Channels */}
          <div className="contact-reveal flex flex-col justify-between space-y-10 lg:col-span-5">
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
              Open to full-stack engineering roles, applied AI product collaborations, and
              technical consulting. Reach out directly via email or send a brief below.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-mono-tabular text-[11px] tracking-[0.1em] text-neutral-500">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block font-mono-tabular text-sm text-neutral-100 transition-colors hover:text-[#ef4444]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 border border-white/[0.12] px-3 py-2 font-mono-tabular text-[11px] text-neutral-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#ef4444]" strokeWidth={1.75} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {PROFILE.socials
                .filter((s) => s.label !== 'Email')
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between py-4 transition-colors hover:bg-white/[0.02]"
                  >
                    <div>
                      <p className="font-mono-tabular text-[11px] tracking-[0.1em] text-neutral-500">
                        {social.label}
                      </p>
                      <p className="mt-1 font-mono-tabular text-sm text-neutral-200 transition-colors group-hover:text-white">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-neutral-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ef4444]"
                      strokeWidth={1.6}
                    />
                  </a>
                ))}
            </div>
          </div>

          {/* Right: Editorial Inquiry Form */}
          <div className="contact-reveal lg:col-span-7">
            {submitted ? (
              <div className="border border-white/[0.14] bg-white/[0.02] p-8">
                <p className="font-mono-tabular text-xs tracking-[0.12em] text-[#ef4444]">
                  Draft Ready
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-white">
                  Email client opened for {name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  Your message has been prepared for{' '}
                  <span className="font-mono-tabular text-neutral-200">{PROFILE.email}</span>. If
                  your email client did not launch automatically, copy the address on the left to
                  send directly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 border border-white/[0.18] px-5 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 border border-white/[0.1] bg-white/[0.015] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tabular text-[11px] tracking-[0.1em] text-neutral-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2.5 w-full border border-white/[0.12] bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#dc2626] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tabular text-[11px] tracking-[0.1em] text-neutral-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-2.5 w-full border border-white/[0.12] bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#dc2626] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tabular text-[11px] tracking-[0.1em] text-neutral-400"
                  >
                    Project or Role Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context, timeline, or engineering problem..."
                    className="mt-2.5 w-full resize-none border border-white/[0.12] bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#dc2626] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#f87171]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono-tabular text-[11px] text-neutral-500">
                    Direct mailto handoff · No third-party tracking
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 border border-white/20 bg-white/[0.05] px-6 py-3 text-xs font-medium tracking-[0.06em] text-white whitespace-nowrap transition-all duration-200 hover:border-[#dc2626] hover:bg-[#b91c1c]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
