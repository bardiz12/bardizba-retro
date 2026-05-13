const socials = [
  {
    label: "GitHub",
    href: "https://github.com/bardiz12",
    icon: "⚔️",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/bardizba",
    icon: "🛡️",
  },
  {
    label: "Email",
    href: "mailto:hello@bardiz.my.id",
    icon: "✉️",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-pixel text-[var(--color-nes-gold)] text-sm sm:text-base mb-8 nes-heading">
          SAVE POINT
        </h2>

        <div className="nes-dialog">
          <p className="text-foreground text-sm mb-6 leading-relaxed">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of something great. Choose your action:
          </p>

          <div className="space-y-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 border-2 border-[var(--color-nes-blue)] hover:border-[var(--color-nes-gold)] transition-colors group bg-background/50"
              >
                <span className="text-lg">{social.icon}</span>
                <div className="flex-1">
                  <span className="font-pixel text-[0.5rem] text-[var(--color-nes-white)] group-hover:text-[var(--color-nes-gold)] transition-colors">
                    {social.label}
                  </span>
                  <span className="text-muted-foreground text-xs ml-3 hidden sm:inline">
                    {social.href.replace("https://", "").replace("mailto:", "")}
                  </span>
                </div>
                <span className="text-[var(--color-nes-gold)] font-pixel text-[0.5rem] opacity-0 group-hover:opacity-100 transition-opacity">
                  ▶
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
