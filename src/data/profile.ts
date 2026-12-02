/**
 * All portfolio content lives here. Edit this file to update the site.
 *
 * Sources: résumé (resumes/base.tex) and the previous portfolio
 * (itsdavidmea/my_portfolio, index.html). Nothing here is invented.
 * Images live in src/assets/images and are imported, so Next.js fingerprints them
 * and applies the basePath. PDFs stay in /public and go through asset().
 */

import type { StaticImageData } from "next/image";
import blackLogo from "@/assets/images/black_logo.png";
import gitGithubCert from "@/assets/images/certificates/git-github.webp";
import javascriptCert from "@/assets/images/certificates/javascript.webp";
import responsiveWebsiteCert from "@/assets/images/certificates/responsive-website.webp";
import achille from "@/assets/images/clients/achille.webp";
import davivAgency from "@/assets/images/clients/daviv-agency.webp";
import davivMaths from "@/assets/images/clients/daviv-maths.webp";
import mbreon from "@/assets/images/clients/mbreon.webp";
import mikeEats from "@/assets/images/clients/mike-eats.webp";
import pureAndLofty from "@/assets/images/clients/pure-and-lofty.webp";
import tantisBistro from "@/assets/images/clients/tantis-bistro.webp";
import urbanCutz from "@/assets/images/clients/urban-cutz.webp";
import wohsika from "@/assets/images/clients/wohsika.webp";
import heroCutout1100 from "@/assets/images/hero-cutout-1100.webp";
import heroCutout720 from "@/assets/images/hero-cutout-720.webp";
import homePortrait from "@/assets/images/home_portrait.webp";
import whiteLogo from "@/assets/images/white_logo.png";

export type Link = { label: string; href: string };

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  stack: string[];
  highlights: string[];
};

export type Project = {
  name: string;
  period: string;
  summary: string;
  stack: string[];
  highlights: string[];
  links: Link[];
};

export type ClientWork = {
  title: string;
  client: string;
  completed: string;
  description: string;
  tools: string[];
  image: StaticImageData | null;
  href: string;
  linkLabel?: string;
};

export type SkillGroup = { label: string; items: string[] };

export type Certification = {
  name: string;
  issuer: string;
  year?: string;
  image: StaticImageData;
  file: string;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  quote: string;
  tagline: string;
  email: string;
  resume: string;
  portrait: StaticImageData;
  hero: { small: StaticImageData; large: StaticImageData; width: number; height: number };
  logo: { light: StaticImageData; dark: StaticImageData };
  social: { github: string; linkedin: string; instagram: string };
  experience: Experience[];
  projects: Project[];
  clientWork: ClientWork[];
  skills: SkillGroup[];
  languages: string[];
  education: {
    degree: string;
    school: string;
    period: string;
    details: string[];
    extracurricular: string[];
  };
  certifications: Certification[];
};

