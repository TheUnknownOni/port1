/**
 * Tech stack arsenal.
 * `slug` resolves to an official Simple Icons CDN asset (crisp, brand-accurate).
 * Items without a slug render as typographic glass tiles — never low-quality substitutes.
 */

export interface TechItem {
  name: string;
  slug?: string;
  color?: string;
}

export interface TechCategory {
  id: string;
  title: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    id: "languages",
    title: "Languages & Core",
    items: [
      { name: "HTML", slug: "html5", color: "E34F26" },
      { name: "CSS", slug: "css3", color: "1572B6" },
      { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
      { name: "TypeScript", slug: "typescript", color: "3178C6" },
      { name: "Python", slug: "python", color: "3776AB" },
      { name: "PHP", slug: "php", color: "777BB4" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    items: [
      { name: "React", slug: "react", color: "61DAFB" },
      { name: "Angular", slug: "angular", color: "DD0031" },
      { name: "Vue", slug: "vuedotjs", color: "4FC08D" },
      { name: "Svelte", slug: "svelte", color: "FF3E00" },
      { name: "Next.js", slug: "nextdotjs", color: "EAF2FF" },
      { name: "Node.js", slug: "nodedotjs", color: "339933" },
      { name: "Bootstrap", slug: "bootstrap", color: "7952B3" },
      { name: "Vite", slug: "vite", color: "646CFF" },
    ],
  },
  {
    id: "motion",
    title: "Motion, 3D & UI",
    items: [
      { name: "Three.js", slug: "threejs", color: "EAF2FF" },
      { name: "GSAP", slug: "gsap", color: "88CE02" },
      { name: "Anime.js" },
      { name: "Lenis" },
      { name: "Framer Motion", slug: "framer", color: "EAF2FF" },
      { name: "Lucide" },
    ],
  },
  {
    id: "tooling",
    title: "Tooling & Quality",
    items: [{ name: "ESLint", slug: "eslint", color: "4B32C3" }],
  },
  {
    id: "databases",
    title: "Databases & ORM",
    items: [
      { name: "PostgreSQL", slug: "postgresql", color: "336791" },
      { name: "MySQL", slug: "mysql", color: "4479A1" },
      { name: "Neon DB" },
      { name: "Supabase", slug: "supabase", color: "3ECF8E" },
      { name: "Drizzle ORM" },
    ],
  },
  {
    id: "cms",
    title: "CMS & Site Builders",
    items: [
      { name: "WordPress", slug: "wordpress", color: "21759B" },
      { name: "Wix", slug: "wix", color: "EAF2FF" },
    ],
  },
  {
    id: "hosting",
    title: "Hosting & Deployment",
    items: [
      { name: "Vercel", slug: "vercel", color: "EAF2FF" },
      { name: "Netlify", slug: "netlify", color: "00C7B7" },
      { name: "Coolify" },
      { name: "Hostinger" },
      { name: "GoDaddy" },
    ],
  },
];
