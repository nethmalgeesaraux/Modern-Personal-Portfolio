// Single source of truth for all editable portfolio content.
// Only verified information belongs here: no invented dates, metrics, repo links or achievements.

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPhp,
  SiLaravel,
  SiPython,
  SiDjango,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiGit,
  SiGithub,
  SiDocker,
  SiIntellijidea,
  SiPostman,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { TbBrandReactNative } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export const profile = {
  name: "Nethmal Geesara",
  shortName: "NETHMAL GEESARA",
  titles: ["Software Engineer", "Full Stack Developer", "Web Developer"],
  headline: "Building Modern Digital Experiences Through Code & Creativity.",
  heroIntro:
    "Building modern digital experiences through innovative technology, clean code, and creative problem-solving.",
  aboutIntro:
    "I'm a passionate software developer interested in building scalable applications and solving real-world problems. I enjoy turning ideas into clean, responsive interfaces backed by solid full-stack systems.",
  location: "Sri Lanka, Anuradhapura, Kahatagasdigiliya",
  email: "nethmalgeesara098@gmail.com",
  phones: ["+94 76 8692919", "+94 70 4201344"],
  // Existing CV link carried over from the previous site.
  resumeUrl:
    "https://docs.google.com/document/d/18qrHKdCaifQXWYCwXfSct46aePNbAO6KwJa8crmQbHg/edit?tab=t.pd7jt2yz4woz",
  profileImage: "/profile/profile.png",
};

export const socials = {
  github: {
    label: "GitHub",
    handle: "nethmalgeesaraux",
    url: "https://github.com/nethmalgeesaraux",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "nethmal-geesara-473962351",
    url: "https://www.linkedin.com/in/nethmal-geesara-473962351/",
  },
  instagram: {
    label: "Instagram",
    handle: "nethmalg",
    url: "https://www.instagram.com/nethmalg/",
  },
  facebook: {
    label: "Facebook",
    handle: "Nethmal Geesara",
    url: "https://www.facebook.com/share/r/1EfzPyp3uy/?mibextid=wwXIfr",
  },
};

export const navItems = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Beyond Code", id: "beyond-code" },
  { name: "Contact", id: "contact" },
];

export const aboutPillars = [
  {
    title: "Full-Stack Systems",
    desc: "Building web applications that connect polished interfaces with APIs, databases and deployment.",
  },
  {
    title: "Real-World Problem Solving",
    desc: "Focusing on practical solutions that are scalable, maintainable and easy for people to use.",
  },
  {
    title: "Responsive Interfaces",
    desc: "Crafting layouts that work across desktop, tablet and mobile with attention to detail.",
  },
  {
    title: "Continuous Learning",
    desc: "Always exploring new tools and frameworks to stay sharp in a fast-moving industry.",
  },
];

export const experience = [
  {
    role: "Intern Full Stack Developer",
    company: "SYIGEN",
    duration: "Six-month internship",
    type: "Internship",
    points: [
      "Developed full-stack applications end to end.",
      "Built user interfaces with React and Next.js using TypeScript.",
      "Integrated Supabase for database and authentication workflows.",
      "Integrated REST APIs and handled data flow between the front end and back end.",
      "Developed responsive UI components for desktop and mobile screens.",
      "Handled deployment and hosting of applications.",
      "Collaborated with the team on planning, reviews and delivery.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Supabase", "REST APIs"],
  },
];

export const education = [
  {
    degree: "Higher Diploma in Computer Engineering Technology",
    institution: "Institute of Computer Engineering Technology (iCET)",
    duration: "2025 – 2026",
    desc: "Specializing in software engineering, Java development, web technologies, databases and system design, with hands-on practical projects.",
  },
];

// Skills use official brand logos where available.
export const skillCategories = ["All", "Frontend", "Backend", "Database", "Tools"];

