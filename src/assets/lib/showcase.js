// Showcase content for Featured Work and Beyond Code.
// Verified repo projects are reused from lib/data.js. Anything without a verified asset or link is left empty.

import { Rocket, Users, Camera, Gamepad2, BookOpen, Plane, Music, Heart } from "lucide-react";
import { SiReact, SiLaravel, SiMysql, SiTailwindcss, SiNodedotjs, SiMongodb, SiNextdotjs, SiTypescript, SiVite, SiJavascript } from "react-icons/si";
import { projects as repoProjects } from "./data";

// Brand logo lookup for project tech stacks.
export const techLogos = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  Laravel: { icon: SiLaravel, color: "#FF2D20" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  Tailwind: { icon: SiTailwindcss, color: "#06B6D4" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  Vite: { icon: SiVite, color: "#A855F7" },
};

const repo = (id) => repoProjects.find((p) => p.id === id);

// Six featured projects, in the order requested.
// `pending: true` marks projects with no verified repo, live URL or screenshot yet.
export const featuredProjects = [
  {
    key: "food",
    title: "Food Delivery App",
    description: repo(1).description,
    image: "/projects/food-delivery-preview.webp", concept: true,
    tags: repo(1).tags,
    githubUrl: repo(1).githubUrl,
    demoUrl: repo(1).demoUrl,
  },
  {
    key: "beeta",
    title: "BEETA FASHION",
    description: "E-commerce platform for modern fashion with a seamless shopping experience.",
    image: "/projects/beeta-fashion-preview.webp", concept: true,
    tags: ["React", "Laravel", "MySQL", "Tailwind"],
    githubUrl: "",
    demoUrl: "",
    pending: true,
  },
  {
    key: "movie",
    title: "Movie-App",
    description: repo(3).description,
    image: "/projects/movie-app-preview.webp", concept: true,
    tags: repo(3).tags,
    githubUrl: repo(3).githubUrl,
    demoUrl: repo(3).demoUrl,
  },
  {
    key: "pahanmi",
    title: "Pahanmi Hire",
    description: "",
    image: "/projects/pahanmi-hire-preview.webp", concept: true,
    tags: [],
    githubUrl: "",
    demoUrl: "",
    pending: true,
  },
  {
    key: "stockflow",
    title: "StockFlow AI",
    description: "",
    image: "/projects/stockflow-ai-preview.webp", concept: true,
    tags: [],
    githubUrl: "",
    demoUrl: "",
    pending: true,
  },
  {
    key: "nova",
    title: "Nova WhatsApp Manager",
    description: "",
    image: "/projects/nova-whatsapp-manager-preview.webp", concept: true,
    tags: [],
    githubUrl: "",
    demoUrl: "",
    pending: true,
  },
];

// Verified repo projects not shown in the featured six.
export const moreProjects = repoProjects.filter((p) => p.id !== 1 && p.id !== 3);

export const beyondCategories = [
  {
    key: "learning",
    title: "Learning & New Technologies",
    description: "Exploring new tools and frameworks, and turning what I learn into small builds.",
    icon: Rocket,
    visual: "grid",
  },
  {
    key: "community",
    title: "Developer Community",
    description: "Learning alongside other developers and sharing ideas about how software gets built.",
    icon: Users,
    visual: "rings",
  },
  {
    key: "photo",
    title: "Photography & Creativity",
    description: "Looking at light, composition and detail, and bringing that eye into my interface design.",
    icon: Camera,
    visual: "dots",
  },
  {
    key: "gaming",
    title: "Gaming & Entertainment",
    description: "Games and stories that spark ideas about interaction, motion and how people experience software.",
    icon: Gamepad2,
    visual: "waves",
  },
  {
    key: "reading",
    title: "Reading & Self Development",
    description: "Books and long-form reading that keep me focused, curious and thinking beyond the screen.",
    icon: BookOpen,
    visual: "lines",
  },
  {
    key: "travel",
    title: "Travel & Exploring Sri Lanka",
    description: "Discovering the landscapes, history and places across Sri Lanka.",
    icon: Plane,
    visual: "rings",
  },
  {
    key: "music",
    title: "Music & Good Vibes",
    description: "Music that keeps the energy up during long build sessions and quiet evenings.",
    icon: Music,
    visual: "waves",
  },
  {
    key: "family",
    title: "Family & Friends",
    description: "The people who keep me grounded, encouraged and balanced outside of work.",
    icon: Heart,
    visual: "dots",
  },
];
