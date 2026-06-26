"use client";

import * as React from "react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SITE, PROJECT_TYPES } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Contact — request form + contact details.
 * The form is intentionally NOT a native <form> submit: a plain button with
 * an onClick handler validates and "sends" the request (wire to an API/email
 * service later). Left: the form. Right: details, hours, and a map placeholder.
 */

type Fields = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
};

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  message: "",
};

export function Contact() {
  const [values, setValues] = React.useState<Fields>(EMPTY);
  const [errors, setErrors] = React.useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = React.useState(false);

  const update =
    (key: keyof Fields) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    };

  const validate = (): boolean => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.phone.trim()) next.phone = "Please enter a phone number.";
    if (!values.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!values.projectType) next.projectType = "Please choose a project type.";
    if (!values.message.trim()) next.message = "Please add a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSend = () => {
    if (!validate()) return;
    // TODO: send `values` to an API route / email service.
    // eslint-disable-next-line no-console
    console.log("Contact request:", values);
    setSent(true);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setSent(false);
  };

  return (
    <Section tone="surface" spacing="lg" id="contact">
      <div className="max-w-prose">
        <p className="eyebrow mb-4">Get in Touch</p>
        <h2 className="text-h2 font-semibold text-primary">
          Tell us about your project.
        </h2>
        <p className="prose-measure mt-5">
          Share a few details and we&rsquo;ll get back to you the same day with
          next steps and a free quote.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-5 lg:gap-16">
        {/* Form */}
        <div className="lg:col-span-3">
          {sent ? (
            <div className="flex h-full min-h-[24rem] flex-col items-start justify-center rounded-xl border border-neutral-200 bg-background p-10 animate-fade-up">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-surface">
                <CheckIcon />
              </span>
              <h3 className="mt-6 font-serif text-h4 font-semibold text-primary">
                Request sent — thank you.
              </h3>
              <p className="mt-3 max-w-md font-sans text-body leading-relaxed text-neutral-600">
                We&rsquo;ve received your details and will be in touch shortly.
                For anything urgent, call or WhatsApp us directly.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 font-sans text-body font-medium text-accent underline-offset-4 transition-colors hover:underline"
              >
                Send another request
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="name" error={errors.name}>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={update("name")}
                  placeholder="Your full name"
                  className={inputCls(!!errors.name)}
                />
              </Field>

              <Field label="Phone" htmlFor="phone" error={errors.phone}>
                <input
                  id="phone"
                  type="tel"
                  value={values.phone}
                  onChange={update("phone")}
                  placeholder="+20 1xx xxx xxxx"
                  className={inputCls(!!errors.phone)}
                />
              </Field>

              <Field label="Email" htmlFor="email" error={errors.email} className="sm:col-span-2">
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  className={inputCls(!!errors.email)}
                />
              </Field>

              <Field
                label="Project Type"
                htmlFor="projectType"
                error={errors.projectType}
                className="sm:col-span-2"
              >
                <div className="relative">
                  <select
                    id="projectType"
                    value={values.projectType}
                    onChange={update("projectType")}
                    className={cn(
                      inputCls(!!errors.projectType),
                      "appearance-none pr-11",
                      !values.projectType && "text-neutral-400"
                    )}
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t} className="text-primary">
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                </div>
              </Field>

              <Field label="Message" htmlFor="message" error={errors.message} className="sm:col-span-2">
                <textarea
                  id="message"
                  rows={5}
                  value={values.message}
                  onChange={update("message")}
                  placeholder="Tell us about your space, scope, and timeline…"
                  className={cn(inputCls(!!errors.message), "resize-y")}
                />
              </Field>

              <div className="sm:col-span-2">
                <Button type="button" onClick={handleSend} size="lg" className="w-full sm:w-auto">
                  Send Request
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Details */}
        <aside className="lg:col-span-2">
          <div className="flex flex-col gap-8">
            <ul className="flex flex-col gap-5">
              <DetailRow icon={<PhoneIcon />} label="Phone">
                <a href={`tel:${SITE.phoneE164}`} className="detail-link">
                  {SITE.phoneDisplay}
                </a>
              </DetailRow>
              <DetailRow icon={<MailIcon />} label="Email">
                <a href={`mailto:${SITE.email}`} className="detail-link">
                  {SITE.email}
                </a>
              </DetailRow>
              <DetailRow icon={<PinIcon />} label="Studio">
                <span className="text-neutral-700">{SITE.address}</span>
              </DetailRow>
            </ul>

            {/* Hours */}
            <div className="rounded-xl border border-neutral-200 bg-background p-6">
              <h3 className="font-sans text-small font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Working Hours
              </h3>
              <dl className="mt-4 flex flex-col gap-2">
                {SITE.hours.map((h) => (
                  <div key={h.days} className="flex items-center justify-between gap-4">
                    <dt className="font-sans text-body text-neutral-700">{h.days}</dt>
                    <dd className="font-sans text-body font-medium text-primary">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map placeholder */}
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[3/2] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200"
              aria-label="Open studio location in Google Maps"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary-100 via-neutral-200 to-neutral-300" />
              <div className="absolute inset-0 opacity-[0.08] [background-image:repeating-linear-gradient(0deg,theme(colors.primary.900)_0,theme(colors.primary.900)_1px,transparent_1px,transparent_28px),repeating-linear-gradient(90deg,theme(colors.primary.900)_0,theme(colors.primary.900)_1px,transparent_1px,transparent_28px)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-surface shadow-lifted transition-transform duration-300 group-hover:-translate-y-1">
                  <PinIcon />
                </span>
                <span className="rounded-md bg-surface/85 px-3 py-1 font-sans text-small font-medium backdrop-blur-sm">
                  View on Google Maps
                </span>
              </div>
            </a>
          </div>
        </aside>
      </div>
    </Section>
  );
}

/* ---- Local helpers --------------------------------------------------- */

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-md border bg-surface px-4 py-3 font-sans text-body text-primary",
    "placeholder:text-neutral-400 outline-none transition-colors",
    "focus:ring-2 focus:ring-accent/30",
    hasError
      ? "border-red-400 focus:border-red-500"
      : "border-neutral-300 focus:border-accent"
  );
}

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block font-sans text-small font-medium text-primary">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 font-sans text-small text-red-600">{error}</p>}
    </div>
  );
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-50 text-accent">
        {icon}
      </span>
      <span className="flex flex-col">
        <span className="font-sans text-small uppercase tracking-[0.12em] text-neutral-500">
          {label}
        </span>
        <span className="mt-0.5 font-sans text-body">{children}</span>
      </span>
    </li>
  );
}

/* ---- Icons ----------------------------------------------------------- */

function Svg(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

const PhoneIcon = () => (
  <Svg>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.6a16 16 0 0 0 6 6l1.1-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
  </Svg>
);
const MailIcon = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
);
const PinIcon = () => (
  <Svg>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Svg>
);
const ChevronDown = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="m6 9 6 6 6-6" />
  </Svg>
);
const CheckIcon = () => (
  <Svg width="26" height="26">
    <path d="m5 13 4 4L19 7" />
  </Svg>
);
