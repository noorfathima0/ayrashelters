"use client";

import {
  useState,
  useRef,
  type FormEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  FileText,
  Fence,
  Map,
  Armchair,
  Handshake,
  TrendingUp,
  House,
  CalendarDays,
  MessageCircle,
  Check,
  LockKeyhole,
  RotateCcw,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

import {
  conversationOptions,
} from "@/data/conversation-options";

import {
  createWhatsAppLink,
} from "@/data/contact";

const conversationIcons: Record<string, LucideIcon> = {
  construction: Building2,
  "property-documentation": FileText,
  "rcc-compound-walls": Fence,
  "plotted-development": Map,
  interiors: Armchair,
  "channel-partnerships": Handshake,
  "property-investment-advisory": TrendingUp,
  "property-enquiry": House,
  "site-visit": CalendarDays,
  "general-enquiry": MessageCircle,
};

const steps = [
  {
    id: 1,
    title: "Your Intention",
    description: "Choose a conversation",
  },
  {
    id: 2,
    title: "Your Requirements",
    description: "Tell us what you need",
  },
  {
    id: 3,
    title: "Your Details",
    description: "Let's get connected",
  },
];

const inputClassName = `
  w-full min-w-0 rounded-lg
  border border-border bg-white
  px-3.5 py-2.5 text-sm text-primary
  outline-none transition-colors
  placeholder:text-secondary/60
  focus:border-accent-dark
  focus:ring-1 focus:ring-accent-dark
`;

export function ConversationWizard() {
  const [step, setStep] = useState(1);

  const [selectedOptionId, setSelectedOptionId] =
    useState("");

  const [answers, setAnswers] = useState<
    Record<string, string>
  >({});

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [showPreview, setShowPreview] =
    useState(false);

  const [error, setError] = useState("");

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  const selectedOption = conversationOptions.find(
    (option) => option.id === selectedOptionId
  );

  function changeStep(nextStep: number) {
    setError("");
    setShowPreview(false);
    setStep(nextStep);

    requestAnimationFrame(() => {
      headingRef.current?.focus({
        preventScroll: true,
      });
    });
  }

  function selectConversation(id: string) {
    if (id !== selectedOptionId) {
      setAnswers({});
    }

    setSelectedOptionId(id);
    setError("");
  }

  function updateAnswer(id: string, value: string) {
    setAnswers((previous) => ({
      ...previous,
      [id]: value,
    }));

    setError("");
  }

  function validateRequirements() {
    if (!selectedOption) return false;

    const missingQuestion =
      selectedOption.questions.find(
        (question) =>
          question.required &&
          !answers[question.id]?.trim()
      );

    if (missingQuestion) {
      setError(
        `Please answer: ${missingQuestion.label}`
      );

      return false;
    }

    return true;
  }

  function validateContactDetails() {
    if (!name.trim()) {
      setError("Please enter your name.");
      return false;
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (
      phoneDigits.length < 7 ||
      phoneDigits.length > 15 ||
      !/^\+?[\d\s()-]+$/.test(phone.trim())
    ) {
      setError(
        "Please enter a valid contact number, including your country code where applicable."
      );

      return false;
    }

    return true;
  }

  function handleContinue(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    if (step === 1) {
      if (!selectedOption) {
        setError(
          "Please choose a conversation to continue."
        );
        return;
      }

      changeStep(2);
      return;
    }

    if (step === 2) {
      if (validateRequirements()) {
        changeStep(3);
      }

      return;
    }

    if (step === 3) {
      if (validateContactDetails()) {
        setShowPreview(true);
      }
    }
  }

  function generateMessage() {
    if (!selectedOption) return "";

    const requirementLines =
      selectedOption.questions
        .filter(
          (question) =>
            answers[question.id]?.trim()
        )
        .map(
          (question) =>
            `• ${question.label}: ${
              answers[question.id].trim()
            }`
        );

    return [
      "Hello Ayra Shelters,",
      "",
      "I would like to discuss the following enquiry.",
      "",
      "*ENQUIRY DETAILS*",
      `Enquiry: ${selectedOption.title}`,
      "",
      ...(requirementLines.length
        ? [
            "*MY REQUIREMENTS*",
            ...requirementLines,
            "",
          ]
        : []),
      "*CONTACT DETAILS*",
      `Name: ${name.trim()}`,
      `Contact: ${phone.trim()}`,
      "",
      ...(message.trim()
        ? [
            "*ADDITIONAL REQUIREMENTS*",
            message.trim(),
            "",
          ]
        : []),
      "I look forward to connecting with your team.",
      "",
      "Sent via the Ayra Shelters website.",
    ].join("\n");
  }

  function resetWizard() {
    setStep(1);
    setSelectedOptionId("");
    setAnswers({});
    setName("");
    setPhone("");
    setMessage("");
    setShowPreview(false);
    setError("");
  }

  const progress = (step / steps.length) * 100;

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <div className="overflow-hidden rounded-card border border-white/10 bg-background text-primary">
      <div className="grid lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
        
        {/* Journey sidebar - reduced padding */}
        <aside className="relative isolate flex flex-col overflow-hidden bg-#E7E3DC p-5 md:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 -z-10 size-80 rounded-full border border-primary/5"
          />

          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-accent-dark">
            Your journey
          </p>
          <h3 className="mt-3 font-heading text-2xl font-medium leading-tight tracking-tight">
            Let&apos;s understand your vision.
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-secondary">
            Three simple steps to start a meaningful conversation.
          </p>

          {/* Desktop steps */}
          <div className="mt-8 hidden flex-1 lg:block">
            {steps.map((item, index) => {
              const isActive = step === item.id;
              const isComplete = step > item.id;

              return (
                <div
                  key={item.id}
                  aria-current={isActive ? "step" : undefined}
                  className="relative flex gap-4 pb-8 last:pb-0"
                >
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-5 top-10 w-px bg-primary/15"
                    />
                  )}

                  <div
                    className={`
                      relative flex size-9 shrink-0 items-center justify-center
                      rounded-full border text-[10px] font-medium transition-colors
                      ${
                        isActive
                          ? "border-primary bg-primary text-white"
                          : isComplete
                          ? "border-accent-dark bg-accent-dark text-white"
                          : "border-primary/20 text-secondary"
                      }
                    `}
                  >
                    {isComplete ? (
                      <Check size={15} />
                    ) : (
                      `0${item.id}`
                    )}
                  </div>

                  <div className="pt-1">
                    <p className={`text-sm font-medium ${isActive ? "text-primary" : "text-secondary"}`}>
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile steps */}
          <div className="mt-5 grid grid-cols-3 gap-2 lg:hidden">
            {steps.map((item) => (
              <div key={item.id}>
                <div className={`h-1 rounded-full ${step >= item.id ? "bg-accent-dark" : "bg-primary/10"}`} />
                <p className={`mt-1.5 text-[9px] font-medium ${step === item.id ? "text-primary" : "text-secondary"}`}>
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 hidden border-t border-primary/15 pt-5 lg:block">
            <LockKeyhole size={17} strokeWidth={1.4} className="text-accent-dark" />
            <p className="mt-2 text-[10px] leading-relaxed text-secondary">
              Your enquiry stays in this form until you choose to continue to WhatsApp.
            </p>
          </div>
        </aside>

        {/* Main workspace - reduced padding */}
        <div className="flex min-w-0 flex-col p-5 sm:p-6 lg:p-8">
          
          {/* Progress header */}
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] tracking-widest text-accent-dark md:text-xs">
              STEP 0{step} / 03
            </span>
            <button
              type="button"
              onClick={resetWizard}
              className="flex items-center gap-1.5 text-[11px] text-secondary transition-colors hover:text-accent-dark md:text-xs"
            >
              <RotateCcw size={12} />
              Start over
            </button>
          </div>

          <div className="mt-3 h-0.5 overflow-hidden bg-border">
            <div
              className="h-full bg-accent-dark transition-all duration-500 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>

          <form onSubmit={handleContinue} className="flex flex-1 flex-col">
            
            {/* Reduced step padding */}
            <div key={step} className="conversation-step-enter flex-1 py-6 md:py-8">
              
              {/* STEP 01 */}
              {step === 1 && (
                <>
                  <h2
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-heading text-2xl font-semibold leading-tight tracking-[-0.045em] outline-none md:text-4xl"
                  >
                    What brings you here?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    Choose the conversation that best matches your requirements.
                  </p>

                  <div
                    role="group"
                    aria-label="Enquiry categories"
                    className="mt-6 grid gap-2.5 sm:grid-cols-2"
                  >
                    {conversationOptions.map((option) => {
                      const Icon = conversationIcons[option.id] ?? MessageCircle;
                      const isSelected = selectedOptionId === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => selectConversation(option.id)}
                          className={`
                            group relative flex min-w-0 items-start gap-3 rounded-lg
                            border p-3.5 text-left transition-all duration-300
                            ${isSelected ? "border-accent-dark bg-primary text-white" : "border-border bg-white hover:border-accent-dark"}
                          `}
                        >
                          <div className={`flex size-9 shrink-0 items-center justify-center rounded-md border ${isSelected ? "border-brand-gold/30 text-brand-gold" : "border-border text-accent-dark"}`}>
                            <Icon size={18} strokeWidth={1.4} aria-hidden="true" />
                          </div>

                          <div className="min-w-0 flex-1 pr-4">
                            <p className="text-sm font-medium leading-snug">{option.title}</p>
                            <p className={`mt-1 text-[11px] leading-relaxed ${isSelected ? "text-white/60" : "text-secondary"}`}>
                              {option.description}
                            </p>
                          </div>

                          <span className={`absolute right-3 top-3 flex size-4 items-center justify-center rounded-full border ${isSelected ? "border-brand-gold bg-brand-gold text-primary" : "border-border"}`}>
                            {isSelected && <Check size={10} strokeWidth={2.5} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* STEP 02 */}
              {step === 2 && selectedOption && (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[10px] text-accent-dark">
                    <span className="size-1.5 rounded-full bg-accent-dark" />
                    {selectedOption.title}
                  </span>

                  <h2
                    ref={headingRef}
                    tabIndex={-1}
                    className="mt-4 font-heading text-2xl font-semibold tracking-[-0.045em] outline-none md:text-4xl"
                  >
                    Tell us a little more.
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-secondary">
                    Help us understand your requirements so our team can have a more relevant conversation with you.
                  </p>

                  <div className="mt-6 space-y-5">
                    {selectedOption.questions.map((question) => (
                      <div key={question.id}>
                        <label htmlFor={`question-${question.id}`} className="mb-2 block text-sm font-medium">
                          {question.label}
                          {question.required ? (
                            <span className="ml-1 text-accent-dark">*</span>
                          ) : (
                            <span className="ml-2 text-[10px] font-normal text-secondary">Optional</span>
                          )}
                        </label>

                        {question.type === "select" ? (
                          <div className="relative">
                            <select
                              id={`question-${question.id}`}
                              required={question.required}
                              value={answers[question.id] ?? ""}
                              onChange={(event) => updateAnswer(question.id, event.target.value)}
                              className={`${inputClassName} appearance-none pr-10`}
                            >
                              <option value="">Select an option</option>
                              {question.options?.map((option) => (
                                <option key={option} value={option}>{option}</option>
                              ))}
                            </select>
                            <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-secondary" />
                          </div>
                        ) : (
                          <input
                            id={`question-${question.id}`}
                            type={question.type}
                            required={question.required}
                            min={question.type === "date" ? localToday : undefined}
                            maxLength={question.type === "text" ? 150 : undefined}
                            placeholder={question.placeholder}
                            value={answers[question.id] ?? ""}
                            onChange={(event) => updateAnswer(question.id, event.target.value)}
                            className={inputClassName}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {selectedOption.id === "site-visit" && (
                    <p className="mt-4 rounded-lg border border-border p-3 text-[11px] leading-relaxed text-secondary">
                      Your preferred date is a visit request. Availability and appointment confirmation will be provided by the Ayra Shelters team.
                    </p>
                  )}
                </>
              )}

              {/* STEP 03 */}
              {step === 3 && (
                <>
                  <h2
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-heading text-2xl font-semibold tracking-[-0.045em] outline-none md:text-4xl"
                  >
                    Let&apos;s get connected.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    A few final details and you&apos;re ready to start your conversation.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="conversation-name" className="mb-2 block text-sm font-medium">Your name *</label>
                      <input
                        id="conversation-name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={100}
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          setShowPreview(false);
                          setError("");
                        }}
                        placeholder="Enter your full name"
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label htmlFor="conversation-phone" className="mb-2 block text-sm font-medium">Contact number *</label>
                      <input
                        id="conversation-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        maxLength={25}
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value);
                          setShowPreview(false);
                          setError("");
                        }}
                        placeholder="+91 00000 00000"
                        className={inputClassName}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="conversation-message" className="mb-2 block text-sm font-medium">
                        Anything else we should know?
                        <span className="ml-2 text-[10px] font-normal text-secondary">Optional</span>
                      </label>
                      <textarea
                        id="conversation-message"
                        rows={3}
                        maxLength={500}
                        value={message}
                        onChange={(event) => {
                          setMessage(event.target.value);
                          setShowPreview(false);
                        }}
                        placeholder="Share any additional requirements..."
                        className={`${inputClassName} resize-y`}
                      />
                      <p className="mt-1.5 text-right text-[10px] text-secondary">{message.length} / 500</p>
                    </div>
                  </div>

                  {/* Enquiry summary - tighter */}
                  <div className="mt-5 rounded-lg border border-border bg-border/40 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[10px] uppercase tracking-widest text-accent-dark">Your conversation</span>
                      <button type="button" onClick={() => changeStep(1)} className="text-[11px] font-medium text-accent-dark underline underline-offset-4">
                        Change
                      </button>
                    </div>
                    <p className="mt-2 font-heading text-lg font-medium">{selectedOption?.title}</p>
                    
                    <div className="mt-3 space-y-2">
                      {selectedOption?.questions
                        .filter((question) => answers[question.id]?.trim())
                        .map((question) => (
                          <div key={question.id} className="flex flex-wrap justify-between gap-2 border-t border-border pt-2 text-[11px]">
                            <span className="text-secondary">{question.label}</span>
                            <span className="max-w-full wrap-break-word font-medium">{answers[question.id]}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {showPreview && (
                    <div className="conversation-step-enter mt-5 overflow-hidden rounded-lg border border-border">
                      <div className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3 text-white">
                        <MessageCircle size={18} className="text-brand-gold" />
                        <div>
                          <p className="text-xs font-medium">WhatsApp message preview</p>
                          <p className="mt-0.5 text-[10px] text-white/50">Review before continuing</p>
                        </div>
                      </div>
                      <div className="max-h-60 overflow-y-auto bg-#E7E3DC/30 p-4">
                        <p className="whitespace-pre-wrap wrap-break-word text-xs leading-relaxed text-primary">
                          {generateMessage()}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex items-start gap-2">
                    <LockKeyhole size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent-dark" />
                    <p className="text-[10px] leading-relaxed text-secondary">
                      Continuing opens WhatsApp with your enquiry. Your message is sent only when you choose to send it in WhatsApp.
                    </p>
                  </div>
                </>
              )}
            </div>

            {error && (
              <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                {error}
              </p>
            )}

            {/* Navigation footer - reduced pt and button size */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => changeStep(step - 1)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary transition-colors hover:text-primary md:text-sm"
                >
                  <ArrowLeft size={16} />
                  Previous
                </button>
              ) : (
                <span className="text-[11px] text-secondary">Select one option to continue</span>
              )}

              {step === 3 && showPreview ? (
                <a
                  href={createWhatsAppLink(generateMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-button bg-primary px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-accent-dark md:text-sm"
                >
                  <MessageCircle size={17} />
                  Continue to WhatsApp
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <button
                  type="submit"
                  className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-button bg-primary px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-accent-dark md:text-sm"
                >
                  {step === 3 ? "Review My Enquiry" : "Continue"}
                  <ArrowRight size={16} className="transition-transform motion-safe:group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}