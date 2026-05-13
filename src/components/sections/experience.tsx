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
        <h2 className="font-pixel text-[var(--color-nes-gold)] text-sm sm:text-base mb-8 nes-heading">
          QUEST LOG
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="nes-card p-6">
              {/* Company Name - PROMINENT */}
              <div className="mb-3 pb-3 border-b-2 border-[var(--color-nes-blue)]">
                <h3 className="font-pixel text-[var(--color-nes-gold)] text-[0.6rem] sm:text-xs">
                  {exp.company}
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-2">
                  <span className="text-[var(--color-nes-white)] font-bold text-sm">
                    {exp.role}
                  </span>
                  <span className="text-[var(--color-nes-light-blue)] font-pixel text-[0.45rem] mt-1 sm:mt-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-muted-foreground text-xs mt-1">
                  📍 {exp.location}
                </p>
              </div>

              {/* Quest Objectives */}
              <div className="mb-4">
                <p className="font-pixel text-[0.45rem] text-[var(--color-nes-green)] mb-2">
                  OBJECTIVES COMPLETED:
                </p>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-foreground text-sm flex items-start gap-2">
                      <span className="text-[var(--color-nes-gold)] shrink-0">★</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Equipment/Tech Used */}
              <div className="pt-3 border-t-2 border-[var(--color-nes-blue)]/30">
                <p className="font-pixel text-[0.45rem] text-muted-foreground mb-2">
                  EQUIPMENT:
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs border-2 border-[var(--color-nes-blue)] px-2 py-0.5 text-[var(--color-nes-light-blue)] bg-[var(--color-nes-blue)]/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
