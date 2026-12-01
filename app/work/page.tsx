import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { education, experience, hasWorkHistory, heroContent, resume } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { Timeline } from "@/components/ui/Timeline";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: `Work history and education of ${heroContent.name}, a software engineer in ${heroContent.location}.`,
  path: "/work",
});

/** Work history and education. Returns the 404 page until lib/data.ts has entries. */
export default function WorkPage() {
  if (!hasWorkHistory) notFound();

  return (
    <main id="main" className="wrap flex-1 pt-12">
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }])} />
      <header>
        <h1 className="page-title">Work</h1>
        <p className="muted mt-3">
          Where I have worked and studied.{" "}
          {resume && (
            <>
              The same in one page: <a href={resume.url}>résumé (PDF)</a>, updated {resume.updated}.
            </>
          )}
        </p>
      </header>

      {experience.length > 0 && (
        <section aria-labelledby="experience" className="mt-12">
          <h2 id="experience" className="label mb-6">
            Experience
          </h2>
          <Timeline entries={experience} />
        </section>
      )}

      {education.length > 0 && (
        <section aria-labelledby="education" className="mt-12">
          <h2 id="education" className="label mb-6">
            Education
          </h2>
          <Timeline entries={education} />
        </section>
      )}
    </main>
  );
}
