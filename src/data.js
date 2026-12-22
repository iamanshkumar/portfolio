export const PROFILE = {
  greeting: "Hey there! I am",
  name: "Ansh Kumar",
  headline: "Backend / Full Stack Developer",
  avatar: "/ansh.jpeg",
  bio: "Final-year B.Tech student in Computer Science & Data Science, building backend and full-stack applications with TypeScript, Node.js, Next.js and FastAPI. I solve DSA problems in Java: 700+ on LeetCode, contest rating 1977.",
  education:
    "B.Tech in Computer Science & Data Science, GL Bajaj Institute of Technology, graduating June 2027",
  resumeUrl: "/resume.pdf",
};

export const SKILL_GROUPS = [
  {
    category: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "Python"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "FastAPI", "Prisma"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Docker"],
  },
];

export const PROJECTS = [
  {
    id: "book-my-event",
    title: "BookMyEvent",
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    description:
      "Event booking with role-based access; row-level locking to prevent overbooking.",
    screenshot: "/bookmyevent.jpg",
    liveUrl: "https://events-booking.netxcent.com/",
    sourceUrl: "https://github.com/iamanshkumar/book-my-event",
  },
  {
    id: "mulenet",
    title: "MuleNet",
    tech: ["FastAPI", "Express", "React"],
    description:
      "Team project detecting money-mule networks with graph analysis; I built the frontend and backend.",
    screenshot: "/mulenet.jpg",
    liveUrl: "https://mulenet.vercel.app/",
    sourceUrl: "https://github.com/iamanshkumar/mulenet",
  },
  {
    id: "campus-eye",
    title: "Campus Eye",
    tech: ["MERN"],
    description:
      "Campus placement tracker with role-based access, OTP rate limiting and atomic voting.",
    screenshot: "/campus-eye.jpg",
    liveUrl: "https://campus-eye-eight.vercel.app/",
    sourceUrl: "https://github.com/iamanshkumar/campus-eye",
  },
];

export const SOCIALS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@iamanshkumar",
    url: "https://github.com/iamanshkumar",
    icon: "/github-white.png",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Ansh Kumar",
    url: "https://www.linkedin.com/in/anshkumar46/",
    icon: "/linkedin.png",
    external: true,
  },
  {
    id: "x",
    label: "X",
    handle: "@iamanshkumar",
    url: "https://x.com/iamanshkumar",
    icon: "/x.png",
    external: true,
  },
  {
    id: "resume",
    label: "Resume",
    handle: "Resume",
    url: "/resume.pdf",
    icon: "/resume.png",
    download: true,
    external: false,
  },
  {
    id: "email",
    label: "Email",
    handle: "anshagroia@gmail.com",
    url: "mailto:anshagroia@gmail.com",
    icon: "/mail.png",
    external: false,
  },
];
