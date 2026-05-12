export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-3xl w-full">
        {/* ASCII Art Header */}
        <div className="ascii-art mb-8 text-center overflow-hidden">
          {`
 ██████╗  █████╗ ██████╗ ██████╗ ██╗███████╗██████╗  █████╗ 
 ██╔══██╗██╔══██╗██╔══██╗██╔══██╗██║╚══███╔╝██╔══██╗██╔══██╗
 ██████╔╝███████║██████╔╝██║  ██║██║  ███╔╝ ██████╔╝███████║
 ██╔══██╗██╔══██║██╔══██╗██║  ██║██║ ███╔╝  ██╔══██╗██╔══██║
 ██████╔╝██║  ██║██║  ██║██████╔╝██║███████╗██████╔╝██║  ██║
 ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝╚══════╝╚═════╝ ╚═╝  ╚═╝
          `}
        </div>

        {/* Terminal-style intro */}
        <div className="border border-primary/50 p-6 bg-card/50">
          <div className="flex items-center gap-2 mb-4 border-b border-primary/30 pb-2">
            <span className="w-3 h-3 bg-destructive inline-block" />
            <span className="w-3 h-3 bg-accent inline-block" />
            <span className="w-3 h-3 bg-primary inline-block" />
            <span className="ml-2 text-muted-foreground text-xs">
              bardizba@jakarta:~
            </span>
          </div>

          <div className="space-y-2 text-sm md:text-base">
            <p className="text-muted-foreground">
              <span className="text-primary">$</span> whoami
            </p>
            <p className="text-foreground text-glow text-lg md:text-xl font-bold">
              Bardizba Z
            </p>

            <p className="text-muted-foreground mt-4">
              <span className="text-primary">$</span> cat role.txt
            </p>
            <p className="text-foreground">
              Lead Backend Developer
            </p>

            <p className="text-muted-foreground mt-4">
              <span className="text-primary">$</span> cat location.txt
            </p>
            <p className="text-foreground">
              Jakarta, Indonesia 🇮🇩
            </p>

            <p className="text-muted-foreground mt-4">
              <span className="text-primary">$</span> cat intro.txt
            </p>
            <p className="text-foreground leading-relaxed">
              Software Engineer with 6+ years of professional experience.
              Currently working as Lead Developer (Back-End) in a Financial
              Company. Passionate about solving real-world problems through
              code.
            </p>

            <p className="text-muted-foreground mt-4">
              <span className="text-primary">$</span>{" "}
              <span className="blink">▊</span>
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="text-center mt-8 text-muted-foreground text-xs animate-bounce">
          [ scroll down ]
        </div>
      </div>
    </section>
  );
}
