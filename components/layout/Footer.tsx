export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-background py-12 pb-28 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6 text-center">
          {/* Logo/Brand */}
          <div className="text-3xl font-black tracking-tighter">
            SOLUTEC<span className="text-accent">GY</span>
          </div>

          {/* Tagline */}
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted md:text-base">
            Sistemas Web · Automatización · IA
          </p>

          <div className="mx-auto h-0.5 w-12 bg-accent/30" />

          {/* Copyright */}
          <p className="text-sm text-muted">
            © {currentYear} Solutecgy. Guatemala.
          </p>
        </div>
      </div>
    </footer>
  );
}
