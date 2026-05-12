const experiences = [
  {
    role: "Lead Backend Developer",
    company: "Financial Technology Company",
    period: "2022 - Present",
    location: "Jakarta, Indonesia",
    description: [
      "Leading backend development team in building scalable financial systems",
      "Architecting microservices using Golang and PHP (Swoole) for high-performance APIs",
      "Implementing clean architecture patterns and ensuring code quality across the team",
      "Optimizing system performance to handle high-throughput transaction processing",
    ],
    tech: ["Golang", "PHP", "Swoole", "PostgreSQL", "Redis", "Docker"],
  },
  {
    role: "Backend Developer",
    company: "Technology Company",
    period: "2020 - 2022",
    location: "Jakarta, Indonesia",
    description: [
      "Developed and maintained RESTful APIs using Laravel and Node.js",
      "Built real-time features using WebSocket and event-driven architecture",
      "Collaborated with frontend teams to design efficient API contracts",
      "Implemented automated testing and CI/CD pipelines",
    ],
    tech: ["Laravel", "Node.js", "MySQL", "Redis", "Docker", "Git"],
  },
  {
    role: "Fullstack Web Developer",
    company: "Freelance",
    period: "2018 - 2020",
    location: "Indonesia",
    description: [
      "Built custom web applications for various clients using Laravel and Vue.js",
      "Developed decision support systems and database management applications",
      "Handled full project lifecycle from requirements to deployment",
      "Managed multiple concurrent projects with different tech stacks",
    ],
    tech: ["Laravel", "Vue.js", "jQuery", "Bootstrap", "MySQL", "PHP"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-primary text-glow mb-8">
          {"## "}work_history.log
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="border border-primary/50 p-6 bg-card/50 retro-card"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h3 className="text-foreground font-bold text-lg">
                  {exp.role}
                </h3>
                <span className="text-accent text-sm font-mono">
                  {exp.period}
                </span>
              </div>

              <p className="text-muted-foreground text-sm mb-4">
                <span className="text-primary">@</span> {exp.company} •{" "}
                {exp.location}
              </p>

              {/* Description */}
              <ul className="space-y-1 mb-4">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-foreground text-sm">
                    <span className="text-accent mr-2">→</span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-primary/20">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs border border-primary/40 px-2 py-0.5 text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
