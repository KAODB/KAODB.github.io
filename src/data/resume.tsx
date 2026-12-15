import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

const BUSINESS_EMAIL = "ivankao@diagmindtw.com";
const PERSONAL_EMAIL = "ivankao890206@gmail.com";

export const DATA = {
  name: "Ivan Kao, MD",
  initials: "IK",
  // ponytail: free GitHub Pages URL; swap for a custom domain later
  url: "https://kaodb.github.io",
  location: "Kaohsiung, Taiwan",
  legalName: "Jui-Chang Kao",
  description:
    "Clinical reasoning under uncertainty: in the ER, and where there is no ER.",
  role:
    "Incoming emergency medicine resident, and co-founder and CEO of Diagmind. I build AI for medical education and research tools for space medicine.",
  avatarUrl: "/ivan.jpg",

  // 10-second layer: what I specialise in
  focus: [
    {
      title: "Emergency medicine",
      text: "Frontline decisions with incomplete information.",
    },
    {
      title: "Clinical AI",
      text: "AI that teaches clinical reasoning step by step.",
    },
    {
      title: "Space medicine",
      text: "Astronaut health and the medical devices that fly.",
    },
  ],

  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],

  contact: {
    business: BUSINESS_EMAIL,
    personal: PERSONAL_EMAIL,
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ivankaomd",
        icon: Icons.linkedin,
        navbar: true,
      },
      Substack: {
        name: "Substack",
        url: "https://substack.com/@ivankao",
        icon: Icons.substack,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/dr.kaodb2/",
        icon: Icons.instagram,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/KAODB",
        icon: Icons.github,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: `mailto:${BUSINESS_EMAIL}`,
        icon: Icons.email,
        navbar: false, // ponytail: dock overflowed at 390px; email lives in Contact
      },
    },
  },

  work: [
    {
      company: "Diagmind",
      href: "https://welcome.diagmindtw.com/",
      badges: [],
      location: "Kaohsiung, Taiwan",
      title: "Co-founder and CEO",
      logoUrl: "",
      start: "2025",
      end: "Present",
      description:
        "Medical-education AI for medical schools and teaching hospitals: case-based lesson plans, guided questions, and clinical-reasoning practice. A team of physicians and AI engineers.",
    },
    {
      company: "Clinical training",
      href: "",
      badges: [],
      location: "Kaohsiung, Taiwan",
      title: "Incoming emergency medicine resident",
      logoUrl: "",
      start: "2024",
      end: "Present",
      description:
        "Post-graduate year (PGY) training after medical school, then matched to an emergency medicine residency.",
    },
  ],

  education: [
    {
      school: "Chang Gung University",
      href: "https://www.cgu.edu.tw/",
      degree: "Doctor of Medicine (MD)",
      logoUrl: "",
      start: "",
      end: "2024",
    },
  ],

  research: [
    {
      title:
        "Post-flight musculoskeletal reconditioning after spaceflight and microgravity analogues: a scoping review",
      note: "Co-first author · under peer review",
      href: "",
    },
    {
      title:
        "The crutch usage and rehabilitation after hip arthroscopy surgery: a systematic review",
      note: "First author",
      href: "https://orcid.org/0009-0009-9760-8218",
    },
  ],

  projects: [
    {
      title: "Medical devices in spaceflight",
      href: "https://kaodb.github.io/medical-devices-in-spaceflight/",
      dates: "2026",
      active: true,
      description:
        "A research report examining 136 entries and auditing 408 claims about medical devices in spaceflight: what changed for flight, and what the sources support.",
      technologies: ["Space medicine", "Medical devices", "Open data"],
      links: [
        {
          type: "Website",
          href: "https://kaodb.github.io/medical-devices-in-spaceflight/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/KAODB/medical-devices-in-spaceflight",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/devices.png",
      video: "",
    },
    {
      title: "MyoTwin",
      href: "https://kaodb.github.io/myotwin/",
      dates: "Nov 2026",
      active: true,
      description:
        "A morning health brief for crews on the Moon and Mars, built from passive sensing at the sleep station. Concept software with simulated data, made for the NASA Space Apps Challenge 2026.",
      technologies: ["NASA Space Apps", "Astronaut health", "Concept"],
      links: [
        {
          type: "Website",
          href: "https://kaodb.github.io/myotwin/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/KAODB/myotwin",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/myotwin.png",
      video: "",
    },
    {
      title: "Diagmind",
      href: "https://welcome.diagmindtw.com/",
      dates: "2025 - Present",
      active: true,
      description:
        "Helps teachers build case-based lessons and helps students practise clinical reasoning one question at a time, built on Taiwanese medical knowledge.",
      technologies: ["Medical education", "Clinical AI"],
      links: [
        {
          type: "Website",
          href: "https://welcome.diagmindtw.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/diagmind.png",
      video: "",
    },
    {
      title: "cold-email-agent",
      href: "https://github.com/KAODB/cold-email-agent",
      dates: "2026",
      active: true,
      description:
        "An open-source Claude Code skill for one-to-one emails that ask experts for advice: checked against sources, sent only after you approve.",
      technologies: ["Open source", "Claude Code"],
      links: [
        {
          type: "Source",
          href: "https://github.com/KAODB/cold-email-agent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],

  // ponytail: key kept as "hackathons" so the template's timeline component works unchanged
  hackathons: [
    {
      title: "NASA Space Apps Challenge 2026",
      dates: "November 2026",
      location: "Kaohsiung, Taiwan",
      description: "Built MyoTwin over the hackathon weekend.",
      image: "",
      links: [
        {
          title: "MyoTwin",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://kaodb.github.io/myotwin/",
        },
      ],
    },
    {
      title: "Emerging Potential Award (新銳潛力獎)",
      dates: "2026",
      location: "Sustainable Kaohsiung Youth Startup Challenge",
      description:
        "Diagmind won the award in the startup team track.",
      image: "",
      photo: {
        src: "/president-briefing.jpg",
        alt: "Ivan Kao presenting Diagmind to the President of Taiwan",
        credit: "Photo: Office of the President, Taiwan",
        href: "https://www.president.gov.tw/img/Image/5142d950-9325-44ff-be8b-a1475ffc2596.jpg",
      },
      links: [],
    },
    {
      title: "NVIDIA Inception",
      dates: "2026",
      location: "",
      description: "Diagmind was accepted into NVIDIA's program for AI startups.",
      image: "",
      links: [],
    },
    {
      title: "Google for Startups",
      dates: "2026",
      location: "",
      description: "Diagmind received Google Cloud credits and program support.",
      image: "",
      links: [],
    },
  ],

  // 1-minute layer: what people come to me for
  help: [
    {
      who: "Health-tech and medtech startups",
      what: "Clinical input on workflows, triage logic, and what clinicians will actually use. I advise early-stage teams as a medical consultant.",
      cta: "Ask about advising",
      subject: "Advising",
    },
    {
      who: "Space health teams",
      what: "Evidence reviews and device analysis: what has flown, what changed for flight, and what the sources support.",
      cta: "Request an analysis",
      subject: "Space medicine analysis",
    },
    {
      who: "Medical educators",
      what: "AI tools for case-based teaching and clinical-reasoning practice, through Diagmind.",
      cta: "Talk about Diagmind",
      subject: "Diagmind",
    },
  ],
} as const;
