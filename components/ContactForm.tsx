"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  BUDGET_RANGES,
  CONTACT_EMAIL,
  PROJECT_TYPES,
  SERVICE_TO_PROJECT_TYPE,
  TIMELINE_OPTIONS,
} from "@/lib/contact";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service")?.trim() ?? "";

  const resolvedProjectType = serviceParam
    ? SERVICE_TO_PROJECT_TYPE[serviceParam] ?? ""
    : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [projectType, setProjectType] = useState(resolvedProjectType);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState(
    serviceParam ? `Interested in: ${serviceParam}\n\n` : "",
  );
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!serviceParam) return;
    const mapped = SERVICE_TO_PROJECT_TYPE[serviceParam] ?? "";
    if (mapped) setProjectType(mapped);
    setMessage((prev) =>
      prev.trim() === "" ? `Interested in: ${serviceParam}\n\n` : prev,
    );
  }, [serviceParam]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name,
      email,
      organization,
      projectType,
      budget,
      timeline,
      message,
      company: formData.get("company"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        setErrorMessage(
          result.error || "Something went wrong. Please email us directly.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage(
        "Couldn't reach the server. Check your connection or email us directly.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-rule bg-surface/65 p-8 sm:p-10"
      >
        <p className="eyebrow">Inquiry received</p>
        <h2 className="mt-3 font-display text-3xl text-ink">
          Thanks, {name.split(" ")[0] || "we got it"}.
        </h2>
        <p className="mt-3 max-w-prose text-body text-ink-muted">
          We review every project brief personally and respond within two
          business days with either follow-up questions or a discovery call link.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setOrganization("");
            setBudget("");
            setTimeline("");
            setMessage("");
            setStatus("idle");
          }}
          className="mt-8 btn-outline"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Honeypot field against automated spam */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
          >
            Your name <span className="text-walnut">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-body text-ink placeholder:text-ink-muted/60 outline-none transition-colors duration-200 focus:border-walnut"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
          >
            Email <span className="text-walnut">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-body text-ink placeholder:text-ink-muted/60 outline-none transition-colors duration-200 focus:border-walnut"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="organization"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
          >
            Company or organization
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Optional"
            className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-body text-ink placeholder:text-ink-muted/60 outline-none transition-colors duration-200 focus:border-walnut"
          />
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
          >
            Project type <span className="text-walnut">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-2 w-full border-b border-rule bg-paper py-2.5 text-body text-ink outline-none transition-colors duration-200 focus:border-walnut"
          >
            <option value="" disabled>
              Select scope
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
          >
            Estimated budget
          </label>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-2 w-full border-b border-rule bg-paper py-2.5 text-body text-ink outline-none transition-colors duration-200 focus:border-walnut"
          >
            <option value="">Optional — select range</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
          >
            Target timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="mt-2 w-full border-b border-rule bg-paper py-2.5 text-body text-ink outline-none transition-colors duration-200 focus:border-walnut"
          >
            <option value="">Optional — select window</option>
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted"
        >
          Project brief <span className="text-walnut">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are you building, what problem are you solving, and what exists today?"
          className="mt-2 w-full resize-y border-b border-rule bg-transparent py-2.5 text-body text-ink placeholder:text-ink-muted/60 outline-none transition-colors duration-200 focus:border-walnut"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="border border-walnut bg-surface/65 p-4 text-body text-ink"
        >
          <p>{errorMessage}</p>
          <p className="mt-1 font-mono text-caption text-ink-muted">
            Direct email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-walnut link-underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{status === "submitting" ? "Sending brief…" : "Send inquiry"}</span>
          <span aria-hidden="true">↗</span>
        </button>

        <p className="font-mono text-[0.72rem] text-ink-muted">
          Protected under our{" "}
          <a href="/privacy" className="text-ink link-underline">
            Privacy Policy
          </a>
          . No third-party ad trackers.
        </p>
      </div>
    </form>
  );
}
