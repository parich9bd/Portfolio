export interface Project {
  title: string;
  category: string;
  description: string;
  stack: string[];
  live?: string;
  source?: string;
  publicSource?: string;
  hue: number;
  image?: string;
  video?: string;
  poster?: string;
  posterFit?: "contain" | "cover";
  videoFit?: "contain" | "cover";
  autoPlay?: boolean;
  caseStudy?: {
    problem: string;
    approach: string;
    implementation: string;
    results: string;
  };
}

export const projects: Project[] = [
  {
    title: "Shappet",
    category: "Full-Stack E-Commerce",
    description:
      "A full-stack pet shop platform featuring product discovery, search, wishlists, shopping cart, checkout UI, order tracking, and an admin dashboard. Built with Next.js, Express.js, and MariaDB.",
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MariaDB",
      "JWT",
    ],
    hue: 160,
    image: "/images/shappet.webp",
    video: "/videos/shappet.mp4",
    caseStudy: {
      problem:
        "Build a complete online pet shop with customer-facing shopping features and administrative tools.",
      approach:
        "I organised the storefront, API, database and administration features into separate application layers.",
      implementation:
        "Developed reusable interfaces, REST APIs, product CRUD operations, JWT authentication, and role-based access control.",
      results:
        "The project brings customer shopping flows and product and order management into one application.",
    },
  },
  {
    title: "Torino",
    category: "Travel & Booking Platform",
    description:
      "A responsive travel platform for discovering tours, filtering destinations and dates, viewing tour details, booking tickets, and managing user accounts.",
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Yup",
    ],
    hue: 200,
    image: "/images/torino.webp",
    video: "/videos/torino.mp4",
    caseStudy: {
      problem:
        "Create a responsive travel booking experience with tour discovery, date-based search, and user account flows.",
      approach:
        "I organised reusable components across public, authentication, booking and dashboard sections.",
      implementation:
        "Used TanStack Query for server-state management, Zustand for shared client state, and React Hook Form with Yup for form validation.",
      results:
        "Built a modular travel application interface with reusable layouts, search filters, Persian date selection, and booking-related user flows.",
    },
  },
  {
    title: "Nava",
    category: "Website Development",
    description:
      "A responsive psychology-focused website featuring custom typography, reusable layouts, an audio player and article presentation.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React"],
    hue: 280,
    image: "/images/nava.webp",
    video: "/videos/nava.mp4",
    caseStudy: {
      problem:
        "Create a welcoming digital space for psychology-related content with a consistent visual identity.",
      approach:
        "I built responsive layouts and reusable components around a consistent typographic style.",
      implementation:
        "Built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide React.",
      results:
        "Built a responsive site with article presentation and an audio player; the audio file must be supplied separately.",
    },
  },
  {
    title: "VYBERN",
    category: "Eyewear E-Commerce Demo",
    description: "An independent eyewear project exploring a storefront, admin interface and experimental virtual try-on.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Fastify", "Prisma", "PostgreSQL", "Redis"],
    hue: 20,
    poster: "/images/vybern-cover-concept.webp",
    posterFit: "contain",
    videoFit: "contain",
    video: "/videos/vybern-concept.mp4",
    caseStudy: {
      problem: "Make eyewear easier to explore online while providing tools to manage the catalogue.",
      approach: "I built an independent storefront alongside administration and a virtual try-on demo, separating the web interface from the API.",
      implementation: "The Next.js storefront uses React, TypeScript, Tailwind CSS and GSAP; the backend uses Fastify, Prisma, PostgreSQL and Redis.",
      results: "The development project explores catalogue and shopping flows, administration and experimental virtual try-on. Payments use a mock provider locally.",
    },
  },
  {
    title: "REBEL",
    category: "macOS Companion Prototype",
    description: "A macOS VPN companion prototype exploring a focused desktop interface.",
    stack: ["Swift", "SwiftUI", "OpenVPN Connect"],
    hue: 10,
    poster: "/images/rebel-cover.webp",
    posterFit: "contain",
    video: "/videos/rebel.mp4",
    caseStudy: {
      problem: "Bring VPN profiles, connection state and traffic information into a focused macOS interface.",
      approach: "I built a native companion around OpenVPN Connect rather than claiming a standalone VPN engine.",
      implementation: "Swift and SwiftUI power profile selection and connection controls; the app displays macOS-reported states and attributable tunnel traffic.",
      results: "A macOS prototype showing profiles, connection states and observed traffic when the tunnel can be identified.",
    },
  },
  {
    title: "RTL Evidence Lab",
    category: "Bilingual Evidence Review Demo",
    description: "A bilingual Persian/English workspace for reviewing PDF table values, tracing them to source evidence, and exporting human-reviewed structured JSON.",
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "PDF.js", "SQLite", "Playwright", "GitHub Actions"],
    publicSource: "https://github.com/parich9bd/RTL-Evidence-Lab-PDF/tree/feature/production-workspace",
    hue: 200,
    image: "/images/rtl-evidence-lab-cover.webp",
    video: "/videos/RTL-Evidence-Lab-demo.mp4",
    posterFit: "contain",
    autoPlay: true,
    caseStudy: {
      problem: "Reviewing values from PDF tables requires a clear link between each value and its source evidence.",
      approach: "A bilingual Persian/English workspace supports RTL and LTR layouts, PDF evidence inspection and human review.",
      implementation: "The local demo combines Next.js and PDF.js with a FastAPI and SQLite backend, session restoration, Playwright and GitHub Actions.",
      results: "Reviewers can restore a session and export verified, human-reviewed structured JSON.",
    },
  },
];
