export type Reflection = {
  slug: string;
  title: string;
  date: string;
  preview: string;
  body: string;
};

export type Book = {
  title: string;
  author: string;
  year: number;
  rating: number;
  genre: string;
  color: string;
  note: string;
};

export type Achievement = {
  title: string;
  description: string;
  date: string;
  category: string;
  featured?: boolean;
};

export const reflections: Reflection[] = [
  {
    slug: "why-i-built-this",
    title: "Why I built this",
    date: "Jun 2026",
    preview:
      "I wanted a place that actually shows who I am — not a polished LinkedIn, not a curated Instagram. Just a real space.",
    body: `I wanted a place that actually shows who I am — not a polished LinkedIn, not a curated Instagram. Just a real space.

Most personal websites feel like resumes. You see a list of skills, maybe a few projects, and a contact form. Clean, professional, hollow.

I wanted something different. A place where I could put my actual thoughts, share the books that changed how I think, document what I've achieved — not to impress anyone, but as a record for myself and for whoever finds it interesting enough to read.

There is something valuable about building in public, even on a small scale. It forces clarity. You can't write vague thoughts when you know someone else might read them.

So this is it. My corner of the internet. Still rough, still filling up. But real.`,
  },
  {
    slug: "on-building-things",
    title: "On building things",
    date: "May 2026",
    preview:
      "Building something — anything — teaches you more about your own thinking than most other activities.",
    body: `Building something — anything — teaches you more about your own thinking than most other activities.

When you have to make a decision in code, you can't be vague. You have to commit. Either the button is blue or it isn't. Either you cache this request or you don't. That specificity bleeds into how you think about everything else.

I've noticed that people who build things regularly tend to have cleaner mental models. They're used to debugging: assuming something is broken, finding out why, fixing it. They apply that same process to arguments, to plans, to systems.

The other thing building teaches you is humility. You think you understand something, you try to implement it, and suddenly you realize you didn't understand it at all. This happens constantly. It's actually one of the best parts.

If you want to understand something — really understand it — try to build it.`,
  },
  {
    slug: "slow-mornings",
    title: "Slow mornings",
    date: "Apr 2026",
    preview:
      "I started protecting my mornings about six months ago. No phone, no notifications, no obligations for the first hour.",
    body: `I started protecting my mornings about six months ago. No phone, no notifications, no obligations for the first hour.

It sounds like a cliché productivity hack. But it's not really about productivity. It's about starting the day on your own terms.

When the first thing you do is check your phone, you're immediately reacting. Someone else's news, someone else's message, someone else's reality. Your mind picks up whatever frequency it lands on first.

A slow morning is just an hour where you get to decide what your mind does first. Read, walk, sit with coffee, write a few sentences. Anything that comes from inside rather than outside.

The days still get chaotic. But they start from a better place.`,
  },
];

export const books: Book[] = [
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    year: 2024,
    rating: 5,
    genre: "Psychology",
    color: "#2d5be3",
    note: "Changed how I think about thinking itself. The distinction between System 1 and System 2 is something I still use daily.",
  },
  {
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    year: 2024,
    rating: 5,
    genre: "Philosophy",
    color: "#b45309",
    note: "Dense with ideas. I've reread sections of this more than any other book.",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2023,
    rating: 4,
    genre: "Self-improvement",
    color: "#059669",
    note: "Practical and well-structured. The identity-based habits framing is genuinely useful.",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    year: 2023,
    rating: 4,
    genre: "Productivity",
    color: "#7c3aed",
    note: "Made me take focus seriously. I restructured my work schedule after reading this.",
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    year: 2023,
    rating: 5,
    genre: "Business",
    color: "#dc2626",
    note: "Contrarian and sharp. The core argument about competition vs. monopoly is something I keep coming back to.",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    year: 2023,
    rating: 4,
    genre: "Finance",
    color: "#0891b2",
    note: "The best finance book I've read because it barely talks about finance. It's really about behavior.",
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    year: 2022,
    rating: 5,
    genre: "Philosophy",
    color: "#525252",
    note: "Written for himself, not for an audience. That's why it hits differently than most philosophy.",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2022,
    rating: 4,
    genre: "Engineering",
    color: "#15803d",
    note: "Some parts are dated but the core principles hold. Naming things well is genuinely hard and important.",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Built Diana — a personal AI companion",
    description:
      "Designed and built a custom AI chatbot with a persistent persona, long-term memory, and Telegram integration. Fully self-hosted and deployed.",
    date: "2026",
    category: "Engineering",
    featured: true,
  },
  {
    title: "Launched events community platform",
    description:
      "Built both the frontend and backend of a community platform for local event discovery. Shipped from zero to live with real users.",
    date: "2025",
    category: "Product",
    featured: true,
  },
  {
    title: "Learned to ship full-stack products solo",
    description:
      "Went from knowing basic web dev to building and deploying complete products — backend APIs, databases, frontends — independently.",
    date: "2024",
    category: "Engineering",
  },
  {
    title: "Read 20+ books in a year",
    description:
      "Built a consistent reading habit and read over 20 books across philosophy, psychology, engineering, and business.",
    date: "2024",
    category: "Personal",
  },
  {
    title: "Built first real web project",
    description:
      "Shipped the first project that real users actually used. Ugly, slow, but working. It counted.",
    date: "2023",
    category: "Engineering",
  },
];
