"use client";

import {
  useState,
  type FormEvent,
} from "react";

import {
  Plus,
  Check,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import type { Service } from "@/data/services";

import {
  serviceCTAContent,
} from "@/data/service-cta";

interface ServiceEnquiryFormProps {
  service: Service;
}

export function ServiceEnquiryForm({
  service,
}: ServiceEnquiryFormProps) {

  const [selectedCapabilities, setSelectedCapabilities] =
    useState<string[]>(
      service.subServices.length === 1
        ? [service.subServices[0]]
        : []
    );

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const content = serviceCTAContent[service.slug];

  function toggleCapability(capability: string) {
    setSelectedCapabilities((current) =>
      current.includes(capability)
        ? current.filter((item) => item !== capability)
        : [...current, capability]
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    const enquiryMessage = [
      "Hello Ayra Shelters,",
      "",
      "I would like to discuss my requirements.",
      "",
      `Name: ${name.trim()}`,
      `Service: ${service.title}`,
      `Interested in: ${
        selectedCapabilities.length > 0
          ? selectedCapabilities.join(", ")
          : "General service enquiry"
      }`,
      "",
      `Requirements: ${
        message.trim() || "I would like to know more."
      }`,
      "",
      "Please let me know the next steps.",
    ].join("\n");

    const whatsappURL = `https://wa.me/918778785266?text=${encodeURIComponent(
      enquiryMessage
    )}`;

    window.location.assign(whatsappURL);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      
      {/* Capability selection */}
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-white">
          I&apos;m interested in
        </legend>
        <p className="mb-3 text-xs leading-relaxed text-white/50">
          Select one or more requirements, or leave blank for a general enquiry.
        </p>
        
        <div className="flex flex-wrap gap-2">
          {service.subServices.map((capability) => {
            const isSelected = selectedCapabilities.includes(capability);

            return (
              <button
                key={capability}
                type="button"
                onClick={() => toggleCapability(capability)}
                aria-pressed={isSelected}
                className={`
                  inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-button border
                  px-3 py-1.5 text-left text-xs font-medium transition-colors
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold
                  ${
                    isSelected
                      ? "border-brand-gold bg-brand-gold text-primary"
                      : "border-white/20 text-white/70 hover:border-brand-gold hover:text-brand-gold"
                  }
                `}
              >
                {isSelected ? (
                  <Check size={14} aria-hidden="true" className="shrink-0" />
                ) : (
                  <Plus size={14} aria-hidden="true" className="shrink-0" />
                )}
                {capability}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Name */}
      <div>
        <label
          htmlFor="service-enquiry-name"
          className="mb-1.5 block text-sm font-medium text-white"
        >
          Your Name <span className="text-brand-gold">*</span>
        </label>
        <input
          id="service-enquiry-name"
          type="text"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          placeholder="Enter your name"
          className="
            min-h-9 w-full rounded-button border border-white/15
            bg-white/5 px-3 py-1.5 text-sm text-white outline-none
            transition-colors placeholder:text-white/35 focus:border-brand-gold
          "
        />
      </div>

      {/* Requirements */}
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-4">
          <label
            htmlFor="service-enquiry-message"
            className="text-sm font-medium text-white"
          >
            Tell us about your requirements
          </label>
          <span className="text-[10px] text-white/40">Optional</span>
        </div>
        <textarea
          id="service-enquiry-message"
          name="message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={content.placeholder}
          className="
            min-h-60px w-full resize-y rounded-button border border-white/15
            bg-white/5 px-3 py-2 text-sm leading-relaxed text-white outline-none
            transition-colors placeholder:text-white/35 focus:border-brand-gold
          "
        />
        <p className="mt-1 text-right font-mono text-[10px] text-white/40">
          {message.length} / 1000
        </p>
      </div>

      {/* Validation message */}
      {error && (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="
          group flex min-h-11 w-full cursor-pointer items-center justify-between gap-4
          rounded-button bg-brand-gold px-4 py-2.5 text-sm font-semibold
          text-primary transition-colors hover:bg-white
          focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold
          md:px-5
        "
      >
        <span className="flex items-center gap-2.5">
          <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          Continue on WhatsApp
        </span>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="shrink-0 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
        />
      </button>

      <p className="text-[11px] leading-relaxed text-white/45">
        You&apos;ll continue to WhatsApp with your prepared
        enquiry. You can review the message before
        sending it. Please avoid including sensitive
        personal or financial information.
      </p>
    </form>
  );
}