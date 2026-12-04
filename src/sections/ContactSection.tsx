import { useMemo, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND_CONTACT, type ServiceDefinition } from '../assets/services.js';
import { RevealSection } from '../components/RevealSection.js';
import type { PreparedEnquiryBrief } from '../types/enquiry.js';

interface ContactSectionProps {
  services: ServiceDefinition[];
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onResetServices: () => void;
}

export function ContactSection({
  services,
  selectedServiceIds,
  onToggleService,
  onResetServices,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedBrief, setPreparedBrief] = useState<PreparedEnquiryBrief | null>(null);
  const [copied, setCopied] = useState(false);

  const availableDeliverables = useMemo(() => {
    const active = new Set(selectedServiceIds);
    const seen = new Set<string>();
    const list: string[] = [];
    for (const service of services) {
      if (!active.has(service.id)) continue;
      for (const item of service.deliverables) {
        if (!seen.has(item)) {
          seen.add(item);
          list.push(item);
        }
      }
    }
    return list;
  }, [services, selectedServiceIds]);

  const toggleDeliverableChip = (label: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleToggleService = (serviceId: string) => {
    onToggleService(serviceId);
    setErrors((prev) => {
      if (!prev.selectedServices) return prev;
      const next = { ...prev };
      delete next.selectedServices;
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors: Record<string, string> = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedCompany = companyName.trim();
    const trimmedDescription = projectDescription.trim();
    const trimmedAdditional = additionalRequirements.trim();

    if (trimmedName.length < 2) {
      validationErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      validationErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      validationErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (selectedServiceIds.length === 0) {
      validationErrors.selectedServices = 'Please select at least one service.';
    }
    if (trimmedDescription.length < 10) {
      validationErrors.projectDescription =
        'Please share a short project description (at least 10 characters).';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const chosenServices = services.filter((s) => selectedServiceIds.includes(s.id));
    const chosenTitles = chosenServices.map((s) => s.title);
    const activeDeliverables = selectedDeliverables.filter((item) =>
      availableDeliverables.includes(item),
    );

    const combinedRequirements = [
      ...(activeDeliverables.length > 0
        ? [`Focus areas: ${activeDeliverables.join(', ')}`]
        : []),
      ...(trimmedAdditional ? [trimmedAdditional] : []),
    ].join(' | ');

    const lines = [
      'UN DIGITAL HUB — NEW PROJECT ENQUIRY',
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Phone: ${trimmedPhone}`,
      `Company: ${trimmedCompany || 'Not provided'}`,
      `Selected Services: ${chosenTitles.join(', ')}`,
      `Project Description: ${trimmedDescription}`,
      `Additional Requirements: ${combinedRequirements || 'None specified'}`,
    ];
    const summaryText = lines.join('\n');

    const whatsappUrl = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;
    const mailtoSubject = `New Project Enquiry — ${trimmedName}`;
    const mailtoUrl = `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
      mailtoSubject,
    )}&body=${encodeURIComponent(summaryText)}`;

    setPreparedBrief({
      preparedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      fullName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      companyName: trimmedCompany || null,
      selectedServiceTitles: chosenTitles,
      projectDescription: trimmedDescription,
      additionalRequirements: combinedRequirements || null,
      summaryText,
      whatsappUrl,
      mailtoUrl,
    });
  };

  const handleCopySummary = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setPreparedBrief(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompanyName('');
    setProjectDescription('');
    setAdditionalRequirements('');
    setSelectedDeliverables([]);
    setErrors({});
    setCopied(false);
    onResetServices();
  };

  return (
    <section
      id="contact"
      className="border-t border-lavender/15 bg-midnight py-20 text-ice sm:py-28"
      style={{
        backgroundImage:
          'radial-gradient(circle at 12% 20%, rgba(52,61,120,0.4) 0%, transparent 45%)',
      }}
    >
      <RevealSection className="mx-auto w-[min(1240px,calc(100%-2.5rem))]">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
              <span className="h-px w-9 bg-cyan/75" aria-hidden="true" />
              <span>Let&apos;s Get Started</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.6rem,4.8vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-ice">
              Tell us what
              <br />
              <em className="italic font-medium text-cyan">you have in mind.</em>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-lavender">
              Select one or multiple services and share your requirements. We review every
              enquiry personally to help define the right next steps.
            </p>

            <div className="mt-7 grid gap-3">
              <div className="rounded-r-xl border-l-2 border-cyan bg-deep-indigo px-4 py-3 text-xs font-bold uppercase tracking-[0.09em] text-ice">
                01 — Select one or multiple services
              </div>
              <div className="rounded-r-xl border-l-2 border-cyan bg-deep-indigo px-4 py-3 text-xs font-bold uppercase tracking-[0.09em] text-ice">
                02 — Describe your project &amp; goals
              </div>
              <div className="rounded-r-xl border-l-2 border-cyan bg-deep-indigo px-4 py-3 text-xs font-bold uppercase tracking-[0.09em] text-ice">
                03 — Review &amp; send your enquiry
              </div>
            </div>

            <div className="mt-8 grid gap-3.5">
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-electric-indigo bg-deep-indigo/75 px-4 py-3.5 text-sm font-semibold text-ice transition-all hover:translate-x-1 hover:border-cyan"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electric-indigo text-cyan">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <span>{BRAND_CONTACT.email}</span>
              </a>

              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-electric-indigo bg-deep-indigo/75 px-4 py-3.5 text-sm font-semibold text-ice transition-all hover:translate-x-1 hover:border-cyan"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electric-indigo text-cyan">
                  <MessageCircle size={16} aria-hidden="true" />
                </span>
                <span>{BRAND_CONTACT.whatsappDisplay} (WhatsApp)</span>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-electric-indigo bg-deep-indigo/75 px-4 py-3.5 text-sm font-semibold text-ice">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electric-indigo text-cyan">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <span>{BRAND_CONTACT.location}</span>
              </div>
            </div>
          </div>

          <div className="cyan-glow-card rounded-[28px] border border-electric-indigo bg-deep-indigo p-6 sm:p-10">
            {preparedBrief ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-cyan/35 bg-midnight p-7 text-ice sm:p-8"
              >
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan">
                  <span className="h-px w-8 bg-cyan/75" aria-hidden="true" />
                  <span>Enquiry Brief Ready · {preparedBrief.preparedAt}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-semibold text-cyan">
                  Send your enquiry directly.
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-lavender">
                  Your details have been validated and formatted below. Automated database
                  storage (Supabase PostgreSQL), Cloudflare Turnstile protection, and Resend
                  email delivery will be connected in Stage 2 — you can dispatch this brief
                  right now via WhatsApp or Email.
                </p>

                <div className="mt-5 grid gap-2 rounded-xl border border-electric-indigo bg-deep-indigo/80 p-4 text-sm">
                  <div>
                    <strong className="text-cyan">Name:</strong> {preparedBrief.fullName}
                  </div>
                  <div>
                    <strong className="text-cyan">Contact:</strong> {preparedBrief.email} ·{' '}
                    {preparedBrief.phone}
                  </div>
                  {preparedBrief.companyName && (
                    <div>
                      <strong className="text-cyan">Company:</strong>{' '}
                      {preparedBrief.companyName}
                    </div>
                  )}
                  <div>
                    <strong className="text-cyan">Selected Services:</strong>{' '}
                    {preparedBrief.selectedServiceTitles.join(', ')}
                  </div>
                  <div>
                    <strong className="text-cyan">Project Description:</strong>{' '}
                    {preparedBrief.projectDescription}
                  </div>
                  {preparedBrief.additionalRequirements && (
                    <div>
                      <strong className="text-cyan">Additional Requirements:</strong>{' '}
                      {preparedBrief.additionalRequirements}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={preparedBrief.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyan-btn-glow inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-bold text-midnight transition-colors hover:bg-ice"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={preparedBrief.mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-electric-indigo bg-deep-indigo px-5 py-3 text-sm font-bold text-ice transition-colors hover:border-cyan hover:text-cyan"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-electric-indigo bg-deep-indigo px-5 py-3 text-sm font-bold text-ice transition-colors hover:border-cyan hover:text-cyan"
                  >
                    <Copy size={15} aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy brief'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-lavender/25 px-5 py-3 text-sm font-semibold text-lavender transition-colors hover:text-ice"
                  >
                    <span>Edit or start new</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Step 01: Contact Details */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cyan text-xs font-extrabold text-midnight">
                      01
                    </span>
                    <h3 className="m-0 font-display text-2xl font-semibold text-ice">
                      Your details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-lavender">
                      <span>
                        Full name <span className="text-cyan">*</span>
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="rounded-xl border border-electric-indigo bg-midnight/85 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-ice placeholder:text-lavender/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                      />
                      {errors.fullName && (
                        <span className="text-xs font-semibold normal-case tracking-normal text-cyan">
                          {errors.fullName}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-lavender">
                      <span>
                        Email address <span className="text-cyan">*</span>
                      </span>
                      <input
                        type="email"
                        required
                        maxLength={200}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="rounded-xl border border-electric-indigo bg-midnight/85 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-ice placeholder:text-lavender/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                      />
                      {errors.email && (
                        <span className="text-xs font-semibold normal-case tracking-normal text-cyan">
                          {errors.email}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-lavender">
                      <span>
                        Phone number <span className="text-cyan">*</span>
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={30}
                        autoComplete="tel"
                        placeholder="+91 00000 00000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="rounded-xl border border-electric-indigo bg-midnight/85 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-ice placeholder:text-lavender/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                      />
                      {errors.phone && (
                        <span className="text-xs font-semibold normal-case tracking-normal text-cyan">
                          {errors.phone}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-lavender">
                      <span>Company name (optional)</span>
                      <input
                        type="text"
                        maxLength={140}
                        autoComplete="organization"
                        placeholder="Business or institution name"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="rounded-xl border border-electric-indigo bg-midnight/85 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-ice placeholder:text-lavender/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                      />
                    </label>
                  </div>
                </div>

                {/* Step 02: Multiple Service Selection */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cyan text-xs font-extrabold text-midnight">
                      02
                    </span>
                    <h3 className="m-0 font-display text-2xl font-semibold text-ice">
                      Select services <span className="text-cyan">*</span>
                    </h3>
                  </div>

                  <div
                    role="group"
                    aria-label="Multiple service selection"
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                  >
                    {services.map((service) => {
                      const isChecked = selectedServiceIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={isChecked}
                          onClick={() => handleToggleService(service.id)}
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-all ${
                            isChecked
                              ? 'border-cyan bg-electric-indigo text-ice shadow-[0_0_24px_rgba(85,230,208,0.12)]'
                              : 'border-electric-indigo bg-midnight/75 text-lavender hover:border-cyan/60 hover:text-ice'
                          }`}
                        >
                          <span>
                            {service.number} · {service.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              isChecked
                                ? 'border-cyan bg-cyan text-midnight'
                                : 'border-current'
                            }`}
                          >
                            {isChecked && <Check size={13} strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.selectedServices && (
                    <span className="mt-2 block text-xs font-semibold text-cyan">
                      {errors.selectedServices}
                    </span>
                  )}

                  {availableDeliverables.length > 0 && (
                    <div className="mt-4 rounded-xl border border-dashed border-electric-indigo bg-midnight/60 p-4">
                      <span className="mb-2.5 block text-[11px] font-bold uppercase tracking-[0.09em] text-cyan">
                        Optional: select specific focus areas
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {availableDeliverables.map((item) => {
                          const active = selectedDeliverables.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleDeliverableChip(item)}
                              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-cyan bg-cyan text-midnight'
                                  : 'border-electric-indigo bg-deep-indigo text-lavender hover:border-cyan/60 hover:text-ice'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Step 03: Project Description & Additional Requirements */}
                <div className="mb-7">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cyan text-xs font-extrabold text-midnight">
                      03
                    </span>
                    <h3 className="m-0 font-display text-2xl font-semibold text-ice">
                      Project details
                    </h3>
                  </div>

                  <div className="grid gap-4">
                    <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-lavender">
                      <span>
                        Project description <span className="text-cyan">*</span>
                      </span>
                      <textarea
                        rows={4}
                        required
                        maxLength={4000}
                        placeholder="Describe your project goals, target audience, features or reference ideas."
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        className="rounded-xl border border-electric-indigo bg-midnight/85 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-ice placeholder:text-lavender/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                      />
                      {errors.projectDescription && (
                        <span className="text-xs font-semibold normal-case tracking-normal text-cyan">
                          {errors.projectDescription}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-lavender">
                      <span>Additional requirements (optional)</span>
                      <textarea
                        rows={3}
                        maxLength={2000}
                        placeholder="Preferred timeline, existing website links, brand guidelines or special notes."
                        value={additionalRequirements}
                        onChange={(e) => setAdditionalRequirements(e.target.value)}
                        className="rounded-xl border border-electric-indigo bg-midnight/85 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-ice placeholder:text-lavender/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="cyan-btn-glow inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-cyan px-7 py-4 text-sm font-bold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-ice"
                >
                  <Send size={17} aria-hidden="true" />
                  <span>Submit enquiry</span>
                </button>

                <p className="mt-3.5 text-center text-xs text-lavender/80">
                  For service discovery and enquiries only — no online payments or automatic
                  messages are triggered without your review.
                </p>
              </form>
            )}
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
