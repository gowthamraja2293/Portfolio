import type { ExperienceItem, SkillCategory, CampaignProject } from "../types/portfolio";

export const profile = {
  name: "Gowtham",
  role: "Digital Marketing Specialist",
  tagline:
    "Driving brand visibility, audience engagement, and measurable growth through creative storytelling, AI-powered content, video production, and data-driven campaigns.",
  location: "Madurai, Tamil Nadu, India",
  phone: "+91 6381538790",
  email: "gowthamraja2693@gmail.com",
  linkedin: "https://www.linkedin.com/in/gowthamraja2405/",
  about: {
    intro:
      "Digital Marketing Professional with experience in social media management, content creation, content marketing, and SEO fundamentals.",
    highlights: [
      "Proficient in developing engaging content, managing social media platforms, and supporting digital marketing campaigns",
      "Hands-on video shooting, DaVinci Resolve editing, and SaaS animation production (Claude Motion + Hyperframe)",
      "Meta Ads campaigns, Canva brand poster design, and AI-powered visual & content creation",
      "Marketing research, Google Analytics 4 (GA4) performance tracking, and Flipkart seller catalog management",
    ],
    outro:
      "Focused on implementing creative and data-driven marketing strategies to improve audience engagement, strengthen online presence, and support business growth.",
  },
};

