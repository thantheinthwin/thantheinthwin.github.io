import React from "react";
import SessionBase, { SectionBase } from "./Base";

interface SkillGroup {
  category: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "Next.js",
      "React.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "SSR and hydration",
      "caching and rendering strategies",
      "reusable headless components",
      "Core Web Vitals",
      "SEO",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Golang",
      "Python",
      "FastAPI",
      "REST",
      "GraphQL",
      "gRPC",
      "WebSocket",
      "microservices",
      "background jobs and data pipelines",
    ],
  },
  {
    category: "AI engineering",
    skills: [
      "AI agent orchestration",
      "LLM integration (OpenAI, Claude, Gemini, OpenRouter)",
      "RAG",
      "vector search",
      "evaluations and graders",
      "NumPy",
      "matplotlib",
    ],
  },
  {
    category: "Databases and caching",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "ElasticSearch",
      "Hasura",
      "Supabase",
    ],
  },
  {
    category: "Cloud and DevOps",
    skills: [
      "AWS",
      "GCP",
      "Azure",
      "Docker",
      "CI/CD",
      "self-managed container platforms",
      "Grafana",
      "Prometheus",
      "Loki",
      "Sentry",
      "Git",
    ],
  },
  {
    category: "Quality and leadership",
    skills: [
      "Unit testing",
      "Jest",
      "TDD",
      "SOLID",
      "code review",
      "technical mentoring",
      "Agile delivery",
      "system architecture",
      "AI-assisted development (Claude Code, OpenAI Codex)",
    ],
  },
];

const Skills: React.FC<Pick<SectionBase, "id">> = ({ id }) => (
  <SessionBase id={id} title="Skills">
    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
      {skillGroups.map(({ category, skills }) => (
        <div key={category} className="flex flex-col gap-4 items-start">
          <h3 className="text-xs font-semibold text-primary tracking-wide uppercase">
            {category}
          </h3>
          <div className="flex flex-wrap gap-2 text-sm">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-muted-foreground/30 px-2 py-1 rounded text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </SessionBase>
);

export default Skills;
