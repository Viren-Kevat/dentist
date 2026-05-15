"use client";

import { useState, type FormEvent } from "react";
import {
  AccentPanel,
  ButtonAnchor,
  Card,
  Container,
  Divider,
  DottedBackground,
  Eyebrow,
  Heading,
  Hr,
  Lead,
  Section,
  Stack,
} from "@/components/ds";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  HeartIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  ShieldIcon,
} from "@/components/icons";

/* ------------------------------------------------------------------ */
/*  Practice constants                                                */
/* ------------------------------------------------------------------ */

const PHONE = "215-632-8380";
const PHONE_DISPLAY = "215·632·8380";
const EMAIL = "kumardentalpa@gmail.com";

/* ------------------------------------------------------------------ */
/*  Form field configuration                                          */
/* ------------------------------------------------------------------ */

const SERVICE_OPTIONS = [
  "General checkup & cleaning",
  "Cosmetic dentistry",
  "Dental implants",
  "Root canal therapy",
  "Crowns & bridges",
  "Dentures",
  "Teeth whitening",
  "Orthodontics / Invisalign",
  "Periodontics / Gum treatment",
  "Oral surgery",
  "CEREC same-day crown",
  "Pediatric dentistry",
  "Emergency dental care",
  "Other",
];

const TIME_PREFERENCES = [
  "Early morning (8:00a - 10:00a)",
  "Late morning (10:00a - 12:00p)",
  "Afternoon (1:00p - 3:00p)",
  "Late afternoon (3:00p - 5:00p)",
  "Evening (5:00p - 7:00p)",
  "No preference",
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function AppointmentRequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    preferredDay: "",
    preferredTime: "",
    isNewPatient: "",
    insurance: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    // In production, wire this to an API endpoint or email service
  }

  return (
    <main className="flex-1">
      {/* ─────────────────  HERO  ───────────────── */}
      <Section padding="hero" tone="paper">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Stack gap="lg">
                <Eyebrow tone="accent">Appointment request</Eyebrow>
                <Heading level="h1">
                  Schedule your
                  <br />
                  visit today.
                </Heading>
                <Divider variant="accent" />
                <Lead>
                  Fill out the form below and our friendly staff will get in
                  touch with you as soon as possible to confirm your
                  appointment.
                </Lead>
              </Stack>
            </div>

            <aside className="lg:col-span-5 lg:self-center">
              <div className="space-y-px">
                <Card tone="ink" padding="default">
                  <Eyebrow tone="ink">Prefer to call?</Eyebrow>
                  <a
                    href={`tel:${PHONE}`}
                    className="mt-5 flex items-center gap-3 text-white/90 hover:text-accent"
                  >
                    <PhoneIcon size={20} />
                    <span className="font-serif text-xl tracking-[-0.01em]">
                      {PHONE_DISPLAY}
                    </span>
                  </a>
                  <p className="mt-4 text-[13.5px] leading-[1.7] text-night-text">
                    Speak with our team directly to find a time that works for
                    you.
                  </p>
                </Card>
                <Card tone="surface" padding="default">
                  <Eyebrow>Office hours</Eyebrow>
                  <dl className="mt-4 space-y-3 text-[13.5px]">
                    <div className="flex items-baseline justify-between">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">
                        Monday
                      </dt>
                      <dd className="font-medium tabular-nums text-ink">
                        By Appointment
                      </dd>
                    </div>
                    <Hr />
                    <div className="flex items-baseline justify-between">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">
                        Tue & Thu
                      </dt>
                      <dd className="font-medium tabular-nums text-ink">
                        8:00a &ndash; 1:00p · 2:00p &ndash; 7:00p
                      </dd>
                    </div>
                    <Hr />
                    <div className="flex items-baseline justify-between">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">
                        Friday
                      </dt>
                      <dd className="font-medium tabular-nums text-ink">
                        8:00a &ndash; 3:00p
                      </dd>
                    </div>
                    <Hr />
                    <div className="flex items-baseline justify-between">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">
                        Wed · Sat · Sun
                      </dt>
                      <dd className="font-medium text-soft">Closed</dd>
                    </div>
                  </dl>
                </Card>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* ─────────────────  FORM  ───────────────── */}
      <Section padding="tight" className="!pt-0">
        <Container>
          {submitted ? (
            /* ── Success state ── */
            <Card tone="surface" padding="loose" className="mx-auto max-w-3xl">
              <div className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center bg-accent">
                  <CheckIcon size={32} className="text-accent-fg" />
                </div>
                <Heading level="h2" className="mt-8">
                  Request received.
                </Heading>
                <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-[1.7] text-muted">
                  Thank you, {formData.firstName}! Our team will contact you
                  within one business day to confirm your appointment. If you
                  need immediate assistance, please call us.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <ButtonAnchor href={`tel:${PHONE}`} variant="primary">
                    <PhoneIcon size={14} />
                    Call {PHONE_DISPLAY}
                  </ButtonAnchor>
                  <ButtonAnchor
                    href="/"
                    variant="secondary"
                  >
                    Back to home
                  </ButtonAnchor>
                </div>
              </div>
            </Card>
          ) : (
            /* ── Form ── */
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-8">
                <form onSubmit={handleSubmit} id="appointment-form">
                  {/* Personal Information */}
                  <div>
                    <Eyebrow>Personal information</Eyebrow>
                    <div className="mt-6 grid gap-px bg-line sm:grid-cols-2">
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="firstName"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          First name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          className="mt-2 w-full bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30 placeholder:text-soft/50"
                          placeholder="Your first name"
                        />
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="lastName"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Last name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          className="mt-2 w-full bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30 placeholder:text-soft/50"
                          placeholder="Your last name"
                        />
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="email"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Email address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="mt-2 w-full bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30 placeholder:text-soft/50"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="phone"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Phone number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-2 w-full bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30 placeholder:text-soft/50"
                          placeholder="(215) 000-0000"
                        />
                      </div>
                    </div>
                  </div>

                  <Hr className="my-10" />

                  {/* Appointment Details */}
                  <div>
                    <Eyebrow>Appointment details</Eyebrow>
                    <div className="mt-6 grid gap-px bg-line sm:grid-cols-2">
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="service"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Service needed *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="mt-2 w-full appearance-none bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30"
                        >
                          <option value="">Select a service</option>
                          {SERVICE_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="isNewPatient"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Patient status *
                        </label>
                        <select
                          id="isNewPatient"
                          name="isNewPatient"
                          required
                          value={formData.isNewPatient}
                          onChange={handleChange}
                          className="mt-2 w-full appearance-none bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30"
                        >
                          <option value="">Are you a new patient?</option>
                          <option value="new">New patient</option>
                          <option value="returning">Returning patient</option>
                        </select>
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="preferredDay"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Preferred day
                        </label>
                        <select
                          id="preferredDay"
                          name="preferredDay"
                          value={formData.preferredDay}
                          onChange={handleChange}
                          className="mt-2 w-full appearance-none bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30"
                        >
                          <option value="">Select a day</option>
                          <option value="monday">Monday</option>
                          <option value="tuesday">Tuesday</option>
                          <option value="thursday">Thursday</option>
                          <option value="friday">Friday</option>
                          <option value="flexible">I&apos;m flexible</option>
                        </select>
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="preferredTime"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Preferred time
                        </label>
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          className="mt-2 w-full appearance-none bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30"
                        >
                          <option value="">Select a time</option>
                          {TIME_PREFERENCES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <Hr className="my-10" />

                  {/* Insurance & Additional */}
                  <div>
                    <Eyebrow>Additional information</Eyebrow>
                    <div className="mt-6 space-y-px">
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="insurance"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Insurance provider
                        </label>
                        <input
                          type="text"
                          id="insurance"
                          name="insurance"
                          value={formData.insurance}
                          onChange={handleChange}
                          className="mt-2 w-full bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30 placeholder:text-soft/50"
                          placeholder="e.g. Delta Dental, Aetna, LEHB Dental Plan"
                        />
                      </div>
                      <div className="bg-bg p-1">
                        <label
                          htmlFor="message"
                          className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-soft"
                        >
                          Message or special requests
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          className="mt-2 w-full resize-none bg-surface px-4 py-4 text-[15px] text-ink outline-none transition-colors focus:bg-brand-soft/30 placeholder:text-soft/50"
                          placeholder="Tell us about any specific concerns, questions, or accommodations you may need..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="mt-10 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-fg px-8 py-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-contrast transition-all duration-200 hover:bg-accent-field hover:text-accent-fg"
                    >
                      Submit request
                      <ArrowRightIcon size={14} />
                    </button>
                    <span className="text-[13px] text-soft">
                      We&apos;ll confirm within 1 business day.
                    </span>
                  </div>
                </form>
              </div>

              {/* ── Sidebar ── */}
              <aside className="lg:col-span-4">
                <div className="space-y-px">
                  <Card tone="accent" padding="default">
                    <Eyebrow>What to expect</Eyebrow>
                    <ul className="mt-5 space-y-5">
                      {[
                        {
                          Icon: CheckIcon,
                          text: "Submit your request through the form",
                        },
                        {
                          Icon: PhoneIcon,
                          text: "Our team calls to confirm date & time",
                        },
                        {
                          Icon: ClockIcon,
                          text: "Arrive 15 minutes early for paperwork",
                        },
                        {
                          Icon: HeartIcon,
                          text: "Enjoy calm, comfortable dental care",
                        },
                      ].map((item) => (
                        <li
                          key={item.text}
                          className="flex items-start gap-3 text-[14px] leading-[1.55]"
                        >
                          <item.Icon
                            size={16}
                            className="mt-0.5 shrink-0"
                          />
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card tone="ink" padding="default">
                    <Eyebrow tone="ink">Insurance</Eyebrow>
                    <p className="mt-4 text-[14.5px] leading-[1.7] text-night-text">
                      We accept LEHB dental plan and most PPO dental insurance
                      plans. Call for details about your specific coverage.
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <ShieldIcon size={18} className="text-accent" />
                      <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">
                        Most PPOs accepted
                      </span>
                    </div>
                  </Card>

                  <Card tone="surface" padding="default">
                    <Eyebrow>Location</Eyebrow>
                    <div className="mt-4 flex items-start gap-3">
                      <PinIcon
                        size={18}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <div className="text-[14px] leading-[1.65] text-ink">
                        <div className="font-semibold">Kumar Dental PA</div>
                        <div className="mt-1 text-muted">
                          10431 Academy Road, Suite K
                          <br />
                          Philadelphia, PA 19114
                        </div>
                      </div>
                    </div>
                    <a
                      className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-fg hover:text-accent"
                      href="https://maps.google.com/?daddr=10431+Academy+Road,Suite+K,Philadelphia,PA+19114"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <PinIcon size={14} /> Map & directions
                    </a>
                  </Card>
                </div>
              </aside>
            </div>
          )}
        </Container>
      </Section>

      {/* ─────────────────  CONTACT BLOCK (DARK)  ───────────────── */}
      <Section tone="ink" className="relative overflow-hidden">
        <DottedBackground />
        <Container>
          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 lg:self-center">
              <Stack gap="md">
                <Eyebrow tone="ink">Need immediate help?</Eyebrow>
                <Heading level="h2" className="!text-white">
                  Call us directly.
                </Heading>
                <Divider variant="hair-invert" />
                <Lead tone="invert">
                  For emergency dental care or urgent questions, please call the
                  office. We accommodate emergency appointments whenever
                  possible.
                </Lead>
              </Stack>
            </div>
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-px bg-white/10">
                <Card tone="ink" padding="default">
                  <Eyebrow tone="ink">Call</Eyebrow>
                  <a
                    href={`tel:${PHONE}`}
                    className="mt-4 flex items-center gap-3 text-white/90 hover:text-accent"
                  >
                    <PhoneIcon size={20} />
                    <span className="font-serif text-xl tracking-[-0.01em]">
                      {PHONE_DISPLAY}
                    </span>
                  </a>
                </Card>
                <Card tone="ink" padding="default">
                  <Eyebrow tone="ink">Email</Eyebrow>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="mt-4 flex items-center gap-3 text-[14px] text-white/85 hover:text-accent"
                  >
                    <MailIcon size={18} />
                    <span className="break-all">{EMAIL}</span>
                  </a>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ─────────────────  FINAL CTA  ───────────────── */}
      <Section padding="tight">
        <Container>
          <AccentPanel>
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Eyebrow>New patients welcome</Eyebrow>
                <Heading level="h2" className="mt-5">
                  Your comfort is our priority.
                </Heading>
                <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7]">
                  Dr. Kumar and the team are dedicated to providing quality,
                  compassionate dental care for the whole family.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <ButtonAnchor href={`tel:${PHONE}`} variant="primary">
                  <PhoneIcon size={14} />
                  Call {PHONE_DISPLAY}
                </ButtonAnchor>
                <ButtonAnchor href={`mailto:${EMAIL}`} variant="inverse">
                  Email the office
                </ButtonAnchor>
              </div>
            </div>
          </AccentPanel>
        </Container>
      </Section>
    </main>
  );
}
