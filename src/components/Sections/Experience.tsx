import { Expand } from "lucide-react";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { RichText } from "../ui/rich-text";
import SessionBase, { SectionBase } from "./Base";

interface Experience {
  date: string;
  title: string;
  company: string;
  location: string;
  summary: string;
  tech: string[];
  details: {
    responsibilities: string[];
    achievements: string[];
    projects?: string[];
    teamSize?: string;
    methodologies?: string[];
  };
}

const experienceData: Experience[] = [
  {
    date: "Nov 2025 – Oct 2026",
    title: "Lead Software Engineer",
    company: "Six Atomic",
    location: "Bangkok",
    summary:
      "Led the AI orchestration platform, building the service harness through OpenRouter with evaluations and graders in Python and FastAPI and steering the team’s optimization by those scores, <b>cutting system cost by 70%</b> on very large data processing.",
    tech: [
      "Python",
      "FastAPI",
      "TypeScript",
      "NumPy",
      "matplotlib",
      "OpenRouter",
      "Docker",
      "Claude Code",
      "OpenAI Codex",
    ],
    details: {
      responsibilities: [
        "Set engineering standards with TDD suites and SOLID patterns for coding agents (Claude Code, OpenAI Codex) and coached senior engineers through code reviews, loop and graph engineering, and AI-assisted development.",
      ],
      achievements: [
        "Resolved performance bottlenecks with DevOps and system architecture analysis and chunked processing of user data in Python and NumPy alongside the platform team, <b>halving response time (2x faster)</b> and raising processing capacity under load.",
        "Owned the Garment Generation Agentic Engine, one of three core platform pillars, building it in Python and TypeScript with the product team after ramping up into a math-heavy domain in 3 months, <b>cutting pattern creation from 2–4 weeks to 5 minutes</b>.",
      ],
    },
  },
  {
    date: "Jun 2024 – Nov 2025",
    title: "Senior Full Stack Developer",
    company: "Empire Pixel",
    location: "Remote",
    summary:
      "Built a Next.js and React Native product on a Node.js backend with unified Android/iOS payment APIs and a web-to-native bridge, setting the team’s cross-platform standards, <b>serving 800+ dynamic pages off a single VPS</b>.",
    tech: [
      "Next.js",
      "React Native",
      "React.js",
      "TypeScript",
      "Node.js",
      "Payload CMS",
      "Redis",
      "Docker",
      "Grafana",
      "Prometheus",
      "Loki",
      "Sentry",
      "GCP",
      "Azure",
      "vector search",
    ],
    details: {
      responsibilities: [
        "Improved Core Web Vitals and SEO and set up monitoring with Grafana, Prometheus, Loki and Sentry while leading code reviews on clean-code standards.",
      ],
      achievements: [
        "Built a RAG-powered content automation platform integrating multiple LLM APIs with vector search and background generation jobs, leading its architecture decisions and code reviews, <b>increasing output by 700% and cutting cost from $1,000 to $5 per 100 posts</b>.",
        "Researched and designed an infrastructure migration off GCP and Azure to a self-managed Docker container platform with the CTO, <b>cutting hosting cost from about $2,000 to $900 per month</b>.",
      ],
    },
  },
  {
    date: "Mar 2021 – May 2024",
    title: "Full Stack Software Engineer",
    company: "BigBee",
    location: "Yangon, Myanmar",
    summary:
      "Built reusable headless React components and applied SSR, hydration, caching and rendering strategies in Next.js with the frontend team, giving users faster, more consistent pages on a scalable frontend.",
    tech: [
      "Next.js",
      "React.js",
      "React Native",
      "TypeScript",
      "RxJS",
      "Golang",
      "PostgreSQL",
      "Hasura",
      "Redis",
      "GraphQL",
      "Docker",
    ],
    details: {
      responsibilities: [
        "Built Golang middlewares, request pipelines and context handling over PostgreSQL and Hasura, evaluating new technologies with the team.",
      ],
      achievements: [
        "Designed Redis-backed data pipelines and caching for the product’s services with the backend team, improving scalability for growing traffic.",
      ],
    },
  },
  {
    date: "2021",
    title: "Quality Assurance Engineer - Intern",
    company: "Armor Piercing Indie Games Production",
    location: "Australia",
    summary:
      "Contributed to game development and UI/UX improvements using C# and Unity, enhancing player experience and maintaining high code quality through version control and code reviews.",
    tech: ["C#", "Unity", "Sourcetree"],
    details: {
      responsibilities: [
        "Conducted comprehensive testing of game features and functionality",
        "Identified and reported bugs with detailed reproduction steps",
        "Collaborated with development team to improve UI/UX design",
        "Participated in code reviews and quality assurance processes",
        "Maintained version control using Git and Sourcetree",
        "Created and executed test plans for new game features",
      ],
      achievements: [
        "Reduced critical bug reports by 30% through proactive testing",
        "Improved game performance by optimizing Unity scripts",
        "Enhanced player experience through UI/UX improvements",
        "Successfully contributed to 2 game releases",
        "Received positive feedback for attention to detail and thorough testing",
      ],
      projects: [
        "Game Testing Framework",
        "UI/UX Enhancement Project",
        "Performance Optimization Initiative",
      ],
      teamSize: "4 developers",
      methodologies: ["Waterfall", "Manual Testing", "Code Review"],
    },
  },
];

