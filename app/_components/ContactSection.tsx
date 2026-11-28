"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import {
  AlertCircle,
  CircleCheck,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { api } from "../../convex/_generated/api";
import SectionHeading from "./SectionHeading";

export default function ContactSection() {
  const send = useMutation(api.contact.send);
  const hero = useQuery(api.hero.get);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const email = hero?.email?.trim();
  const location = hero?.location?.trim();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await send({
        name: form.name,
        email: form.email,
        subject: form.subject || undefined,
        message: form.message,
      });
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-(--border) bg-(--bg-primary) py-20 sm:py-24"
    >
      <div className="site-container">
        <SectionHeading
          icon={MessageCircle}
          eyebrow="Get In Touch"
          title="Let's Connect"
          description="Have an OJT opportunity, web project in mind, or just want to collaborate?"
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="flex flex-col gap-3 lg:col-span-2">
            <article className="flex items-start gap-4 rounded-xl border border-(--border) bg-(--bg-card) p-5 transition hover:border-sky-500/40">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-(--button-accent-border) bg-(--button-accent-background) text-(--button-accent-text)">
                <Mail aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="mb-1 text-sm font-bold text-(--text-primary)">Direct Email</h3>
                {email ? (
                  <a
                    className="break-all text-sm text-(--button-accent-text) hover:underline"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                ) : (
                  <p className="text-sm text-(--text-secondary)">
                    Use the contact form to get in touch.
                  </p>
                )}
              </div>
            </article>

            <article className="flex items-start gap-4 rounded-xl border border-(--border) bg-(--bg-card) p-5 transition hover:border-sky-500/40">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-(--button-accent-border) bg-(--button-accent-background) text-(--button-accent-text)">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="mb-1 text-sm font-bold text-(--text-primary)">Availability</h3>
                <p className="text-sm leading-relaxed text-(--text-secondary)">
                  Open to OJT positions, internships, and web projects.
                  {location ? ` Based in ${location}.` : ""}
                </p>
              </div>
            </article>

            <article className="flex items-start gap-4 rounded-xl border border-(--border) bg-(--bg-card) p-5 transition hover:border-sky-500/40">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-(--button-accent-border) bg-(--button-accent-background) text-(--button-accent-text)">
                <Clock3 aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="mb-1 text-sm font-bold text-(--text-primary)">Fast Response</h3>
                <p className="text-sm text-(--text-secondary)">
                  Typically responds within 24 hours.
                </p>
              </div>
            </article>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-xl border border-(--border) bg-(--bg-card) p-5 sm:p-7 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-(--text-primary)" htmlFor="contact-name">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="e.g. Alex Wong"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-(--border) bg-(--bg-primary) px-3.5 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-(--text-primary)" htmlFor="contact-email">
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="alex@example.com"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-(--border) bg-(--bg-primary) px-3.5 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-(--text-primary)" htmlFor="contact-subject">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What is this regarding?"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-(--border) bg-(--bg-primary) px-3.5 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-(--text-primary)" htmlFor="contact-message">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about the opportunity or project..."
                required
                value={form.message}
                onChange={handleChange}
                className="w-full resize-y rounded-lg border border-(--border) bg-(--bg-primary) px-3.5 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {status === "sent" && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3.5 text-sm text-(--text-secondary)"
              >
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-emerald-500" />
                Message sent successfully! It has been recorded in the database.
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-rose-500/20 bg-rose-500/10 p-3.5 text-sm text-(--text-secondary)"
              >
                <AlertCircle aria-hidden="true" className="size-5 shrink-0 text-rose-500" />
                Failed to send message. Please ensure the backend is running.
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="button-accent mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
