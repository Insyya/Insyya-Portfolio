import { existsSync } from "node:fs";
import path from "node:path";
import { Suspense } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { hasLink, links, site } from "@/lib/data";
import { getSiteUrl } from "@/lib/utils";

/**
 * Each section sits in its own <Suspense> boundary. Nothing suspends, but React 19
 * hydrates every boundary as a separate unit and yields between them, so the page
 * never blocks the main thread in one long task (better Total Blocking Time).
 */
const sections = [About, Experience, Projects, Skills, Education, Contact];

export default function Home() {
  // "Download CV" only appears once public/cv.pdf actually exists (checked at build).
  const hasCv = existsSync(path.join(process.cwd(), "public", links.cv.replace(/^\//, "")));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: getSiteUrl(),
    email: `mailto:${links.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    sameAs: [links.linkedin, links.github].filter(hasLink),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense>
        <Navbar />
      </Suspense>
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense>
          <Hero hasCv={hasCv} />
        </Suspense>
        {sections.map((Section, i) => (
          <Suspense key={i}>
            <Section />
          </Suspense>
        ))}
      </main>
      <Suspense>
        <Footer />
      </Suspense>
    </>
  );
}