const Experience: React.FC<Pick<SectionBase, "id">> = ({ id }) => {
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleExperienceClick = (experience: Experience) => {
    setSelectedExperience(experience);
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setSelectedExperience(null);
  };

  return (
    <SessionBase id={id} title="Professional Experience">
      <div className="space-y-10">
        {experienceData.map((exp) => (
          <div
            className="flex flex-col md:flex-row items-start gap-x-6 gap-y-2"
            key={exp.title + exp.company}
          >
            <div className={`min-w-30 text-muted-foreground`}>{exp.date}</div>
            <div className="grid gap-1">
              <div className="flex justify-between items-start">
                <div className="grid gap-1">
                  <h3 className="font-semibold">{exp.title}</h3>
                  <div className="flex flex-col md:flex-row gap-1">
                    <span className="text-sm text-muted-foreground">
                      {exp.company}
                    </span>
                    <span className="text-sm text-muted-foreground hidden md:block">
                      -
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {exp.location}
                    </span>
                  </div>
                </div>
                <button
                  className="p-2 rounded-md hover:bg-muted-foreground/10 cursor-pointer"
                  onClick={() => handleExperienceClick(exp)}
                  aria-label={`View more details about ${exp.title} at ${exp.company}`}
                >
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="text-sm my-2 text-foreground/80">
                <RichText text={exp.summary} className="lg:leading-6" />
              </div>
              <div className="text-xs text-muted-foreground lg:leading-6">
                {exp.tech.join(" • ")}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Single Dialog Instance */}
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="max-h-[90vh] md:min-w-3xl md:max-h-[80vh] overflow-y-auto">
          {selectedExperience && (
            <>
              <DialogHeader className="text-left">
                <DialogTitle>{selectedExperience.title}</DialogTitle>
                <DialogDescription className="text-xs">
                  {selectedExperience.company} • {selectedExperience.location} •{" "}
                  {selectedExperience.date}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Summary</h4>
                  <p className="text-sm text-muted-foreground">
                    <RichText text={selectedExperience.summary} />
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-1">
                    {selectedExperience.details.responsibilities.map(
                      (responsibility, index) => (
                        <li
                          key={index}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1">•</span>
                          <RichText text={responsibility} />
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">
                    Key Achievements
                  </h4>
                  <ul className="space-y-1">
                    {selectedExperience.details.achievements.map(
                      (achievement, index) => (
                        <li
                          key={index}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1">•</span>
                          <RichText text={achievement} />
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                {selectedExperience.details.projects && (
                  <div>
                    <h4 className="font-semibold text-sm mb-2">
                      Notable Projects
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExperience.details.projects.map(
                        (project, index) => (
                          <span
                            key={index}
                            className="text-xs bg-muted px-2 py-1 rounded"
                          >
                            {project}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {(selectedExperience.details.teamSize ||
                  selectedExperience.details.methodologies) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedExperience.details.teamSize && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Team Size</h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedExperience.details.teamSize}
                      </p>
                    </div>
                  )}

                  {selectedExperience.details.methodologies && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2">
                        Methodologies
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedExperience.details.methodologies.map(
                          (methodology, index) => (
                            <span
                              key={index}
                              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                            >
                              {methodology}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </div>
                )}

                <div>
                  <h4 className="font-semibold text-sm mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedExperience.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="text-xs bg-secondary px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SessionBase>
  );
};

export default Experience;
