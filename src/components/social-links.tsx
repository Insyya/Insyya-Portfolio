import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { hasLink, links, whatsappUrl } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Social icons. Links still set to a placeholder (empty) in `links` are hidden. */
export const socialItems = [
  { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedinIn, external: true },
  {
    label: "Email",
    href: hasLink(links.email) ? `mailto:${links.email}` : "",
    Icon: Mail,
    external: false,
  },
  { label: "WhatsApp", href: whatsappUrl, Icon: FaWhatsapp, external: true },
  { label: "GitHub", href: links.github, Icon: FaGithub, external: true },
].filter((item) => hasLink(item.href));

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialItems.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="lift-sm border-border bg-card text-muted-foreground shadow-soft hover:text-primary grid size-11 place-items-center rounded-full border"
          >
            <Icon className="size-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
