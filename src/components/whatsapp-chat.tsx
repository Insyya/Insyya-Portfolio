"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { SendHorizontal, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { site, whatsappChat, whatsappLink } from "@/lib/data";
import { EASE } from "@/lib/utils";

/**
 * Live-chat style WhatsApp widget, fixed to the bottom-right corner.
 * The visitor types a message and "Send" opens WhatsApp in a new tab with that
 * message pre-typed in a chat with you. Only rendered when `links.whatsapp` is set.
 */
export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelId = useId();

  // Close on Escape (focus back to the button) and on clicks outside the widget.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    // Focus the input on desktop only, so phones don't pop the keyboard up immediately.
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const send = () => {
    const text = message.trim() || whatsappChat.defaultMessage;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setMessage("");
  };

  return (
    <div
      ref={rootRef}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6 print:hidden"
    >
      <AnimatePresence>
        {open && (
          <m.div
            id={panelId}
            role="dialog"
            aria-label="Chat on WhatsApp"
            data-lenis-prevent
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="border-border bg-card w-[min(22rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-2xl border shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-[#075E54] py-3 pr-2 pl-4 text-white">
              <Image
                src="/avatar.png"
                alt=""
                width={40}
                height={40}
                className="size-10 shrink-0 rounded-full bg-white/15 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{site.name}</p>
                <p className="truncate text-xs text-white/80">Chat with me on WhatsApp</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
                aria-label="Close chat"
                className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Conversation */}
            <div className="bg-[#efeae2] px-4 py-5 dark:bg-zinc-900">
              <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-800 shadow-sm dark:bg-zinc-800 dark:text-zinc-100">
                <p className="mb-0.5 text-xs font-semibold text-[#075E54] dark:text-[#25D366]">
                  {site.name}
                </p>
                <p className="whitespace-pre-line">{whatsappChat.greeting}</p>
              </div>
            </div>

            {/* Message box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="border-border flex items-end gap-2 border-t p-3"
            >
              <label htmlFor={`${panelId}-msg`} className="sr-only">
                Your message
              </label>
              <textarea
                ref={inputRef}
                id={`${panelId}-msg`}
                rows={2}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  // Enter sends, Shift+Enter adds a new line.
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder="Type a message…"
                className="border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring/40 max-h-32 min-h-11 flex-1 resize-none rounded-xl border px-3 py-2.5 text-base focus-visible:ring-2 focus-visible:outline-none md:text-sm"
              />
              <button
                type="submit"
                aria-label="Send on WhatsApp"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1ebe5b] focus-visible:ring-4 focus-visible:ring-[#25D366]/40 focus-visible:outline-none"
              >
                <SendHorizontal className="size-5" aria-hidden="true" />
              </button>
            </form>
            <p className="text-muted-foreground px-3 pb-3 text-center text-[11px]">
              Opens WhatsApp in a new tab
            </p>
          </m.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"}
        title={open ? undefined : "Chat on WhatsApp"}
        className="lift-sm grid size-14 animate-[fade-in_0.5s_var(--ease-smooth)_0.8s_both] place-items-center rounded-full bg-[#25D366] text-white shadow-lg focus-visible:ring-4 focus-visible:ring-[#25D366]/40 focus-visible:outline-none"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={open ? "close" : "open"}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="grid place-items-center"
          >
            {open ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <FaWhatsapp className="size-7" aria-hidden="true" />
            )}
          </m.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