export const skills = [
  { name: "HTML5", category: "Frontend", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", category: "Frontend", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", category: "Frontend", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", category: "Frontend", icon: SiTypescript, color: "#3178C6" },
  { name: "React", category: "Frontend", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", category: "Frontend", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Angular", category: "Frontend", icon: SiAngular, color: "#DD0031" },
  { name: "Tailwind CSS", category: "Frontend", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "React Native", category: "Frontend", icon: TbBrandReactNative, color: "#61DAFB" },

  { name: "Node.js", category: "Backend", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", category: "Backend", icon: SiExpress, color: "#FFFFFF" },
  { name: "Java", category: "Backend", icon: DiJava, color: "#E76F00" },
  { name: "Spring Boot", category: "Backend", icon: SiSpringboot, color: "#6DB33F" },
  { name: "PHP", category: "Backend", icon: SiPhp, color: "#777BB4" },
  { name: "Laravel", category: "Backend", icon: SiLaravel, color: "#FF2D20" },
  { name: "Python", category: "Backend", icon: SiPython, color: "#3776AB" },
  { name: "Django", category: "Backend", icon: SiDjango, color: "#44B78B" },

  { name: "MySQL", category: "Database", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", category: "Database", icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", category: "Database", icon: SiMongodb, color: "#47A248" },
  { name: "Supabase", category: "Database", icon: SiSupabase, color: "#3ECF8E" },

  { name: "Git", category: "Tools", icon: SiGit, color: "#F05032" },
  { name: "GitHub", category: "Tools", icon: SiGithub, color: "#FFFFFF" },
  { name: "Docker", category: "Tools", icon: SiDocker, color: "#2496ED" },
  { name: "VS Code", category: "Tools", icon: VscVscode, color: "#007ACC" },
  { name: "IntelliJ IDEA", category: "Tools", icon: SiIntellijidea, color: "#FE315D" },
  { name: "Postman", category: "Tools", icon: SiPostman, color: "#FF6C37" },
];

// Projects are the verified ones from the existing portfolio. Empty links are omitted in the UI.
export const projects = [
  {
    id: 1,
    title: "Food Delivery Web",
    description:
      "A responsive food delivery web application with real-time order flow.",
    image: "/projects/project1.png",
    tags: ["React", "Node.js", "Vite", "MongoDB"],
    demoUrl: "",
    githubUrl: "https://github.com/nethmalgeesaraux/Food-Delivery-App",
  },
  {
    id: 2,
    title: "DropZone File Upload",
    description:
      "A file upload web application with drag and drop functionality.",
    image: "/projects/project8.png",
    tags: ["React", "Node.js", "Vite", "MongoDB"],
    demoUrl: "",
    githubUrl:
      "https://github.com/nethmalgeesaraux/File-Sharing-App-Full-Stack-Project-Frontend-",
  },
  {
    id: 3,
    title: "Movie-App",
    description:
      "A movie browsing app that fetches API data and displays trending films.",
    image: "/projects/project3.png",
    tags: ["HTML", "API", "JavaScript", "CSS"],
    demoUrl: "https://nethmalgeesaraux.github.io/Movie-app-2/",
    githubUrl: "https://github.com/nethmalgeesaraux/Movie-app-2",
  },
  {
    id: 4,
    title: "Pets-Store",
    description: "A modern, simple neumorphic-styled pet store design.",
    image: "/projects/project9.png",
    tags: ["React", "Tailwind CSS", "Vite"],
    demoUrl: "",
    githubUrl: "https://github.com/nethmalgeesaraux/Tail-Wag-My_pet_Site-",
  },
  {
    id: 5,
    title: "Flight Booking Landing Page",
    description:
      "A modern, simple neumorphic-styled flight booking landing page design.",
    image: "/projects/project5.png",
    tags: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://nethmalgeesaraux.github.io/Flight-Booking-Landing-Page/",
    githubUrl:
      "https://github.com/nethmalgeesaraux/Flight-Booking-Landing-Page",
  },
  {
    id: 6,
    title: "Video Calling Interview",
    description:
      "A live interview prep app that helps you practice and prepare for interviews.",
    image: "/projects/project7.png",
    tags: ["Next.js", "Tailwind CSS", "Vite", "Clerk"],
    demoUrl: "",
    githubUrl: "https://github.com/nethmalgeesaraux/Video-Calling-Interview",
  },
];

export const certificates = [
  {
    id: 1,
    title: "Software Design: From Requirements to Release",
    issuer: "LinkedIn Learning",
    issueDate: "2025-11-27",
    category: "Software Engineering",
    skills: ["Software Design", "Software Development Life Cycle (SDLC)"],
    credentialId: "ca2b1a842799cfea974303d848f21575b41285eb8a6db53552bd798e9ae75ff4",
    verifyUrl: "",
    description: "Course completed on LinkedIn Learning covering requirements, design and the software release lifecycle.",
    image: "/Certificates/1.png",
    fileUrl: "/Certificates/1.pdf",
  },
  {
    id: 2,
    title: "Spring 6: Spring Security",
    issuer: "LinkedIn Learning",
    issueDate: "2025-12-19",
    category: "Programming",
    skills: ["Spring Security", "Spring Boot"],
    credentialId: "ea0e85d0296dc5c66a873ff679782a2f87a19d5e516b824e7f1992f967965b3f",
    verifyUrl: "",
    description: "Course completed on LinkedIn Learning on securing Spring applications with Spring Security and Spring Boot.",
    image: "/Certificates/2.png",
    fileUrl: "/Certificates/2.pdf",
  },
  {
    id: 3,
    title: "AI for Business Professionals",
    issuer: "HP LIFE (HP Foundation)",
    issueDate: "2026-02-24",
    category: "Other",
    skills: [],
    credentialId: "ef1cbbae-ac6f-4579-a9dd-030903b57d10",
    verifyUrl: "",
    description: "HP LIFE online course on AI’s role in business, effective prompting, ethical use and professional growth.",
    image: "/Certificates/3.png",
    fileUrl: "",
  },
];
