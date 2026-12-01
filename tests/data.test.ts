import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  hasWorkHistory,
  heroContent,
  mainNav,
  navItems,
  nowContent,
  otherProjects,
  projectStatusLabel,
  projectStatusText,
  projects,
  resume,
  siteConfig,
  socialLinks,
  techStack,
} from "@/lib/data";

const root = process.cwd();

describe("projects", () => {
  it("have unique ids and complete content", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    for (const p of projects) {
      expect(p.id, p.id).toMatch(/^[a-z0-9-]+$/);
      expect(p.title.length, p.id).toBeGreaterThan(0);
      expect(p.description.length, p.id).toBeGreaterThan(0);
      expect(p.longDescription.length, p.id).toBeGreaterThan(p.description.length);
      expect(p.features.length, p.id).toBeGreaterThan(0);
      expect(p.proof.length, p.id).toBeGreaterThan(0);
      expect(p.techStack.length, p.id).toBeGreaterThan(0);
      expect(["ai", "web", "mobile"], p.id).toContain(p.category);
    }
  });

  it("link to real https URLs", () => {
    for (const p of projects) {
      for (const url of [p.deployedUrl, p.githubUrl].filter(Boolean) as string[]) {
        expect(new URL(url).protocol, `${p.id} ${url}`).toBe("https:");
      }
    }
  });

  it("only reference preview images that exist", () => {
    for (const p of projects) {
      if (p.image) expect(fs.existsSync(path.join(root, "public", p.image)), `${p.id}: ${p.image}`).toBe(true);
    }
  });
});

describe("site configuration", () => {
  it("uses https for the site and every profile link", () => {
    expect(new URL(siteConfig.url).protocol).toBe("https:");
    for (const link of socialLinks) {
      const url = new URL(link.url);
      expect(["https:", "mailto:"], link.name).toContain(url.protocol);
    }
  });

  it("lists the same email address everywhere", () => {
    const mail = socialLinks.find((l) => l.icon === "Mail");
    expect(mail?.url).toBe(`mailto:${heroContent.email}`);
  });

  it("has a nav item for each page or file that exists", () => {
    for (const item of mainNav()) {
      expect(item.href.startsWith("/"), item.label).toBe(true);
      const target = /\.\w+$/.test(item.href)
        ? path.join(root, "public", item.href)
        : path.join(root, "app", item.href, "page.tsx");
      expect(fs.existsSync(target), target).toBe(true);
    }
  });

  it("links Work and Resume only when they have content", () => {
    const hrefs = mainNav().map((i) => i.href);
    expect(hrefs.includes("/work")).toBe(hasWorkHistory);
    expect(hrefs.some((h) => h.endsWith(".pdf"))).toBe(resume !== null);
    for (const item of navItems) expect(hrefs).toContain(item.href);
  });

  it("has a non-empty tech stack with no duplicate skills", () => {
    const all = techStack.flatMap((c) => c.skills.map((s) => s.name));
    expect(all.length).toBeGreaterThan(0);
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("project status", () => {
  it("every project has a known status", () => {
    for (const p of projects) expect(Object.keys(projectStatusLabel), p.id).toContain(p.status);
  });

  it("lists status, open source and ship date in order", () => {
    expect(projectStatusText({ status: "live", githubUrl: "https://github.com/x/y", shipped: "May 2025" })).toBe(
      "Live · Open source · Shipped May 2025"
    );
    expect(projectStatusText({ status: "paused" })).toBe("Paused");
  });

  it("other projects have a title and description, and https links", () => {
    for (const p of otherProjects) {
      expect(p.title.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
      if (p.url) expect(new URL(p.url).protocol).toBe("https:");
    }
  });
});

describe("now", () => {
  it("only mentions projects that exist", () => {
    const ids = new Set(projects.map((p) => p.id));
    for (const item of [nowContent.current, ...nowContent.previous]) {
      expect(ids.has(item.id), item.id).toBe(true);
    }
  });
});
