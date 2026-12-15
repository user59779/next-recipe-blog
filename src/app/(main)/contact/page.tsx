import type { Metadata } from "next";

import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Tasty Journal. Send us your questions, feedback or recipe ideas.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <header className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          Get in touch
        </span>

        <h1 className="mt-4 text-4xl font-bold text-emerald-950 md:text-5xl">
          Contact Us
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-600">
          Have a question, suggestion or recipe idea?
          We would love to hear from you.
        </p>
      </header>

      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-2xl bg-emerald-950 p-8 text-white">
          <h2 className="text-2xl font-bold">
            Let&apos;s talk
          </h2>

          <p className="mt-4 leading-7 text-emerald-100/70">
            Whether you have feedback about a recipe
            or simply want to say hello, feel free
            to send us a message.
          </p>

          <div className="mt-10 space-y-7">
            <div>
              <p className="text-sm text-emerald-100/60">
                Email
              </p>

              <p className="mt-2 font-medium">
                hello@tastyjournal.example
              </p>
            </div>

            <div>
              <p className="text-sm text-emerald-100/60">
                Response time
              </p>

              <p className="mt-2 font-medium">
                Usually within 1–2 business days
              </p>
            </div>
          </div>
        </aside>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm md:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}