export const profile: Profile = {
  name: "David Méa Andjou",
  shortName: "David",
  role: "Full-Stack AI Engineer",
  quote: "Making the world a better place, inspiring the new generation.",
  tagline:
    "Software Engineering student at Carleton University, building AI agents and full-stack apps. Co-op at 8x8, previously Statistics Canada.",
  email: "mea.david29@outlook.com",
  resume: "/David_Mea_Andjou_Resume.pdf",
  portrait: homePortrait,
  hero: { small: heroCutout720, large: heroCutout1100, width: 1100, height: 1357 },
  logo: { light: blackLogo, dark: whiteLogo },
  social: {
    github: "https://github.com/itsdavidmea",
    linkedin: "https://linkedin.com/in/davidmea",
    instagram: "https://www.instagram.com/itsdavidmea/",
  },

  experience: [
    {
      company: "8x8 Inc.",
      role: "Software Engineer Co-op",
      start: "Sept 2026",
      end: "Present",
      stack: ["Java", "Spring Boot", "Amazon Bedrock AgentCore", "MCP", "Python", "MySQL", "AWS EKS", "Kubernetes", "Helm", "GitHub Actions", "Claude Code"],
      highlights: [
        "Extended a multi-agent AI incident response platform on Amazon Bedrock AgentCore in a 200K-line Java codebase, cutting tokens per investigation by 40% (5M+ to 3M).",
        "Scoped the platform's call-history agent to only the MCP tools it needed, keeping its context small and its answers focused.",
        "Building an LLM agent on Amazon Bedrock with the IT support team, evaluating answers from several models to find the context that answers fastest with the fewest tokens.",
        "Wrote Python benchmarking scripts comparing AI agent responses across codebase layouts, ranking each agent's 3 root causes by confidence, for 20% fewer tokens.",
        "Built a Claude Code skill in a plan, implement and review agent workflow that cleans up AI-generated code before it reaches review.",
        "Shipped a full-stack feature adding alert titles to investigations: a MySQL schema migration and a dashboard update, deployed through GitHub Actions.",
        "Co-designed a Java Spring Boot service on AWS EKS collecting diagnostic logs from Polycom desk phones, sized from 11.67M daily uploads, then deployed it to staging on Kubernetes with Helm.",
      ],
    },
    {
      company: "Statistics Canada",
      role: "Open-Source Statistical Programmer Co-op",
      start: "Jan 2026",
      end: "Aug 2026",
      stack: ["R", "R Shiny", "SQL Server", "Parquet", "GitLab CI", "SAS"],
      highlights: [
        "Migrated legacy SAS programs to R across 20+ survey data pipelines, cutting one program's runtime from 60 to 20 min with matching output, shipped through GitLab CI.",
        "Contributed to an open-source R package used across the agency and helped create a second, merging 3 pull requests with 100% test coverage.",
        "Added a Parquet cache to an internal R Shiny analytics app querying SQL Server across 10+ databases.",
      ],
    },
    {
      company: "Dav&Iv Design",
      role: "Freelance Web Developer (Self-Employed)",
      start: "Dec 2022",
      end: "Present",
      stack: ["React", "Shopify", "Figma", "Figma MCP", "Claude Code"],
      highlights: [
        "Gathered requirements directly from 5+ non-technical clients and delivered 4+ web applications from design to deployment, generating $14K+ in revenue.",
        "Built a client's Shopify store with Claude Code and the Figma MCP server, then tested it and fixed UX defects the AI missed.",
        "Revised designs and features from client feedback and reviews across projects, turning their workflows into working websites.",
      ],
    },
  ],

  projects: [
    {
      name: "Bakan AI",
      period: "Oct 2025 – Present",
      summary: "An AI prototype, still in progress, that turns Instagram content into LinkedIn posts with Claude.",
      stack: ["Next.js", "TypeScript", "React", "Python", "PostgreSQL (Supabase)", "OAuth 2.0", "Anthropic API"],
      highlights: [
        "Implemented API routes in TypeScript for OAuth 2.0 token exchange, plus real-time updates with Supabase Realtime and Row-Level Security.",
        "Built a Python transcription pipeline that strips filler words before LLM calls, reducing input tokens per request.",
        "Built 2 Claude Code skills that automate commits and pull requests in the project's Git workflow.",
      ],
      links: [{ label: "Watch the demo", href: "https://1drv.ms/v/c/16a2fb5047bc013d/IQCV_PJWcx2LQrY3QHI4cPPIAbWTfoL9gLR_MqM_nhb_TGQ" }],
    },
    {
      name: "Uno-Flip Game",
      period: "Nov 2025 – Dec 2025",
      summary: "A team-built Java implementation of Uno Flip with a desktop GUI.",
      stack: ["Java", "JUnit", "GitHub"],
      highlights: [
        "Designed the MVC architecture and GUI in Java for a team of 4 (224 commits), with 10+ JUnit tests.",
      ],
      links: [],
    },
  ],

  clientWork: [
    {
      title: "M.BREON",
      client: "M.BREON",
      completed: "In progress",
      description:
        "Shopify store for a handbag brand handcrafted in Dakar. Built with Claude Code and the Figma MCP server, with custom Liquid sections so the client can edit everything from the Shopify admin.",
      tools: ["Shopify", "Liquid", "Figma MCP", "Claude Code"],
      image: mbreon,
      href: "https://mbreon.com",
    },
    {
      title: "Mosaic Magazine",
      client: "Mosaic Magazine",
      completed: "",
      description: "",
      tools: [],
      image: null,
      href: "",
    },
    {
      title: "Achille Tenkiang",
      client: "Achille Tenkiang",
      completed: "June 2025",
      description:
        "Personal site for cultural producer and writer Achille Tenkiang, blending biography, storytelling and thought leadership, and his role as founder of the Baldwin Institute.",
      tools: ["Lovable"],
      image: achille,
      href: "https://www.tenkiang.com/",
    },
    {
      title: "Mike Eats",
      client: "Mike",
      completed: "November 2024",
      description:
        "Website for a boutique catering service in the NYC/NJ metro area: bespoke menus, event catering, recipes, blog content and behind-the-scenes stories.",
      tools: ["Wix", "HTML", "CSS", "Velo"],
      image: mikeEats,
      href: "https://www.mikeeats.com/",
    },
    {
      title: "Dav&Iv Maths",
      client: "Dav&Iv Team",
      completed: "January 2023",
      description:
        "A collaborative math learning site with problem-solving resources, a Q&A feature, blog posts and community forums for students.",
      tools: ["Wix"],
      image: davivMaths,
      href: "https://davidmea7.wixsite.com/dav-ivmaths",
    },
    {
      title: "Urban Cutz",
      client: "Urban Cutz",
      completed: "March 2023",
      description:
        "Site for a contemporary barbershop concept, with service listings, appointment information, a gallery and stylized branding.",
      tools: ["Wix"],
      image: urbanCutz,
      href: "https://davivediting.wixsite.com/urbancutz",
    },
    {
      title: "Dav&Iv Agency",
      client: "Dav&Iv Agency",
      completed: "June 2024",
      description:
        "The agency's own site, presenting web design, content creation and social media services with clear service breakdowns.",
      tools: ["Wix Studio"],
      image: davivAgency,
      href: "https://davivediting.wixstudio.com/portfolio",
    },
    {
      title: "Pure & Lofty",
      client: "Pure & Lofty",
      completed: "January 2024",
      description:
        "An upscale lifestyle and design showcase with modern layouts, rich visuals, curated collections and service offerings.",
      tools: ["Wix Studio"],
      image: pureAndLofty,
      href: "https://davivdesign.wixstudio.com/pureandlofty",
    },
    {
      title: "Tanti's Bistro",
      client: "School project",
      completed: "December 2022",
      description:
        "A restaurant site with bold branding, menu browsing, online ordering and reservation calls-to-action, and an \u201cOur Story\u201d section.",
      tools: ["Wix"],
      image: tantisBistro,
      href: "https://davivdesign.wixsite.com/tanties-bistro",
    },
    {
      title: "Wohsika",
      client: "Personal product",
      completed: "In progress",
      description:
        "Design for a full-stack personal finance app: multiple accounts, income and expense tracking, monthly goals, recurring transactions and analytics.",
      tools: ["Figma", "React", "Node.js + Express (TypeScript)", "PostgreSQL", "Python"],
      image: wohsika,
      href: "https://www.figma.com/design/gzCLeoyGl6mISOpCNQBkU3/Wohsika?node-id=0-1&t=ggLIMdz4IFY63E27-1",
      linkLabel: "View in Figma",
    },
  ],

  skills: [
    { label: "Languages", items: ["Python", "SQL", "Java", "TypeScript", "JavaScript", "R", "Bash", "HTML5", "CSS3"] },
    { label: "Frameworks & Libraries", items: ["React", "Next.js", "Spring Boot", "R Shiny", "JUnit", "Tailwind CSS"] },
    { label: "Developer Tools", items: ["Git", "GitHub", "GitLab", "Figma", "Shopify", "VS Code"] },
    { label: "Databases", items: ["PostgreSQL (Supabase, Prisma)", "MySQL", "SQL Server", "DynamoDB (NoSQL)"] },
    { label: "Concepts", items: ["Full-Stack Development", "REST APIs", "Code Reviews", "Testing", "CI/CD", "Technical Documentation", "UI/UX"] },
    { label: "AI", items: ["AI Agents", "Multi-Agent Systems", "Model Context Protocol (MCP)", "Claude Code Skills", "LLM Evaluation", "Prompt Engineering", "Amazon Bedrock", "Anthropic API"] },
    { label: "Cloud & DevOps", items: ["AWS (Bedrock, AgentCore, EKS, S3, DynamoDB)", "Terraform", "Docker", "Kubernetes", "Helm", "GitHub Actions", "GitLab CI", "Linux"] },
  ],
  languages: ["English", "French (fluent)"],

  education: {
    degree: "Bachelor of Software Engineering, Co-op Option",
    school: "Carleton University",
    period: "Sept 2023 – April 2028",
    details: ["3rd year", "President's Scholarship 2023"],
    extracurricular: ["Technata & mcHacks13 Hackathon", "Instagram content creator, @itsdavidmea"],
  },

  certifications: [
    {
      name: "Git & GitHub Foundations",
      issuer: "Udemy",
      year: "2024",
      image: gitGithubCert,
      file: "/files/git-github-certificate.pdf",
    },
    {
      name: "Responsive Website: HTML5, CSS3, JavaScript",
      issuer: "Udemy",
      year: "2024",
      image: responsiveWebsiteCert,
      file: "/files/responsive-website-certificate.pdf",
    },
    {
      name: "The Complete JavaScript Course",
      issuer: "Udemy",
      year: "2025",
      image: javascriptCert,
      file: "/files/javascript-certificate.pdf",
    },
  ],
};
