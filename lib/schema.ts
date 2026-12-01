import { aboutContent, avatar, education, experience, heroContent, siteConfig, socialLinks, type Project } from "@/lib/data";
import { BIO, ROLE, SITE_NAME } from "@/lib/seo";

const CONTEXT = "https://schema.org";

/** Stable ids so every page can point at the same person and site instead of redefining them. */
export const PERSON_ID = `${siteConfig.url}/#person`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

const personRef = { "@id": PERSON_ID };
const abs = (path: string) => `${siteConfig.url}${path}`;

/** Current employer (an experience entry ending "Present") and schools, when there are any. */
function worksForAndAlumni() {
  const org = (name: string, url?: string) => ({ "@type": "Organization", name, ...(url ? { url } : {}) });
  const current = experience.filter((e) => e.end === "Present");
  return {
    ...(current.length ? { worksFor: current.map((e) => org(e.organization, e.url)) } : {}),
    ...(education.length ? { alumniOf: education.map((e) => org(e.organization, e.url)) } : {}),
  };
}

/** The person and the site, defined once in the root layout. */
export function siteGraph() {
  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: heroContent.name,
        url: siteConfig.url,
        jobTitle: ROLE,
        description: BIO,
        email: `mailto:${heroContent.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
        knowsAbout: aboutContent.expertise,
        ...(avatar ? { image: abs(avatar.src) } : {}),
        ...worksForAndAlumni(),
        sameAs: socialLinks.filter((l) => l.icon !== "Mail").map((l) => l.url),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: siteConfig.url,
        name: SITE_NAME,
        inLanguage: "en",
        publisher: personRef,
      },
    ],
  };
}

/** Marks the home page as the profile page of the person defined in the root layout. */
export function profilePage() {
  return {
    "@context": CONTEXT,
    "@type": "ProfilePage",
    "@id": abs("/#profile"),
    url: siteConfig.url,
    name: heroContent.name,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personRef,
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** Breadcrumb trail; "Home" is added in front. */
export function breadcrumbs(trail: Crumb[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path === "/" ? "" : c.path) || siteConfig.url,
    })),
  };
}

export function softwareSourceCode(project: Project) {
  return {
    "@context": CONTEXT,
    "@type": "SoftwareSourceCode",
    "@id": abs(`/projects/${project.id}#code`),
    name: project.title,
    description: project.description,
    url: abs(`/projects/${project.id}`),
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    ...(project.deployedUrl ? { sameAs: project.deployedUrl } : {}),
    keywords: project.techStack.join(", "),
    author: personRef,
    isPartOf: { "@id": WEBSITE_ID },
  };
}

/** The running app, for projects that are deployed. Returns null when there is no live url. */
export function softwareApplication(project: Project) {
  if (!project.deployedUrl) return null;
  return {
    "@context": CONTEXT,
    "@type": "SoftwareApplication",
    "@id": abs(`/projects/${project.id}#app`),
    name: project.title,
    description: project.description,
    url: project.deployedUrl,
    mainEntityOfPage: abs(`/projects/${project.id}`),
    ...(project.image ? { image: abs(project.image) } : {}),
    applicationCategory: "WebApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: personRef,
  };
}

/** Marks /contact as the contact page for the person defined in the root layout. */
export function contactPage() {
  return {
    "@context": CONTEXT,
    "@type": "ContactPage",
    "@id": abs("/contact#page"),
    url: abs("/contact"),
    name: `Contact ${heroContent.name}`,
    isPartOf: { "@id": WEBSITE_ID },
    about: personRef,
  };
}

export interface PostForSchema {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
}

export function blogPosting(post: PostForSchema) {
  const url = abs(`/blog/${post.slug}`);
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "en",
    keywords: post.tags.join(", "),
    image: `${url}/opengraph-image`,
    author: personRef,
    publisher: personRef,
    isPartOf: { "@id": WEBSITE_ID },
  };
}
