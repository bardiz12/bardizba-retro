import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "languages",
    skills: ["Golang", "PHP", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "frameworks",
    skills: ["Laravel", "Swoole", "Vue.js", "React", "Next.js", "Express"],
  },
  {
    title: "tools",
    skills: ["Docker", "Git", "Redis", "PostgreSQL", "MySQL", "Linux"],
  },
  {
    title: "practices",
    skills: [
      "Clean Architecture",
      "REST API",
      "Microservices",
      "CI/CD",
      "TDD",
      "Agile",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-primary text-glow mb-8">
          {"## "}tech_stack.json
        </h2>

        <div className="border border-primary/50 p-6 bg-card/50">
          <pre className="text-xs text-muted-foreground mb-4">
            {`{`}
          </pre>

          {skillCategories.map((category, idx) => (
            <div key={category.title} className="mb-6 last:mb-0">
              <p className="text-accent text-sm mb-2 ml-4">
                &quot;{category.title}&quot;: [
              </p>
              <div className="flex flex-wrap gap-2 ml-8">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-primary/50 text-foreground hover:bg-primary hover:text-background transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
              <p className="text-accent text-sm mt-2 ml-4">
                ]{idx < skillCategories.length - 1 ? "," : ""}
              </p>
            </div>
          ))}

          <pre className="text-xs text-muted-foreground">
            {`}`}
          </pre>
        </div>
      </div>
    </section>
  );
}
