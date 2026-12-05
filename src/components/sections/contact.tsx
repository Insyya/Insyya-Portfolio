import { ArrowUpRight, Mail } from "lucide-react";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { contact, hasLink, links, whatsappDisplay, whatsappUrl } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/motion/reveal";
import { LazyContactForm } from "@/components/lazy-contact-form";

const contactItems = [
  { label: "Email", value: links.email, href: `mailto:${links.email}`, Icon: Mail },
  { label: "WhatsApp", value: whatsappDisplay, href: whatsappUrl, Icon: FaWhatsapp },
  { label: "LinkedIn", value: "insyya-nadir", href: links.linkedin, Icon: FaLinkedinIn },
].filter((item) => hasLink(item.value) && hasLink(item.href));

const itemClass =
  "group flex min-h-16 items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft";

export function Contact() {
  return (
    <Section id="contact" tone="surface">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="min-w-0">
          <SectionHeading
            id="contact"
            index="06"
            eyebrow="Contact"
            title={contact.heading}
            description={contact.intro}
            className="mb-10 md:mb-12"
          />

          <Reveal delay={0.08}>
            <ul className="space-y-3">
              {contactItems.map(({ label, value, href, Icon }) => {
                const inner = (
                  <>
                    <span className="bg-accent text-accent-foreground grid size-10 shrink-0 place-items-center rounded-xl">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="text-muted-foreground block text-xs">{label}</span>
                      <span className="text-foreground block truncate text-sm font-medium">
                        {value}
                      </span>
                    </span>
                    {href && (
                      <ArrowUpRight
                        className="text-muted-foreground group-hover:text-primary ml-auto size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={cn("lift-sm", itemClass)}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={itemClass}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="min-w-0 lg:pt-24">
          <LazyContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
