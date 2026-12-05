import { Hero, Section, FeatureCard, Button } from "@/components/ui";
import { ArchitectureDiagram } from "@/components/diagrams";
import { metadata } from "@/lib/site";
export const generateMetadata = () =>
  metadata(
    "Scientific-data privacy model",
    "How local scientific computation, protected guidance, and your model provider fit into the data-handling architecture.",
    "/privacy/",
  );
export default function Page() {
  return (
    <>
      <Hero
        eyebrow="Scientific-data privacy model"
        title="Raw data and scientific computation stay local."
        description="Local-first is an architectural choice: raw matrices and large scientific datasets stay in your local workspace, where scientific computation takes place."
      />
      <Section className="tinted">
        <ArchitectureDiagram />
      </Section>
      <Section title="Understand each part of the boundary.">
        <div className="feature-grid">
          <FeatureCard
            title="Raw data and computation"
            description="Raw matrices are handled locally by R/Python scientific environments. Account and update services do not receive scientific datasets."
          />
          <FeatureCard
            title="Project files and outputs"
            description="Original files, figures, tables and reports remain local. Appropriate derived result content may be shared with your configured LLM during routine inspection; large outputs are paged or reduced locally."
          />
          <FeatureCard
            title="Account and update services"
            description="Remote services provide accounts, entitlement and application updates. Scientific workflow guidance, skills and execution are part of the local application."
          />
          <FeatureCard
            title="Your AI/model provider"
            description="Your configured LLM receives prompts and relevant bounded, non-sensitive scientific results—such as gene lists, statistical tables and report text—to interpret findings and design further local analyses. Raw matrices, full Seurat/H5AD objects, credentials and patient identifiers are not automatically shared."
          />
        </div>
      </Section>
      <Section
        className="tinted"
        title="Make informed choices about shared context."
      >
        <div className="prose">
          <p>
            Review your model provider’s policies and your institution’s
            requirements before sharing sensitive information. Do not include
            identifiable or restricted information in prompts unless you have an
            appropriate basis to do so.
          </p>
          <p>
            This page explains the product’s data-handling architecture. It is
            not a blanket guarantee about every external provider or a complete
            legal privacy policy. Detailed service data disclosures will be
            published with the application release.
          </p>
          <Button href="/contact" secondary>
            Ask about data handling
          </Button>
        </div>
      </Section>
    </>
  );
}
