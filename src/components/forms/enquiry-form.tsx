
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { services } from "@/data/services";

interface EnquiryFormProps {
  defaultService?: string;
}

const inputClass = `
  w-full rounded-sm border border-brand-black/20
  bg-brand-black/5 px-3 py-2 sm:px-4 sm:py-2.5
  text-sm text-brand-black/90 placeholder:text-sm
  placeholder:text-brand-black/40
  outline-none transition-colors
  focus:border-brand-gold
`;

export function EnquiryForm({
  defaultService = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const whatsappMessage = [
      "Hello Ayra Shelters,",
      "",
      "I would like to enquire about your services.",
      "",
      `Name: ${name.trim()}`,
      `Contact: ${phone.trim()}`,
      `Service: ${service}`,
      `Requirements: ${message.trim() || "To be discussed"}`,
      "",
      "Please connect with me regarding my requirements.",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/918778785266?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-2 sm:space-y-3"
    >
      {/* Name and phone */}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-brand-black/70">
            Your name *
          </span>

          <input
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            maxLength={100}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-brand-black/70">
            Contact number *
          </span>

          <input
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            pattern="[+0-9()\\s\\-]{7,20}"
            className={inputClass}
          />
        </label>
      </div>

      {/* Service selection */}

      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-brand-black/70">
          What are you interested in? *
        </span>

        <select
          value={service}
          onChange={(event) => setService(event.target.value)}
          required
          className={`${inputClass} scheme-dark`}
        >
          <option value="" disabled>
            Select a service
          </option>

          {services.map((item) => (
            <option
              key={item.id}
              value={item.title}
              className="bg-[#171A19] text-white"
            >
              {item.title}
            </option>
          ))}

          <option value="General Enquiry">
            General Enquiry
          </option>
        </select>
      </label>

      {/* Requirements */}

      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-brand-black/70">
          Tell us about your requirements
        </span>

        <textarea
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Every great project starts with an idea..."
          maxLength={1000}
          className={`${inputClass} resize-y`}
        />
      </label>

      {/* Submit button */}

      <button
        type="submit"
        className="
          group flex min-h-12 w-full
          items-center justify-between gap-3
          rounded-button bg-brand-gold
          px-5 py-3 text-sm font-semibold
          text-primary transition-colors
          hover:bg-primary/90 hover:text-brand-gold
          focus:outline-none focus:ring-2 focus:ring-brand-gold/50
          sm:gap-4 sm:px-6 sm:py-3.5 sm:text-base
        "
      >
        <span className="flex items-center gap-3">
          <MessageCircle size={18} />
          Continue on WhatsApp
        </span>

        <ArrowUpRight
          size={18}
          className="
            transition-transform
            motion-safe:group-hover:-translate-y-0.5
            motion-safe:group-hover:translate-x-0.5
          "
        />
      </button>

      <p className="text-xs leading-relaxed text-brand-black/50">
        Your enquiry will open in WhatsApp as a prefilled
        message. You can review it before sending.
      </p>
    </form>
  );
}
