import {
  SiSharp, SiJavascript, SiTypescript, SiPython, SiOpenjdk, SiReact,
  SiNextdotjs, SiVuedotjs, SiJquery, SiMui, SiHtml5, SiCss3, SiTailwindcss,
  SiFramer, SiGooglemaps, SiNodedotjs, SiExpress, SiSocketdotio, SiDotnet,
  SiJsonwebtokens, SiPostgresql, SiMongodb, SiMysql, SiRedis, SiSupabase,
  SiPrisma, SiFirebase, SiOpenai, SiGit, SiGithub, SiGithubactions, SiVercel,
  SiRailway,
} from "react-icons/si";

// `color` is left off for black-and-white logos, which follow the text colour.
const skill = (name, icon, color) => ({ name, icon, color });

const skillGroups = [
  {
    title: "Languages",
    skills: [
      skill("C#", SiSharp, "text-purple-500"),
      skill("JavaScript", SiJavascript, "text-yellow-400"),
      skill("TypeScript", SiTypescript, "text-blue-500"),
      skill("SQL"),
      skill("Python", SiPython, "text-sky-500"),
      skill("Java", SiOpenjdk, "text-orange-500"),
    ],
  },
  {
    title: "Front-End",
    skills: [
      skill("React", SiReact, "text-blue-400"),
      skill("Next.js", SiNextdotjs),
      skill("Vue", SiVuedotjs, "text-green-500"),
      skill("Razor Views", SiDotnet, "text-purple-500"),
      skill("jQuery", SiJquery, "text-blue-500"),
      skill("Material UI", SiMui, "text-blue-500"),
      skill("HTML5", SiHtml5, "text-orange-500"),
      skill("CSS3", SiCss3, "text-blue-500"),
      skill("Tailwind CSS", SiTailwindcss, "text-cyan-400"),
      skill("Framer Motion", SiFramer, "text-pink-500"),
      skill("Google Maps API", SiGooglemaps, "text-green-500"),
    ],
  },
  {
    title: "Back-End (.NET)",
    skills: [
      skill("ASP.NET Core", SiDotnet, "text-purple-500"),
      skill("ASP.NET MVC", SiDotnet, "text-purple-500"),
      skill("Web API"),
      skill("Entity Framework Core"),
      skill("BFF"),
      skill("JWT", SiJsonwebtokens, "text-pink-500"),
    ],
  },
  {
    title: "Back-End (JavaScript)",
    skills: [
      skill("Node.js", SiNodedotjs, "text-green-600"),
      skill("Express.js", SiExpress),
      skill("REST APIs"),
      skill("Socket.IO", SiSocketdotio),
      skill("BullMQ"),
      skill("Webhooks"),
    ],
  },
  {
    title: "Databases",
    skills: [
      skill("SQL Server"),
      skill("PostgreSQL", SiPostgresql, "text-sky-500"),
      skill("MongoDB", SiMongodb, "text-green-500"),
      skill("MySQL", SiMysql, "text-sky-500"),
      skill("Redis", SiRedis, "text-red-500"),
      skill("Supabase", SiSupabase, "text-emerald-500"),
      skill("Prisma ORM", SiPrisma),
      skill("Firebase", SiFirebase, "text-yellow-400"),
    ],
  },
  {
    title: "AI / ML",
    skills: [
      skill("OpenAI API", SiOpenai),
      skill("Azure OpenAI"),
      skill("Amazon Bedrock"),
      skill("RAG"),
      skill("Chatbots"),
      skill("LLM Evaluation"),
      skill("Guardrails"),
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      skill("Microsoft Azure"),
      skill("Git", SiGit, "text-orange-600"),
      skill("GitHub", SiGithub),
      skill("GitHub Actions", SiGithubactions, "text-blue-500"),
      skill("CI/CD Pipelines"),
      skill("Vercel", SiVercel),
      skill("Railway", SiRailway),
    ],
  },
  {
    title: "Architecture, Testing & Practices",
    skills: [
      skill("MVC"),
      skill("Role-Based Access Control"),
      skill("Caching"),
      skill("Background Jobs"),
      skill("Circuit Breaker"),
      skill("Unit Testing"),
      skill("Integration Testing"),
      skill("Agile / Scrum"),
      skill("Code Reviews"),
      skill("Production Support"),
    ],
  },
];

export default skillGroups;
