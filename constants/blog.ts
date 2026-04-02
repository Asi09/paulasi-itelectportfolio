export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string[];
  date: string;
  author: string;
};

export type BlogCategory = {
  slug: string;
  name: string;
  parent?: string; // for nested categories e.g. "tech" -> "react"
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "frontend", name: "Frontend" },
  { slug: "design", name: "Design" },
  { slug: "career", name: "Career" },
  { slug: "react", name: "React", parent: "frontend" },
  { slug: "nextjs", name: "Next.js", parent: "frontend" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "building-a-portfolio-with-nextjs",
    title: "Building My Portfolio with Next.js",
    excerpt: "Why I chose Next.js for a fast, clean, and scalable personal portfolio website.",
    content: "I built this portfolio with Next.js because it gives me a strong balance between developer experience and performance. The App Router keeps the project organized, reusable components help me move faster, and file-based routing makes the structure easy to maintain. For a portfolio, that matters because I want the site to feel polished while still being simple to update as I add more projects over time.",
    category: ["frontend", "nextjs"],
    date: "2026-03-12",
    author: "Paul Asi Espinosa",
  },
  {
    id: "2",
    slug: "creating-reusable-react-components",
    title: "Creating Reusable React Components",
    excerpt: "How I design flexible UI pieces that can be reused across projects without becoming messy.",
    content: "Reusable components are one of the biggest reasons I enjoy working with React. Instead of repeating layout patterns, I break sections into smaller pieces that are easier to test, style, and improve. My goal is always to keep components readable and practical, so they solve real UI problems without becoming too abstract too early.",
    category: ["frontend", "react"],
    date: "2026-03-16",
    author: "Paul Asi Espinosa",
  },
  {
    id: "3",
    slug: "designing-clean-user-interfaces",
    title: "Designing Clean User Interfaces",
    excerpt: "A few simple design habits that help me make interfaces feel more modern and easier to use.",
    content: "When I design an interface, I focus on spacing, contrast, and hierarchy before anything else. Good UI does not need to be crowded with effects to feel professional. Clear typography, consistent color usage, and thoughtful section spacing can make a huge difference in how a website feels to the user.",
    category: ["design"],
    date: "2026-03-20",
    author: "Paul Asi Espinosa",
  },
  {
    id: "4",
    slug: "what-im-learning-as-a-frontend-developer",
    title: "What I'm Learning as a Frontend Developer",
    excerpt: "A quick look at the skills, tools, and habits I am currently improving in my developer journey.",
    content: "Frontend development keeps changing, so I try to keep learning through projects instead of only tutorials. Right now I am focused on improving my work with React, Next.js, responsive layouts, and cleaner code structure. Every project teaches me something new, and I use that feedback to build better interfaces each time.",
    category: ["career", "frontend"],
    date: "2026-03-24",
    author: "Paul Asi Espinosa",
  },
  {
    id: "5",
    slug: "why-responsive-design-still-matters",
    title: "Why Responsive Design Still Matters",
    excerpt: "Responsive design is more than shrinking layouts. It is about giving every user a smooth experience on any screen.",
    content: "A responsive site should feel natural whether it is opened on a phone, tablet, or desktop. I pay attention to spacing, text sizes, image behavior, and component stacking so the layout stays usable at every breakpoint. That extra care improves both the appearance of the site and the experience people have while navigating it.",
    category: ["design", "frontend"],
    date: "2026-03-28",
    author: "Paul Asi Espinosa",
  },
];
