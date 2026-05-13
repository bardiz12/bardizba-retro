export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-pixel text-[var(--color-nes-gold)] text-sm sm:text-base mb-8 nes-heading">
          CHARACTER INFO
        </h2>

        <div className="nes-dialog">
          {/* Character Stats Header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[var(--color-nes-blue)]">
            <div className="w-12 h-12 border-2 border-[var(--color-nes-gold)] bg-[var(--color-nes-blue)] flex items-center justify-center">
              <span className="font-pixel text-[var(--color-nes-white)] text-xs">B</span>
            </div>
            <div>
              <p className="font-pixel text-[var(--color-nes-white)] text-[0.6rem]">BARDIZBA Z</p>
              <p className="text-[var(--color-nes-gold)] text-xs mt-1">LV. 6+ Software Engineer</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-foreground text-sm leading-relaxed">
              Hello there! I&apos;m a Software Engineer based in Jakarta, Indonesia.
              I started my journey as a freelance Fullstack Web Developer building
              projects with Laravel and Vue.js.
            </p>

            <p className="text-foreground text-sm leading-relaxed">
              Over the years, I&apos;ve evolved into a Lead Backend Developer,
              specializing in building scalable systems with Golang, PHP (Swoole),
              and modern JavaScript. I&apos;m passionate about clean architecture,
              performance optimization, and solving complex problems.
            </p>

            <p className="text-foreground text-sm leading-relaxed">
              When I&apos;m not coding, you can find me exploring new technologies,
              contributing to open-source projects, or participating in CTF
              competitions.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-6 pt-4 border-t-2 border-[var(--color-nes-blue)]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-nes-gold)] font-pixel text-[0.5rem] w-20">EXP:</span>
                <span className="text-foreground text-sm">6+ years of professional experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-nes-gold)] font-pixel text-[0.5rem] w-20">REPOS:</span>
                <span className="text-foreground text-sm">49+ repositories on GitHub</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-nes-gold)] font-pixel text-[0.5rem] w-20">ROLE:</span>
                <span className="text-foreground text-sm">Leading backend dev at a financial company</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
