export function Footer() {
  return (
    <footer className="border-t-4 border-[var(--color-nes-blue)] py-6 px-4 bg-background">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-muted-foreground text-xs">
          <span className="text-[var(--color-nes-gold)]">©</span>{" "}
          {new Date().getFullYear()} Bardizba Z. All rights reserved.
        </p>
        <p className="font-pixel text-[0.4rem] text-muted-foreground">
          BUILT WITH{" "}
          <span className="text-[var(--color-nes-red)]">NEXT.JS</span> +{" "}
          <span className="text-[var(--color-nes-blue)]">SHADCN</span>{" "}
          | NES THEME v1.0
        </p>
      </div>
    </footer>
  );
}
