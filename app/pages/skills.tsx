import TechCarousel, { type TechItem } from "../components/ui/tech-carousel";
import { SECTION_X, SECTION_Y, SectionHeading } from "../components/ui/section-heading";

// Category → card colour (Google 50 tones) and background-shape colour (the matching 100 tone)
const CATEGORY = {
  frontend: { label: "Frontend", surface: "#F3E8FD", shape: "#E9D2FD" },
  backend: { label: "Backend", surface: "#FEEFE3", shape: "#FEDFC8" },
  ai: { label: "AI & ML", surface: "#E4F7FB", shape: "#CBF0F8" },
  data: { label: "Data & tools", surface: "#FDE7F3", shape: "#FDCFE8" },
} as const;

type Category = keyof typeof CATEGORY;

const tech = (category: Category, name: string, logo: string, headline: string, url: string): TechItem => ({
  name,
  category: CATEGORY[category].label,
  surface: CATEGORY[category].surface,
  shape: CATEGORY[category].shape,
  logo: `/tech/${logo}.svg`,
  headline,
  url,
});

const T = {
  javascript: tech("frontend", "JavaScript", "javascript", "Interactive web apps with JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"),
  typescript: tech("frontend", "TypeScript", "typescript", "Type-safe code with TypeScript", "https://www.typescriptlang.org/"),
  react: tech("frontend", "React", "react", "Component-driven UIs with React", "https://react.dev/"),
  nextjs: tech("frontend", "Next.js", "nextjs", "Full-stack web apps with Next.js", "https://nextjs.org/"),
  html: tech("frontend", "HTML", "html", "Accessible, semantic pages with HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"),
  css: tech("frontend", "CSS", "css", "Responsive layouts with CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"),
  tailwind: tech("frontend", "Tailwind CSS", "tailwindcss", "Consistent styling with Tailwind CSS", "https://tailwindcss.com/"),

  python: tech("backend", "Python", "python", "Scripts, APIs and ML with Python", "https://www.python.org/"),
  fastapi: tech("backend", "FastAPI", "fastapi", "Fast, typed REST APIs with FastAPI", "https://fastapi.tiangolo.com/"),
  flask: tech("backend", "Flask", "flask", "Lightweight web services with Flask", "https://flask.palletsprojects.com/"),
  nodejs: tech("backend", "Node.js", "nodejs", "Server-side JavaScript with Node.js", "https://nodejs.org/"),
  dotnet: tech("backend", ".NET", "dotnet", "Robust backend services with .NET", "https://dotnet.microsoft.com/"),
  spring: tech("backend", "Spring Boot", "springboot", "Production-ready APIs with Spring Boot", "https://spring.io/projects/spring-boot"),
  express: tech("backend", "Express", "express", "Minimal REST APIs with Express", "https://expressjs.com/"),
  java: tech("backend", "Java", "java", "Object-oriented apps with Java", "https://dev.java/"),
  csharp: tech("backend", "C#", "csharp", "Modern, typed backends with C#", "https://learn.microsoft.com/dotnet/csharp/"),

  pytorch: tech("ai", "PyTorch", "pytorch", "Train deep learning models with PyTorch", "https://pytorch.org/"),
  tensorflow: tech("ai", "TensorFlow", "tensorflow", "Build neural networks with TensorFlow", "https://www.tensorflow.org/"),
  sklearn: tech("ai", "scikit-learn", "scikitlearn", "Classic machine learning with scikit-learn", "https://scikit-learn.org/"),
  huggingface: tech("ai", "Hugging Face", "huggingface", "Pretrained models from Hugging Face", "https://huggingface.co/"),
  openai: tech("ai", "OpenAI API", "openai", "LLM-powered features with the OpenAI API", "https://platform.openai.com/"),
  colab: tech("ai", "Colab", "colab", "Experiment in notebooks on Colab", "https://colab.research.google.com/"),

  sql: tech("data", "SQL", "sql", "Query relational data with SQL", "https://en.wikipedia.org/wiki/SQL"),
  postgres: tech("data", "PostgreSQL", "postgresql", "Reliable relational data with PostgreSQL", "https://www.postgresql.org/"),
  mongodb: tech("data", "MongoDB", "mongodb", "Flexible document storage with MongoDB", "https://www.mongodb.com/"),
  redis: tech("data", "Redis", "redis", "Fast caching and queues with Redis", "https://redis.io/"),
  supabase: tech("data", "Supabase", "supabase", "Auth and Postgres in one with Supabase", "https://supabase.com/"),
  git: tech("data", "Git", "git", "Version control and teamwork with Git", "https://git-scm.com/"),
  docker: tech("data", "Docker", "docker", "Consistent environments with Docker", "https://www.docker.com/"),
};

// Two rows, ordered so neighbouring cards (including where each row loops) never share a colour
const rows: TechItem[][] = [
  [T.javascript, T.python, T.pytorch, T.sql, T.typescript, T.fastapi, T.tensorflow, T.postgres, T.react, T.flask, T.sklearn, T.mongodb, T.nextjs, T.nodejs, T.huggingface],
  [T.html, T.dotnet, T.redis, T.openai, T.spring, T.css, T.supabase, T.colab, T.express, T.tailwind, T.git, T.java, T.docker, T.csharp],
];

export default function Skills() {
  return (
    <section data-theme="light" className={`w-full overflow-hidden bg-[#F8F9FA] ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHeading
          title="Tools and technologies I build with"
          subtitle="Languages, frameworks, AI libraries and databases I use across web and machine learning projects."
        />
      </div>

      <TechCarousel rows={rows} />
    </section>
  );
}
