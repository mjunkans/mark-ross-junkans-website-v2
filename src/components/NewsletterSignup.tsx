"use client";

import { useState } from "react";

interface NewsletterSignupProps {
  heading?: string;
  className?: string;
  variant?: "default" | "compact";
  /** Compact variant only: colour treatment for the surface it sits on. */
  tone?: "dark" | "light" | "navy";
  /** Compact variant only: submit button text. */
  buttonLabel?: string;
}

const compactTones = {
  dark: {
    input:
      "flex-1 px-4 py-3 bg-surface border border-line text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none transition-colors text-sm",
    button:
      "px-6 py-3 bg-navy hover:bg-ink text-paper font-semibold text-xs tracking-[0.1em] uppercase transition-colors disabled:opacity-50",
    success: "text-green-800",
    error: "text-red-700",
  },
  light: {
    input:
      "sm:flex-1 min-w-0 h-14 px-4 bg-white border border-ink/40 rounded text-ink text-base placeholder:text-[#6B7285] focus:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 transition-colors",
    button:
      "h-14 px-6 bg-navy hover:bg-ink text-paper font-semibold text-base rounded transition-colors disabled:opacity-50",
    success: "text-green-800",
    error: "text-red-700",
  },
  navy: {
    input:
      "sm:flex-1 min-w-0 h-14 px-4 bg-white border border-white rounded text-ink text-base placeholder:text-[#6B7285] focus:outline-none focus-visible:ring-2 focus-visible:ring-brass transition-colors",
    button:
      "h-14 px-6 bg-brass hover:bg-brass-dark text-navy font-semibold text-base rounded transition-colors disabled:opacity-50",
    success: "text-green-300",
    error: "text-red-300",
  },
} as const;

export default function NewsletterSignup({
  heading = "Stay in the loop",
  className = "",
  variant = "default",
  tone = "dark",
  buttonLabel = "Subscribe",
}: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Fire-and-forget Formspree backup
    const formData = new FormData();
    formData.append("email", email);
    fetch("https://formspree.io/f/xwvvlzjo", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    }).catch(() => {});

    try {
      const res = await fetch("https://mrj-crm.vercel.app/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await res.json();

      if (result.success) {
        setStatus("success");
        setMessage(result.message || "Thank you for subscribing!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (variant === "compact") {
    const t = compactTones[tone];
    return (
      <div className={className}>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            aria-label="Email address"
            required
            className={t.input}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className={t.button}
          >
            {status === "loading" ? "..." : buttonLabel}
          </button>
        </form>
        {status !== "idle" && status !== "loading" && (
          <p role="status" className={`mt-2 text-sm ${status === "success" ? t.success : t.error}`}>
            {message}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className={`py-16 md:py-20 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-surface border border-line p-8 md:p-12 relative overflow-hidden">
          {/* Gold accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-navy" />
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-newsreader text-xl md:text-2xl text-ink mb-2">
                {heading}
              </h3>
              <p className="text-ink-muted text-sm">
                Occasional emails about faith, tech, and whatever I&apos;m thinking about.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="px-4 py-3 bg-paper border border-line text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none transition-colors text-sm min-w-[250px]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-3 bg-navy hover:bg-ink text-paper font-semibold text-xs tracking-[0.1em] uppercase transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {status === "loading" ? "Subscribing..." : "Sign Up"}
              </button>
            </form>
          </div>

          {status !== "idle" && status !== "loading" && (
            <p className={`mt-4 text-sm ${status === "success" ? "text-green-800" : "text-red-700"}`}>
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
