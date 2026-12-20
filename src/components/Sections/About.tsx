import SessionBase, { SectionBase } from "./Base";

const About: React.FC<Pick<SectionBase, "id">> = ({ id }) => {
  return (
    <SessionBase id={id} title="About">
      <p className="leading-relaxed text-balance text-foreground/80">
        Full stack and AI engineer with nearly 6 years building and scaling
        web, mobile and AI products in Next.js, React, Node.js and TypeScript,
        with Golang and Python services behind them. I design microservices,
        caching, background data pipelines and AI agent orchestration over
        PostgreSQL, MongoDB, Redis and Kafka, ship them with Docker on AWS, GCP
        and Azure, and keep them healthy with unit testing, TDD and monitoring.
      </p>
    </SessionBase>
  );
};

export default About;
