/**
 * Live projects. Descriptions are honest, one-to-two-line summaries of what
 * each site visibly offers — no invented metrics, clients or testimonials.
 * Swap `image` imports with fresh screenshots to update previews.
 */

import bizzlaunch360 from "../assets/projects/bizzlaunch360.jpg";
import bizzlaunch360Uk from "../assets/projects/bizzlaunch360-uk.jpg";
import globaltech from "../assets/projects/globaltech.jpg";
import homesvector from "../assets/projects/homesvector.jpg";

export interface Project {
  id: string;
  title: string;
  domain: string;
  url: string;
  description: string;
  tags: string[];
  image: string;
  accent: string;
}

export const projects: Project[] = [
  {
    id: "bizzlaunch360",
    title: "BizzLaunch360",
    domain: "bizzlaunch360.com",
    url: "https://bizzlaunch360.com",
    description:
      "A business launch platform presenting services, packages and onboarding in a polished, conversion-focused interface.",
    tags: ["Web Development", "UI Design", "Business Platform"],
    image: bizzlaunch360,
    accent: "#22D3EE",
  },
  {
    id: "bizzlaunch360-uk",
    title: "BizzLaunch360 UK",
    domain: "bizzlaunch360.co.uk",
    url: "https://bizzlaunch360.co.uk",
    description:
      "The UK edition of the BizzLaunch360 platform — localised content and structure for the British market.",
    tags: ["Web Development", "Localisation", "Marketing Site"],
    image: bizzlaunch360Uk,
    accent: "#34D399",
  },
  {
    id: "globaltech",
    title: "Global Tech Services LLC",
    domain: "globaltechservicesllc.com",
    url: "https://globaltechservicesllc.com",
    description:
      "Corporate technology services site with service listings, company information and contact pathways.",
    tags: ["Corporate Site", "Web Development", "UI Design"],
    image: globaltech,
    accent: "#8B5CF6",
  },
  {
    id: "homesvector",
    title: "HomesVector",
    domain: "homesvector.com",
    url: "https://homesvector.com",
    description:
      "A property-focused website presenting homes and listings with a clean, visual browsing experience.",
    tags: ["Real Estate", "Web Development", "Listing Platform"],
    image: homesvector,
    accent: "#FBBF24",
  },
];
