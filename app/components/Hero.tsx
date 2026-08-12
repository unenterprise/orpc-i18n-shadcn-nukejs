import { orpc } from "../lib/rpc/client";
import { useI18n } from "../lib/useI18n";
import LangSwitcher from "./LangSwitcher";
import { Button } from "./ui/button";

// Rendered by both app/pages/index.tsx (default locale, "/") and
// app/pages/[locale]/index.tsx (prefixed locales, e.g. "/fr"). useI18n()
// reads the resolved locale from the request context, so this component
// needs no props — it works correctly regardless of which page renders it.
export default async function Hero() {
    const { t, locale } = useI18n();

    const time = await orpc.time.getCurrent()

    return (
        <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
            {/* Blueprint grid backdrop */}
            <div className="grid-backdrop pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

            {/* Top bar */}
            <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
                <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground">
                    <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                    NUKE&#8202;JS // {t.hero.eyebrow.toUpperCase()}
                </div>
                <nav className="flex items-center gap-5">
                    <a
                        href="https://nukejs.com/docs"
                        className="font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {t.nav.docs.toUpperCase()}
                    </a>
                    <a
                        href="https://github.com/nuke-js/nukejs"
                        className="font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {t.nav.github.toUpperCase()}
                    </a>
                    <LangSwitcher current={locale} />
                </nav>
            </header>

            {/* Hero */}
            <section className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
                {/* HUD corner brackets framing the headline */}
                <div className="relative w-full max-w-3xl px-8 py-14 sm:px-16 sm:py-20">
                    <span className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-primary" />
                    <span className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-primary" />
                    <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-primary" />
                    <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-primary" />

                    <p className="mb-5 font-mono text-xs uppercase tracking-[0.35em] text-primary">
                        {t.hero.eyebrow}
                    </p>

                    <h1
                        className="text-balance font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight sm:text-8xl"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        {t.hero.headline}
                    </h1>

                    <p className="mt-6 font-mono text-lg text-primary sm:text-xl">
                        {t.hero.slug}
                    </p>

                    <p>Server time is {time}</p>

                    <p className="mx-auto mt-6 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {t.hero.body}
                    </p>


                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button href="https://nukejs.com/docs/installation" size="lg">
                            {t.hero.primaryCta}
                        </Button>
                        <Button href="https://nukejs.com/docs" variant="outline" size="lg">
                            {t.hero.secondaryCta}
                        </Button>
                    </div>
                </div>
            </section>

            <footer className="relative z-10 border-t border-border px-6 py-6 text-center font-mono text-xs text-muted-foreground sm:px-10">
                {t.footer.tagline}
            </footer>
        </main>
    );
}