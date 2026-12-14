import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Services } from "@/components/sections/Services";
import { WorkflowDemo } from "@/components/sections/WorkflowDemo";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Results } from "@/components/sections/Results";
import { About } from "@/components/sections/About";
import { FAQ } from "@/components/sections/FAQ";
import { faqs } from "@/lib/faqs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "NEXORA AI",
      description: "AI automation agency building AI agents, workflow automation, chatbots and CRM automation.",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Trust />
        <ProblemSolution />
        <Services />
        <WorkflowDemo />
        <Industries />
        <Process />
        <Results />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
