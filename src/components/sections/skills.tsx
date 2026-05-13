import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "LANGUAGES",
    icon: "⚔️",
    skills: ["Golang", "PHP", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "FRAMEWORKS",
    icon: "🛡️",
    skills: ["Laravel", "Swoole", "Vue.js", "React", "Next.js", "Express"],
  },
  {
    title: "TOOLS",
    icon: "🔧",
    skills: ["Docker", "Git", "Redis", "PostgreSQL", "MySQL", "Linux"],
  },
  {
    title: "PRACTICES",
    icon: "📜",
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
        <h2 className="font-pixel text-[var(--color-nes-gold)] text-sm sm:text-base mb-8 nes-heading">
          SKILL TREE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div key={category.title} className="nes-card p-5">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-[var(--color-nes-blue)]">
                <span className="text-lg">{category.icon}</span>
                <h3 className="font-pixel text-[var(--color-nes-gold)] text-[0.5rem]">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-[var(--color-nes-blue)] text-[var(--color-nes-white)] hover:bg-[var(--color-nes-blue)] hover:text-white transition-colors cursor-default text-xs"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
