/**
 * Central site content — edit everything here.
 * All sections read from this module so copy changes never touch components.
 */

export const site = {
  name: "Shehroz Khan",
  firstName: "Shehroz",
  lastName: "Khan",
  roleLine: "Full Stack Developer, evolved into an AI-Native Builder.",
  intro:
    "I started as a Full Stack Developer. Today I architect with AI: pairing deep engineering fundamentals with AI coding and prompt engineering to deliver websites, web applications, and CRM platforms with cinematic interfaces and production-grade foundations.",
  email: "ruknuhuf@gmail.com",
  phoneDisplay: "+92 306 1614766",
  whatsappUrl:
    "https://wa.me/923061614766?text=Hi%20Shehroz%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  availability: "Available for new projects · Remote worldwide",
} as const;

export const roles = [
  "Full Stack Developer",
  "CRM Developer",
  "3D Website Developer",
  "AI Vibecoder",
  "LLM / AI Engineer",
] as const;

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "Evolution" },
  { id: "services", label: "Services" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "certification", label: "Credential" },
  { id: "contact", label: "Contact" },
];

export const certification = {
  title: "Smart Professional",
  subtitle: "Web Application Development with Python",
  year: "2021",
  issuer: "Smart Professional Certification",
} as const;
