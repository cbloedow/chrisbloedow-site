import type { ComponentType } from "react";
import { BarChart3, Code, FolderOpen, Users } from "lucide-react";

import voterSpreadsheet from "@/assets/voter-spreadsheet.png";
import outreachSpreadsheet from "@/assets/outreach-spreadsheet.png";
import tableauDashboard from "@/assets/tableau-dashboard.png";
import damascusHouse from "@/assets/damascus_house.jpg";

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  context: string;
  date: string;
  icon: ComponentType<{ className?: string }>;
  images: string[];
  imageAlt: string;

  overview?: string;
  challenge?: string[];
  architectureSteps?: string[];
  skills?: string[];
  learnings?: { aiExcels: string[]; aiFallsShort: string[]; takeaway: string };
  outcomes?: string[];
  materials?: string[];
  reflection?: string;
};

export const projects: Project[] = [
  {
    slug: "vibe-coding",
    title: "Vibe Coding: Google Apps Scripts for Campaign Data Analysis",
    subtitle: "Business Applications of AI Final Project | December 2025",
    context: "Business Applications of AI — Final Project",
    date: "December 2025",
    icon: Code,
    images: [outreachSpreadsheet, voterSpreadsheet],
    imageAlt: "Voter targeting visualizations and data analysis for political campaign",
    overview:
      "Applied AI-assisted coding to integrate and analyze campaign outreach data across canvassing records, SMS logs, and a voter database that originally had no shared keys.",
    challenge: [
      "Canvassing records used addresses while SMS logs used phone numbers, with no direct link between datasets.",
      "Qualitative notes and text responses were difficult to compare consistently at scale.",
      "Data lived in separate sources with no unified reporting view.",
    ],
    architectureSteps: [
      "Data integration script (Gemini + Apps Script): normalized addresses, mapped records across sheets, and built a consolidated report.",
      "Sentiment pipeline (OpenAI): scored outbound and inbound messages from -1.0 to 1.0 in batched requests.",
      "Support classifier (OpenAI): categorized voters into Strong Support, Lean Support, Neutral/Unknown, or Negative/Opposed.",
      "Personalized message generator (OpenAI): drafted tailored follow-ups and highlighted practical limits of over-personalization.",
      "Sentiment visualization (Google Sheets): plotted sent vs response sentiment with canvassed/non-canvassed grouping.",
    ],
    skills: [
      "Google Apps Script",
      "REST API integration (OpenAI Chat Completions)",
      "Data normalization and lookup joins",
      "Batch processing with rate limiting",
      "Prompt engineering for sentiment and classification",
      "Spreadsheet charting and analysis",
    ],
    learnings: {
      aiExcels: [
        "Rapid data wrangling and transformations",
        "Converting qualitative text into analyzable metrics",
        "Consistent high-volume classification workflows",
      ],
      aiFallsShort: [
        "Over-personalized message generation was impractical and platform-incompatible",
        "Some AI-heavy solutions added complexity without clear operational value",
      ],
      takeaway:
        "The most valuable result was learning when not to use AI: practical, scalable data workflows beat technically impressive but unrealistic messaging automation.",
    },
    outcomes: [
      "Unified 400+ voter records across three data sources",
      "Converted qualitative SMS responses into quantitative sentiment metrics",
      "Applied consistent support-level classification across the dataset",
      "Produced reusable templates for future data integration projects",
    ],
    materials: [
      "Google Sheets workbook with integrated scripts and outputs",
      "Sentiment scatter-plot dashboard",
      "Example personalized message outputs",
      "Documented scripts for future reuse",
    ],
    reflection:
      "In an 8-hour sprint, AI proved strongest as a data tool for integration and analysis. The message-generation experiment was still valuable because it clarified the difference between technical possibility and practical deployment.",
  },
  {
    slug: "father-presence",
    title: "Adolescent Father Presence & Social Engagement",
    context: "Business Analytics — Tableau Final Project",
    date: "April 2025",
    icon: BarChart3,
    images: [tableauDashboard],
    imageAlt: "Tableau dashboard analyzing father closeness and social engagement",
  },
  {
    slug: "damascus-house",
    title: "Damascus House for Women — Grounds Improvement",
    context: "Eagle Scout Final Service Project",
    date: "March 2023",
    icon: Users,
    images: [damascusHouse],
    imageAlt: "Damascus House grounds improvement — Eagle Scout service project",
  },
  {
    slug: "schedule-change-requests",
    title: "Student Schedule Change Requests via SQL",
    context: "STEM Capstone Project",
    date: "December 2022",
    icon: FolderOpen,
    images: [],
    imageAlt: "SQL-based schedule change request system",
  },
];

