"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// zod/mini: same Zod v4 validation, a fraction of the bundle size.
import * as z from "zod/mini";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { hasLink, links, whatsappDisplay, whatsappUrl } from "@/lib/data";
import { EASE } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "Please enter your name.")),
  email: z.string().check(z.trim(), z.email("Please enter a valid email address.")),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, "Your message should be at least 10 characters."),
      z.maxLength(5000, "Your message is a little too long."),
    ),
  // Honeypot for bots (hidden from people)
  _gotcha: z.optional(z.string()),
});

type FormValues = z.infer<typeof schema>;
type Status = "idle" | "success" | "mailto" | "error";

function buildMailto({ name, email, message }: FormValues) {
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  return `mailto:${links.email}?subject=${subject}&body=${body}`;
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onTouched" });

  const onSubmit = async (values: FormValues) => {
    if (values._gotcha) return;

    if (!hasLink(links.formspree)) {
      // No Formspree endpoint set (links.formspree): open the visitor's email client instead.
      window.location.href = buildMailto(values);
      setStatus("mailto");
      return;
    }

    try {
      const res = await fetch(links.formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="border-border bg-card shadow-soft rounded-3xl border p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          placeholder="Tell me a little about your project or role…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          data-lenis-prevent
          {...register("message")}
        />
        <FieldError id="message-error" message={errors.message?.message} />
      </div>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("_gotcha")}
      />

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="text-muted-foreground space-y-1.5 text-xs">
          <p>
            Or email me directly at{" "}
            <a
              href={`mailto:${links.email}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {links.email}
            </a>
          </p>
          {whatsappUrl && (
            <p>
              Or WhatsApp me at{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                {whatsappDisplay}
              </a>
            </p>
          )}
        </div>
        <Button type="submit" size="lg" disabled={isSubmitting} className="group">
          {isSubmitting ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Send
              className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
      </div>

      <div role="status" aria-live="polite" className="mt-1">
        <AnimatePresence mode="wait">
          {status !== "idle" && (
            <m.div
              key={status}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={
                status === "error"
                  ? "border-destructive/20 bg-destructive/5 text-destructive mt-5 flex gap-2.5 rounded-xl border px-4 py-3 text-sm"
                  : "mt-5 flex gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-200"
              }
            >
              {status === "error" ? (
                <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {status === "success" && "Thanks! Your message has been sent."}
                {status === "mailto" &&
                  "Your email app should open with the message ready to send."}
                {status === "error" && (
                  <>
                    Something went wrong.{" "}
                    <a
                      className="font-medium underline underline-offset-4"
                      href={buildMailto(getValues())}
                    >
                      Send it by email instead
                    </a>
                    .
                  </>
                )}
              </span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <m.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="text-destructive text-xs"
        >
          {message}
        </m.p>
      )}
    </AnimatePresence>
  );
}
