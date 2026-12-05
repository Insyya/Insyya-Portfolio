"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function FormSkeleton() {
  return (
    <div
      aria-busy="true"
      className="border-border bg-card shadow-soft min-h-[27rem] rounded-3xl border p-6 md:p-8"
    >
      <span className="sr-only">Loading contact form…</span>
    </div>
  );
}

const ContactForm = dynamic(() => import("@/components/contact-form"), {
  ssr: false,
  loading: FormSkeleton,
});

/**
 * Mounts the contact form (React Hook Form + Zod) only when the visitor gets near
 * the Contact section, so its code never blocks the initial page load.
 */
export function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{visible ? <ContactForm /> : <FormSkeleton />}</div>;
}
