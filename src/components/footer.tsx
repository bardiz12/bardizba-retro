export function Footer() {
  return (
    <footer className="border-t border-primary/30 py-6 px-4">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-muted-foreground text-xs">
          <span className="text-primary">©</span> {new Date().getFullYear()}{" "}
          Bardizba Z. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs">
          Built with{" "}
          <span className="text-accent">Next.js</span> +{" "}
          <span className="text-accent">shadcn/ui</span> |{" "}
          <span className="text-primary">retro theme v1.0</span>
        </p>
      </div>
    </footer>
  );
}
