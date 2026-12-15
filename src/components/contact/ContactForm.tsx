"use client";

import { useActionState } from "react";

import {
  submitContactForm,
  type ContactFormState,
} from "@/app/actions/contact";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.message && (
        <div
          role="status"
          className={`rounded-lg p-4 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-semibold text-stone-700"
        >
          Your name
        </label>

        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={100}
          placeholder="John Doe"
          disabled={isPending}
          className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        />

        {state.errors?.name && (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-stone-700"
        >
          Email address
        </label>

        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="john@example.com"
          disabled={isPending}
          className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        />

        {state.errors?.email && (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.email}
          </p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="mb-2 block text-sm font-semibold text-stone-700"
        >
          Subject
        </label>

        <input
          id="subject"
          name="subject"
          type="text"
          required
          minLength={3}
          maxLength={150}
          placeholder="What is your message about?"
          disabled={isPending}
          className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        />

        {state.errors?.subject && (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-semibold text-stone-700"
        >
          Message
        </label>

        <textarea
          id="message"
          name="message"
          rows={6}
          required
          minLength={10}
          maxLength={5000}
          placeholder="Write your message..."
          disabled={isPending}
          className="w-full resize-y rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        />

        {state.errors?.message && (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-emerald-900 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}