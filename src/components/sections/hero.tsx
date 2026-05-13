export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-3xl w-full text-center">
        {/* NES Title Screen */}
        <div className="mb-12">
          {/* Pixel stars decoration */}
          <div className="flex justify-center gap-4 mb-6">
            <span className="pixel-star" />
            <span className="pixel-star" />
            <span className="pixel-star" />
          </div>

          <h1 className="font-pixel text-[var(--color-nes-gold)] text-xl sm:text-3xl md:text-4xl mb-4 leading-relaxed">
            BARDIZBA Z
          </h1>

          <div className="flex justify-center gap-4 mb-8">
            <span className="pixel-star" />
            <span className="pixel-star" />
            <span className="pixel-star" />
          </div>
        </div>

        {/* NES Dialog Box - Character Info */}
        <div className="nes-dialog max-w-xl mx-auto text-left">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-[var(--color-nes-gold)] font-pixel text-[0.5rem] shrink-0 mt-1">
                CLASS:
              </span>
              <span className="text-[var(--color-nes-white)] text-sm font-bold">
                Lead Backend Developer
              </span>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-[var(--color-nes-gold)] font-pixel text-[0.5rem] shrink-0 mt-1">
                BASE:
              </span>
              <span className="text-[var(--color-nes-white)] text-sm">
                Jakarta, Indonesia 🇮🇩
              </span>
            </div>

            <div className="nes-separator my-4" />

            <p className="text-foreground text-sm leading-relaxed">
              Software Engineer with 6+ years of professional experience.
              Currently working as Lead Developer (Back-End) in a Financial
              Company. Passionate about solving real-world problems through
              code.
            </p>
          </div>
        </div>

        {/* Press Start prompt */}
        <div className="mt-10 font-pixel text-[0.6rem] text-[var(--color-nes-white)] blink-slow">
          ▼ PRESS START ▼
        </div>
      </div>
    </section>
  );
}