export const expertisePillars: SkillCategory[] = [
  {
    title: "Social Media Management",
    description: "Platform strategy, content calendars, and audience growth",
    skills: [
      "Content Planning & Scheduling",
      "Audience Engagement",
      "Brand Voice Alignment",
      "Trend & Content Research",
      "Performance & Reach Metrics",
    ],
  },
  {
    title: "Video Shooting & Video Editing",
    description: "High-retention reels, SaaS animations, and brand films",
    skills: [
      "DaVinci Resolve",
      "SaaS Animation Videos",
      "Claude Motion + Hyperframe",
      "Brand Awareness Reels",
      "Video Shooting & Framing",
    ],
  },
  {
    title: "Meta Ads Campaigns",
    description: "Targeted paid social campaigns for reach and acquisition",
    skills: [
      "Campaign Setup & Targeting",
      "App & Software Acquisition",
      "Ad Creative & Copywriting",
      "Audience Segmentation",
      "Campaign Optimization",
    ],
  },
  {
    title: "AI-Powered Content Creation",
    description: "Modern AI workflows for visuals, motion, and copy",
    skills: [
      "AI Image Generation",
      "Claude Motion Workflows",
      "Hyperframe Motion Integration",
      "Canva Brand Posters",
      "Rapid Creative Iteration",
    ],
  },
  {
    title: "Video Hosting & Brand Promotion",
    description: "Cross-channel distribution and visual brand storytelling",
    skills: [
      "Multi-Platform Video Hosting",
      "Product & Brand Launches",
      "Visual Identity Consistency",
      "Interior & Boutique Showcases",
      "Clothing & Matrimony Campaigns",
    ],
  },
  {
    title: "Marketing Research & Google Analytics 4",
    description: "Data-driven insights, SEO fundamentals, and marketplace ops",
    skills: [
      "Google Analytics 4 (GA4)",
      "SEO Fundamentals",
      "Competitor & Trend Research",
      "Content Metrics Evaluation",
      "Flipkart Seller & Catalog Ops",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Digital Marketing Specialist",
    company: "Zevotria",
    location: "Madurai",
    type: "Full-Time",
    duration: "Jun 2026 – Present",
    isCurrent: true,
    description: [
      "Manage and create engaging content for social media platforms to strengthen brand visibility.",
      "Develop and execute social media marketing strategies to improve audience engagement.",
      "Monitor social media performance and content metrics to evaluate campaign effectiveness.",
      "Support digital marketing campaigns to enhance brand awareness and online presence.",
      "Create content aligned with brand identity and target audience interests.",
      "Edited SaaS animation videos for the kellygang.ai project, connecting Claude Motion with Hyperframe.",
      "Designed brand posters in Canva and generated images to promote the kellygang.ai brand on social media.",
    ],
    skills: [
      "Social Media Strategy",
      "kellygang.ai",
      "Claude Motion",
      "Hyperframe",
      "Canva",
      "AI Image Generation",
      "Campaign Analytics",
    ],
  },
  {
    role: "Digital Marketing Specialist Intern",
    company: "Success Life Mantra",
    location: "Madurai",
    type: "Internship",
    duration: "Jan 2026 – May 2026",
    isCurrent: false,
    description: [
      "Assisted in creating and managing social media content to improve brand awareness.",
      "Supported digital marketing activities and social media campaigns.",
      "Researched content ideas and trends to improve audience engagement.",
      "Assisted with content planning and maintaining a consistent social media presence.",
      "Gained practical experience in social media management, content marketing, and digital branding.",
    ],
    skills: [
      "Content Creation",
      "Trend Research",
      "Content Planning",
      "Digital Branding",
      "Social Media Campaigns",
    ],
  },
  {
    role: "Freelance Digital Marketer & Video Editor",
    company: "Independent / Client Projects",
    location: "Remote / Madurai",
    type: "Freelance",
    duration: "Jan 2026 – Present",
    isCurrent: true,
    description: [
      "Managed Flipkart seller account activities, including product listings, catalog updates, and product information management.",
      "Created engaging social media content for interior design businesses to showcase projects and strengthen brand visibility.",
      "Developed creative content for boutique businesses to promote products, improve audience engagement, and support brand growth.",
      "Promoted billing software downloads through targeted marketing campaigns and engaging content to increase user acquisition.",
      "Edited brand awareness videos for clothing and matrimony brands using DaVinci Resolve.",
    ],
    skills: [
      "DaVinci Resolve",
      "Flipkart Seller Hub",
      "Meta Ads",
      "Interior & Boutique Content",
      "User Acquisition",
      "Brand Video Editing",
    ],
  },
];

export const campaignProjects: CampaignProject[] = [
  {
    title: "kellygang.ai SaaS Launch & Motion",
    category: "SaaS & AI Content",
    status: "Zevotria",
    tagline: "Animated SaaS product storytelling & social brand identity",
    description: [
      "Edited high-impact SaaS animation videos by connecting Claude Motion with Hyperframe.",
      "Designed cohesive brand posters in Canva paired with AI-generated imagery for social promotion.",
      "Aligned visual assets with brand identity to boost product awareness and social engagement.",
    ],
    deliverables: ["SaaS Animation Videos", "Canva Brand Posters", "AI Visual Assets"],
    tools: ["Claude Motion", "Hyperframe", "Canva", "AI Image Gen", "Social Media"],
  },
  {
    title: "Billing Software User Acquisition",
    category: "Performance & Growth",
    status: "Freelance",
    tagline: "Targeted marketing campaigns engineered to drive software downloads",
    description: [
      "Planned and promoted billing software download campaigns using targeted audience messaging.",
      "Produced engaging promotional creatives tailored for small business owners and retail merchants.",
      "Monitored campaign metrics to refine reach and improve user acquisition.",
    ],
    deliverables: ["Acquisition Campaigns", "Promotional Creatives", "Funnel Copy"],
    tools: ["Meta Ads", "Google Analytics 4", "Content Marketing", "Canva"],
  },
  {
    title: "Multi-Brand Video & Social Growth",
    category: "Video & Brand Identity",
    status: "Freelance",
    tagline: "DaVinci Resolve video production for clothing, matrimony, interior & boutique brands",
    description: [
      "Edited brand awareness videos for clothing and matrimony brands in DaVinci Resolve.",
      "Created project showcase content for interior design studios to elevate digital brand presence.",
      "Developed product-focused social campaigns for boutique businesses to grow audience engagement.",
    ],
    deliverables: ["Brand Awareness Videos", "Interior Showcases", "Boutique Reels"],
    tools: ["DaVinci Resolve", "Video Shooting", "Social Media", "Brand Storytelling"],
  },
  {
    title: "Flipkart E-Commerce Catalog Ops",
    category: "E-Commerce Growth",
    status: "Freelance",
    tagline: "End-to-end Flipkart seller account & product information management",
    description: [
      "Managed Flipkart seller account activities, ensuring accurate and optimized product listings.",
      "Executed regular catalog updates and structured product information management.",
      "Applied SEO fundamentals to titles and descriptions to improve marketplace discoverability.",
    ],
    deliverables: ["Product Listings", "Catalog Updates", "SEO Optimization"],
    tools: ["Flipkart Seller Hub", "SEO Fundamentals", "Catalog Management", "Research"],
  },
];
