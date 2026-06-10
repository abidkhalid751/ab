"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { contactFormServices, site, addressInline } from "@/lib/content";
import { FadeIn } from "@/components/motion";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          service: formData.get("service"),
          message: formData.get("message"),
        }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to send message.");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-5">
      <FadeIn className="lg:col-span-3">
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Send a Message</h2>
          <p className="mt-2 text-sm text-muted">
            Reach out for tailored digital solutions that drive results.
          </p>

          {submitted ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm"
            >
              Thank you! Your message has been sent to {site.email}. We&apos;ll get back to you shortly.
            </motion.p>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full rounded-xl border border-black/10 bg-black/5 px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {contactFormServices.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none rounded-xl border border-black/10 bg-black/5 px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                />
              </div>
              {error && (
                <p className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              )}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor="pointer"
                  className="btn-shine group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-secondary active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Sending..." : "Send"}
                  <Send size={16} />
                </button>
              </div>
            </div>
          )}
        </form>
      </FadeIn>

      <FadeIn delay={0.15} className="lg:col-span-2">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Get in Touch</h2>
          <ContactItem icon={Mail} label="Email" value={site.email} href={`mailto:${site.email}`} />
          <ContactItem icon={Phone} label="Mobile" value="Available on request" />
          <ContactItem icon={Clock} label="Availability" value={site.hours} />
          <ContactItem icon={MapPin} label="Address" value={addressInline} />
        </div>
      </FadeIn>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-black/10 bg-black/5 px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
      />
    </div>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="glass flex gap-4 rounded-2xl p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15">
        <Icon className="text-accent" size={18} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
        <p className="mt-1 text-sm font-medium">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block transition hover:opacity-80">
        {content}
      </a>
    );
  }
  return content;
}
