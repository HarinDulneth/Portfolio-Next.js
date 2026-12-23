import ProjectCarousel, { type CarouselProject } from "../components/ui/project-carousel";
import { HEADER_GAP, SECTION_X, SECTION_Y, SectionHeading } from "../components/ui/section-heading";

const sampleDescription1 = [
  "The Bus Tracking System is a responsive web app that helps commuters see live bus locations, routes, and ETA information in a clear, map‑based interface. It aims to reduce uncertainty around arrival times and make daily travel planning smoother on both desktop and mobile.",
  "Built with reusable components and clean, scalable code, the project focuses on real‑time data handling, performance, and a straightforward user experience. It demonstrates my ability to create practical, data‑driven interfaces that are reliable, easy to use, and ready for future enhancements",
];

const sampleDescription2 = [
  "CuraNex is an advanced AI‑driven demand forecasting and inventory optimization platform built to predict future stock requirements and streamline supply chains. It features interactive data visualizations, automated anomaly alerts, and proactive inventory reorder recommendations designed to make complex data instantly digestible.",
  "The platform is engineered with a robust machine learning pipeline, utilizing an ensemble of deep sequence models and tree‑based gradient boosting architectures. Custom technical implementations—such as memory‑efficient recursive feature engineering and a fully responsive, glassmorphism‑inspired dashboard—demonstrate my ability to ship scalable, end‑to‑end ML solutions.",
];

const sampleDescription3 = [
  "AcademiTrend is a Flask-based API that predicts university course enrollments and academic pathway trends, returning clean, structured JSON for use in dashboards and client apps. It focuses on helping institutions understand future demand across faculties and programs through simple, well-documented endpoints.",
  "The API combines classic machine learning and time-series models (e.g., regression, ensembles, and forecasting methods) to generate reliable predictions and trend summaries. Its modular design, clear API contracts, and reproducible model pipeline highlight my ability to build practical, production-ready data services.",
];

const sampleDescription4 = [
  "CodeMart is a modern e‑commerce web app designed to make discovering and purchasing products fast, intuitive, and visually engaging. It provides a clean, responsive interface with featured products, clear categories, and a guided “How it works” section that walks users through browsing, adding items to the cart, and completing their order. The experience is optimized for both desktop and mobile, so users can shop comfortably on any device.",
  "The project combines thoughtful UX with solid front‑end engineering, using reusable components, consistent styling, and a scalable layout system. Emphasis on performance, clean code, and modular CSS makes CodeMart a strong example of my ability to build polished, production‑ready user interfaces.",
];

const sampleDescription5 = [
  "Nexus is a collaborative canvas web app built for brainstorming, diagramming, and visual note‑taking in one place. It helps users sketch flows, map system architecture, and organize ideas on an infinite canvas, wrapped in a clean, responsive interface. GitHub sign‑in keeps onboarding simple while making the workspace feel personal and secure.",
  "Built with Next.js, React, and Tailwind, Nexus focuses on a polished UX with reusable components and consistent styling. It also integrates modern canvas/diagram tooling to keep interactions smooth and fast, even as boards grow in complexity. Overall, the project showcases my ability to combine authentication, UI engineering, and interactive front‑end features into a production‑ready experience.",
];

const projects: CarouselProject[] = [
  {
    name: "Trowd",
    tagline: "Real Time Transit Intelligence Platform",
    description: sampleDescription1[0],
    image: "/projects/trowd.jpg",
    imagePosition: "70% 50%",
    sourceUrl: "https://github.com/Crowd-Based-Bus-Tracking-System",
  },
  {
    name: "CuraNex",
    tagline: "AI Demand Forecasting & Inventory Optimization Platform",
    description: sampleDescription2[0],
    image: "/projects/curanex-v2.jpg",
    imagePosition: "55% 60%",
    sourceUrl: "https://github.com/CuraNex",
  },
  {
    name: "AcademiTrend",
    tagline: "Academic Analytics & Career Prediction Platform",
    description: sampleDescription3[0],
    image: "/projects/academitrend-v2.jpg",
    imagePosition: "55% 50%",
    sourceUrl: "https://github.com/HarinDulneth/Acedemi-Trend-API.git",
  },
  {
    name: "CodeMart",
    tagline: "Digital Project Marketplace",
    description: sampleDescription4[0],
    image: "/projects/codemart.jpg",
    imagePosition: "50% 40%",
    sourceUrl: "https://github.com/HarinDulneth/CodeMart.git",
  },
  {
    name: "Nexus",
    tagline: "Project Management System",
    description: sampleDescription5[0],
    image: "/projects/nexus.jpg",
    imagePosition: "50% 50%",
    sourceUrl: "https://github.com/Nexus-PM-System",
  },
];

export default function Projects() {
  return (
    <div data-theme="light" className={`w-full bg-[#F8F9FA] ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHeading
          title="Things I've built"
          subtitle="From real-time transit tracking to AI demand forecasting. Select a card to read more about each project."
        />
      </div>

      <div className={HEADER_GAP}>
        <ProjectCarousel projects={projects} />
      </div>
    </div>
  );
}
