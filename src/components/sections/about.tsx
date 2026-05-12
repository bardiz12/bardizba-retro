export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-primary text-glow mb-8">
          {"## "}about_me.md
        </h2>

        <div className="border border-primary/50 p-6 bg-card/50 space-y-4">
          <p className="text-foreground leading-relaxed">
            Hello there! I&apos;m a Software Engineer based in Jakarta, Indonesia.
            I started my journey as a freelance Fullstack Web Developer building
            projects with Laravel and Vue.js.
          </p>

          <p className="text-foreground leading-relaxed">
            Over the years, I&apos;ve evolved into a Lead Backend Developer,
            specializing in building scalable systems with Golang, PHP (Swoole),
            and modern JavaScript. I&apos;m passionate about clean architecture,
            performance optimization, and solving complex problems.
          </p>

          <p className="text-foreground leading-relaxed">
            When I&apos;m not coding, you can find me exploring new technologies,
            contributing to open-source projects, or participating in CTF
            competitions.
          </p>

          <div className="mt-6 pt-4 border-t border-primary/30">
            <p className="text-muted-foreground text-sm">
              <span className="text-accent">→</span> 6+ years of professional
              experience
            </p>
            <p className="text-muted-foreground text-sm">
              <span className="text-accent">→</span> 49+ repositories on GitHub
            </p>
            <p className="text-muted-foreground text-sm">
              <span className="text-accent">→</span> Currently leading backend
              development at a financial company
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
