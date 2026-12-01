import type { Metadata } from "next";
import { heroContent, techStack, usesContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Uses",
  description: `The languages, frameworks, tools and setup ${heroContent.name} uses to build software.`,
  path: "/uses",
});

export default function UsesPage() {
  const sections = usesContent.filter((s) => s.items.length > 0);
  return (
    <main id="main" data-wide className="wrap flex-1 pt-12">
      <JsonLd data={breadcrumbs([{ name: "Uses", path: "/uses" }])} />
      <article>
        <h1 className="page-title">Uses</h1>
        <div className="prose mt-8">
          <p>What I build with day to day.</p>

          <h2 id="stack">Stack</h2>
          <ul>
            {techStack.map((category) => (
              <li key={category.name}>
                <strong>{category.name}:</strong> {category.skills.map((s) => s.name).join(", ")}
              </li>
            ))}
          </ul>

          {sections.map((section) => (
            <section key={section.name}>
              <h2>{section.name}</h2>
              <ul>
                {section.items.map((item) => (
                  <li key={item.name}>
                    {item.name}
                    {item.note ? <span className="muted"> — {item.note}</span> : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
