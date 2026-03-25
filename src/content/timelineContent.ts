import type { TreeListProps } from "../components/TreeList.astro";

export const timelineContent: TreeListProps[] = [
  {
    title: "2026",
    description:
      "Finding my footing in the age of AI; diving deeper into formal project management",
    children: {
      "New Tech": ["Agentic Coding", "OpenCode & OpenRouter", "AstroJS"],
      Certs: ["PMP (In Progress)"],
      "Notable Projects": [
        {
          text: "jameschard.com",
          popover: "jic-site",
        },
      ],
    },
  },
  {
    title: "2024-25",
    description:
      "Back to School; exploring BI, automation, data science & IT Management",
    children: {
      "New Tech": ["React Native", "Neo4J", "Tableau", "Google Apps Script"],
      Certs: ["Safe 6 Scrum Master (SSM)"],
      "Notable Projects": [
        {
          text: "Tabi Well-Being (React Native)",
          popover: "tabi-app",
        },
      ],
    },
  },
  {
    title: "2023-24",
    description:
      "First 'serious' full-stack work on a major production app; moved across the world from TPE - YYZ",
    children: {
      "New Tech": ["Typescript", "Kubernetes", "MongoDB", "CypressJS"],
      Employment: ["Senior Front-end Engineer @ Bigstack.co"],
      "Notable Projects": [
        {
          text: "Cube CMP - Cloud Management Portal",
          // popover: "jic-site-card",
        },
      ],
    },
  },
  {
    title: "2021-23",
    description:
      "Going deep into the HubSpot ecosystem; building and leading a web development team",
    children: {
      "New Tech": ["HubSpot CMS/CRM", "TailwindCSS", "NextJS", "Serverless"],
      Employment: ["Tech Lead @ Hububble.co"],
      Certs: ["HubSpot CMS Developer", "Introduction to Python & Java"],
      "Notable Projects": [
        "Hububble Blog",
        "Appier.com",
        "RUSH Deals Marketplace",
        "Marketing Plan Generator",
      ],
    },
  },
  {
    title: "2019-21",
    description:
      "First full-time dev job; joined a digital marketing startup as founding developer",
    children: {
      "New Tech": ["ReactJS", "GatsbyJS", "JAMStack", "GraphQL"],
      Employment: ["Front-end Developer @ Hububble.co"],
      "Notable Projects": [
        "Congress Select Campaign Site",
        "Hububble Homepage",
        "ThinkSTEP Education",
      ],
    },
  },
  {
    title: "2017-18",
    description:
      "Discovering my love of web development; adventures with WordPress; started freelancing",
    children: {
      "New Tech": ["Wordpress", "PHP", "Linux Server Admin", "HTML/CSS/JS"],
      Employment: [
        "Digital Consultant @ Pamir Law Group",
        "Communications Manager @ AmCham Taiwan",
      ],
      "Notable Projects": ["amcham.com.tw", "topics.amcham.com.tw"],
    },
  },
];
