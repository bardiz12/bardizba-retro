const socials = [
  {
    label: "GitHub",
    href: "https://github.com/bardiz12",
    icon: "gh",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/bardizba",
    icon: "in",
  },
  {
    label: "Email",
    href: "mailto:hello@bardiz.my.id",
    icon: "@@",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-primary text-glow mb-8">
          {"## "}find_me.sh
        </h2>

        <div className="border border-primary/50 p-6 bg-card/50">
          <div className="space-y-3">
            <p className="text-muted-foreground text-sm">
              <span className="text-primary">$</span> echo
              &quot;Let&apos;s connect!&quot;
            </p>
            <p className="text-foreground mb-6">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of something great.
            </p>

            <div className="space-y-3 mt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                >
                  <span className="border border-primary/50 px-2 py-1 text-xs text-accent group-hover:border-primary group-hover:bg-primary/10 transition-colors w-10 text-center">
                    {social.icon}
                  </span>
                  <span className="text-sm">{social.label}</span>
                  <span className="text-muted-foreground text-xs ml-auto hidden sm:inline">
                    {social.href.replace("https://", "").replace("mailto:", "")}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
