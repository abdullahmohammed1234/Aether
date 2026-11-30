import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { PORTFOLIO_ASSETS, PROFILE, type PortfolioRoute } from '../../../data/portfolioData';
import { AVAILABILITY_CONFIG } from '../../../data/editorialMeta';
import { AvailabilityBadge } from '../../AvailabilityBadge';

interface ContactPageProps {
  onNavigate: (route: PortfolioRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftLaunched, setDraftLaunched] = useState(false);

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`;
    const bodyLines = [
      `Name: ${senderName.trim()}`,
      `Reply Email: ${senderEmail.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
    setDraftLaunched(true);
  };

  return (
    <div className="relative min-h-[78vh] overflow-hidden bg-[#080A0F] text-[#F0F2F5]">
      <div className="pointer-events-none absolute inset-0">
        <picture className="block h-full w-full">
          <source
            srcSet={PORTFOLIO_ASSETS.closingHorizon.replace(/\.jpg$/i, '.webp')}
            type="image/webp"
          />
          <img
            src={PORTFOLIO_ASSETS.closingHorizon}
            alt=""
            aria-hidden="true"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-28"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,10,15,0.94) 0%, rgba(8,10,15,0.78) 55%, rgba(8,10,15,0.98) 100%)',
          }}
        />
      </div>

      <section className="relative mx-auto max-w-[1380px] px-5 pt-12 pb-20 sm:px-6 md:pt-16 md:pb-24 lg:px-12">
        <p className="font-jetbrains text-xs text-[#75D8E9]">Direct Contact · {PROFILE.name}</p>

        <div className="mt-6 grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column — Verified Contact Channels */}
          <div className="lg:col-span-7">
            <h1 className="font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] [text-wrap:balance] sm:text-6xl lg:text-8xl">
              LET&rsquo;S BUILD{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">something real.</span>
            </h1>

            <AvailabilityBadge variant="banner" className="mt-6 max-w-xl" />

            <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#B7C0D0]">
              {AVAILABILITY_CONFIG.summary}
            </p>

            <div className="mt-10 space-y-4 border-t border-[#1B2230] pt-7">
              {/* Direct Email */}
              <div className="flex flex-wrap items-center justify-between gap-4 border border-[#1B2230] bg-[#0C1018]/92 px-5 py-4">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 text-[#648BFF]" />
                  <div>
                    <p className="font-jetbrains text-[11px] text-[#B7C0D0]/70">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 block font-jetbrains text-sm text-[#F0F2F5] hover:text-[#75D8E9]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="inline-flex items-center gap-2 bg-[#F0F2F5] px-4 py-2 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9] whitespace-nowrap"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedField === 'email' ? 'Copied' : 'Copy Email'}
                </button>
              </div>

              {/* Direct Phone & Location */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 border border-[#1B2230] bg-[#0C1018]/90 px-5 py-4">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-[#75D8E9]" />
                    <div>
                      <p className="font-jetbrains text-[11px] text-[#B7C0D0]/70">Phone</p>
                      <a
                        href="tel:+17786971018"
                        className="mt-1 block font-jetbrains text-sm text-[#F0F2F5] hover:text-[#75D8E9]"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="border border-[#1B2230] bg-[#11151D] p-2 text-[#B7C0D0] transition-colors hover:border-[#75D8E9] hover:text-[#F0F2F5]"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-[#75D8E9]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 border border-[#1B2230] bg-[#0C1018]/90 px-5 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9575E8]" />
                  <div>
                    <p className="font-jetbrains text-[11px] text-[#B7C0D0]/70">Location</p>
                    <p className="mt-1 text-sm text-[#F0F2F5]">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              {/* Useful Portfolio Links */}
              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/resume')}
                  className="flex items-center justify-between border border-[#1B2230] bg-[#0C1018]/80 px-5 py-4 text-left text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#648BFF]" />
                    Resume Center (General Web &amp; Co-op PDF)
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#648BFF]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/worlds')}
                  className="flex items-center justify-between border border-[#1B2230] bg-[#0C1018]/80 px-5 py-4 text-left text-xs text-[#B7C0D0] transition-colors hover:border-[#75D8E9] hover:text-[#F0F2F5]"
                >
                  <span>Inspect Engineering Worlds</span>
                  <ArrowUpRight className="h-4 w-4 text-[#75D8E9]" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column — Functional Email Composer */}
          <div className="border border-[#1B2230] bg-[#0C1018]/94 p-6 sm:p-8 lg:col-span-5">
            <p className="font-jetbrains text-xs text-[#648BFF]">Compose Direct Email</p>
            <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">
              Draft your message below to open a pre-addressed email to {PROFILE.email} in your
              mail application.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block text-xs text-[#B7C0D0]">
                Name
                <input
                  required
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full border border-[#1B2230] bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F0F2F5] placeholder:text-[#B7C0D0]/40"
                />
              </label>

              <label className="block text-xs text-[#B7C0D0]">
                Email
                <input
                  required
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@organization.com"
                  className="mt-1.5 w-full border border-[#1B2230] bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F0F2F5] placeholder:text-[#B7C0D0]/40"
                />
              </label>

              <label className="block text-xs text-[#B7C0D0]">
                Subject
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Co-op opportunity, project collaboration, or inquiry"
                  className="mt-1.5 w-full border border-[#1B2230] bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F0F2F5] placeholder:text-[#B7C0D0]/40"
                />
              </label>

              <label className="block text-xs text-[#B7C0D0]">
                Message
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the opportunity, team, or project..."
                  className="mt-1.5 w-full border border-[#1B2230] bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F0F2F5] placeholder:text-[#B7C0D0]/40"
                />
              </label>

              <button
                type="submit"
                className="w-full bg-[#648BFF] py-3 text-xs font-semibold tracking-[0.06em] text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
              >
                Open Email Draft to Abdalla
              </button>

              {draftLaunched && (
                <p className="font-jetbrains text-[11px] leading-relaxed text-[#75D8E9]">
                  Email draft prepared for {PROFILE.email}. If your mail client did not open
                  automatically, copy the address on the left.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
