/**
 * Case studies, changelog and section index for the portfolio.
 * Facts come from profile.ts and David's own answers (Dec 2026). Nothing here is invented:
 * no metrics beyond the ones David confirmed, and the 8x8 study stays high level (proprietary work).
 */

export type CaseStudy = {
  id: string;
  name: string;
  kicker: string;
  status?: string;
  period: string;
  headline: string;
  problem: string;
  did: string[];
  decisions: string[];
  result: string[];
  learned: string;
  stack: string[];
  link?: { label: string; href: string };
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "bakan-ai",
    name: "Bakan AI",
    kicker: "Side project",
    status: "In progress",
    period: "Oct 2025 – Present",
    headline: "Turn a video into a LinkedIn post people actually read.",
    problem:
      "Creators post short- and long-form video on Instagram, TikTok, YouTube Shorts and YouTube. Repurposing tools only cross-post the same video, but on LinkedIn most people read instead of watch. Writing a real post from each video by hand takes time.",
    did: [
      "Built a Python transcription pipeline that strips filler words before the transcript reaches the model.",
      "Used Claude through the Anthropic API to write the post from the cleaned transcript. Instagram is wired up first.",
      "Implemented TypeScript API routes in Next.js for the OAuth 2.0 token exchange.",
      "Added real-time updates with Supabase Realtime, with Row-Level Security on the data.",
      "Built 2 Claude Code skills that automate commits and pull requests in the project's Git workflow.",
    ],
    decisions: [
      "A written post, not a re-upload: the whole point is to meet LinkedIn readers where they are.",
      "Clean the transcript before the LLM call. It is an extra step, but it cuts input tokens on every request.",
      "Show a demo video instead of a half-working public link until the app is ready.",
    ],
    result: [
      "A working prototype that runs locally, about two-thirds built.",
      "Posting through the LinkedIn API is the next step.",
    ],
    learned:
      "The cheapest token is the one you never send, so clean the input before the model sees it. And build for a problem you have: I am building this for myself first.",
    stack: ["Next.js", "TypeScript", "React", "Python", "Supabase (PostgreSQL)", "OAuth 2.0", "Anthropic API (Claude)", "Claude Code"],
    link: {
      label: "Watch the demo",
      href: "https://1drv.ms/v/c/16a2fb5047bc013d/IQCV_PJWcx2LQrY3QHI4cPPIAbWTfoL9gLR_MqM_nhb_TGQ",
    },
  },
  {
    id: "8x8",
    name: "8x8",
    kicker: "Software Engineer Co-op",
    status: "Current",
    period: "Sept 2026 – Present",
    headline: "The work that comes before building an AI agent.",
    problem:
      "Teams want AI agents that investigate production incidents and help support engineers. An agent is only as good as its context: the wrong model or a messy codebase makes it slow, expensive and wrong.",
    did: [
      "Extended a multi-agent AI incident response platform on Amazon Bedrock AgentCore in a 200K-line Java codebase.",
      "Scoped the platform's call-history agent to only the MCP tools it needed, keeping its context small and its answers focused.",
      "Building an LLM agent on Amazon Bedrock with the IT support team.",
      "Wrote Python benchmarking scripts comparing agent answers across codebase layouts, each answer ranking 3 root causes by confidence.",
      "Shipped a full-stack feature adding alert titles to investigations: a MySQL schema migration and a dashboard update, deployed through GitHub Actions.",
      "Co-designed a Java Spring Boot service on AWS EKS that collects diagnostic logs from Polycom desk phones, sized from 11.67M daily uploads, and deployed it to staging with Helm.",
    ],
    decisions: [
      "Benchmark first: compared Claude Opus and Sonnet on the actual scenario before committing to one.",
      "Organized the code and repo so the agent reads less and still answers accurately.",
      "For the support agent, fed the model real past Jira tickets without their final resolution, had it find the fix, and measured time and cost per answer.",
    ],
    result: [
      "40% fewer tokens per incident investigation (5M+ down to 3M).",
      "20% fewer tokens from the repo reorganization, with faster, more accurate answers.",
    ],
    learned:
      "Most of the work happens before the agent exists: pick the model with a benchmark, organize the context, and measure time and cost on real cases. Agents are only as good as their context.",
    stack: ["Java", "Spring Boot", "Python", "Amazon Bedrock AgentCore", "MCP", "MySQL", "AWS EKS", "Kubernetes", "Helm", "GitHub Actions", "Claude Code"],
    note: "Internal work, described at a high level. No code, tickets or customer data shown.",
  },
  {
    id: "daviv",
    name: "Dav&Iv Design",
    kicker: "Freelance agency, with Ivan Nkelefack",
    period: "Dec 2022 – Present",
    headline: "Client websites, UI/UX and video, run like a real business.",
    problem:
      "Small businesses and creators need a site that brings in customers, often with little time and no technical background. They need someone who listens, ships, and leaves them able to run it.",
    did: [
      "Gathered requirements directly from 5+ non-technical clients, mostly referrals, including 10 requirements for one client's website.",
      "Delivered 4+ web applications from design to deployment, including a restaurant ordering app.",
      "Built a client's Shopify store with Claude Code and the Figma MCP server, then tested it and fixed UX defects the AI missed.",
      "Set up Stripe as the payment gateway for client payments.",
      "Revised designs and features from client feedback and reviews.",
    ],
    decisions: [
      "Pick the platform for the client, not for me: Wix, Wix Studio, Lovable, Shopify for stores, React when it needs custom code.",
      "Build Shopify sections in Liquid so the client can change everything from the Shopify admin.",
      "Use AI to build faster, then test by hand. That is how I caught the UX defects the AI missed.",
    ],
    result: ["$14K+ in revenue.", "5+ clients, mostly from referrals."],
    learned:
      "Listen first and write the requirements down. Build, deploy, and be patient through revisions. Think like a business owner: look for ways to grow revenue, and treat every product like your own.",
    stack: ["React", "Shopify", "Liquid", "Wix Studio", "Figma", "Figma MCP", "Claude Code", "Stripe"],
  },
];

export const sections = [
  { id: "about", n: "01", label: "About" },
  { id: "work", n: "02", label: "Selected work" },
  { id: "experience", n: "03", label: "Experience" },
  { id: "skills", n: "04", label: "Skills" },
  { id: "beyond", n: "05", label: "Beyond code" },
  { id: "contact", n: "06", label: "Contact" },
];

/** "What's new" log. Only things that happened. */
export const changelog = [
  { date: "Dec 2026", tag: "SHIP", text: "Rebuilt this portfolio in Next.js, with case studies." },
  { date: "Now", tag: "WIP", text: "Bakan AI: connecting the LinkedIn API." },
  { date: "Now", tag: "WIP", text: "M.BREON: Liquid sections so the client edits everything from Shopify admin." },
  { date: "Sept 2026", tag: "NEW", text: "Started my co-op at 8x8 on AI agents." },
  { date: "Aug 2026", tag: "DONE", text: "Wrapped up 8 months at Statistics Canada." },
];
