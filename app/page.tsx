import type { Metadata } from "next";
import { Bus, Car, ChevronDown, ExternalLink, MapPin, TrainFront } from "lucide-react";
import { ComingSoonHeader } from "@/components/site/ComingSoonHeader";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { History } from "@/components/site/History";
import { PrimeiraVez } from "@/components/site/PrimeiraVez";
import { accessLabel, visibleLocations } from "@/components/site/locations";
import { ComingSoon } from "@/components/site/ComingSoon";
import { ComingSoonFooter, Footer } from "@/components/site/Footer";
import { WhatWeDo } from "@/components/site/WhatWeDo";
import { WhoWeAre } from "@/components/site/WhoWeAre";
import { mvpFlag } from "@/flags";
import { churchJsonLd } from "@/lib/church-schema";
import { isPrivacyPolicyVisible } from "@/lib/privacy-flag";

const MVP_TITLE = "AD Vila Chã | Igreja Evangélica em Vila do Conde";
const MVP_DESCRIPTION =
  "Assembleia de Deus Vila Chã, igreja evangélica em Vila Chã, Vila do Conde e Barcelos: quem somos, ministérios, horários dos cultos e contactos.";

export async function generateMetadata(): Promise<Metadata> {
  // Coming-soon metadata comes from the root layout.
  if (!(await mvpFlag())) return {};

  return {
    title: MVP_TITLE,
    description: MVP_DESCRIPTION,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_PT",
      siteName: "Assembleia de Deus Vila Chã",
      title: MVP_TITLE,
      description: MVP_DESCRIPTION,
    },
    twitter: { card: "summary_large_image", title: MVP_TITLE, description: MVP_DESCRIPTION },
  };
}

export default async function Home() {
  const showMvp = await mvpFlag();
  const showPrivacyLink = await isPrivacyPolicyVisible();

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(churchJsonLd(showMvp)).replace(/</g, "\\u003c"),
        }}
      />
      {showMvp ? <Header /> : <ComingSoonHeader />}

      <main className="flex flex-1 flex-col">
        {showMvp ? (
          <>
            <Hero />
            <WhoWeAre />
            <History />
            <WhatWeDo />
            <PrimeiraVez />
          </>
        ) : (
          <ComingSoon />
        )}

        <section id="onde-estamos" className="border-t py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="eyebrow">Onde estamos</p>
            <h2 className="mt-5 max-w-2xl text-4xl uppercase leading-[1.1] sm:text-5xl">
              Horários das celebrações
            </h2>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {visibleLocations(showMvp).map((loc) => (
                <div key={loc.name} className="surface-card p-8 md:p-10">
                  <h3 className="font-display text-3xl uppercase text-foreground">
                    {loc.name}
                  </h3>
                  <ul className="mt-3 space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span>{loc.address}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex shrink-0 gap-1.5 text-primary">
                        <Car className="h-4 w-4" />
                        {loc.access.publicTransport && <Bus className="h-4 w-4" />}
                      </span>
                      <span>{accessLabel(loc.access)}</span>
                    </li>
                    {loc.access.transport && (
                      <li className="flex items-start gap-2">
                        <span className="mt-1 flex shrink-0 gap-1.5 text-primary">
                          {loc.access.transport.modes.includes("metro") && <TrainFront className="h-4 w-4" />}
                          {loc.access.transport.modes.includes("bus") && <Bus className="h-4 w-4" />}
                        </span>
                        <details className="group min-w-0">
                          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            {loc.access.transport.summary} ·{" "}
                            <span className="inline-flex items-center gap-0.5 whitespace-nowrap text-primary group-hover:underline">
                              Como chegar
                              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                            </span>
                          </summary>
                          <p className="mt-2 text-sm">
                            {loc.access.transport.details}
                            {loc.access.transport.timetable && (
                              <>
                                {" "}
                                <a
                                  href={loc.access.transport.timetable}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 whitespace-nowrap text-primary underline underline-offset-2 hover:no-underline"
                                >
                                  Ver horários
                                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span className="sr-only">(abre o PDF oficial num novo separador)</span>
                                </a>
                              </>
                            )}
                          </p>
                        </details>
                      </li>
                    )}
                  </ul>

                  <dl className="mt-8 divide-y divide-border border-t">
                    {loc.services.map((s) => (
                      <div key={s.day + s.time} className="flex items-baseline gap-4 py-4">
                        <dt className="w-12 shrink-0 font-display text-sm font-extrabold uppercase tracking-widest text-primary">
                          {s.day}
                        </dt>
                        <span className="w-20 shrink-0 font-display text-lg text-foreground">
                          {s.time}
                        </span>
                        <dd className="min-w-0 text-muted-foreground italic">{s.type}</dd>
                      </div>
                    ))}
                  </dl>

                  {showMvp && loc.mvpNote && (
                    <p className="mt-6 text-sm text-muted-foreground">{loc.mvpNote}</p>
                  )}

                  <a
                    href={loc.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary hover:underline"
                  >
                    Ver no mapa →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {showMvp ? <Footer showPrivacyLink={showPrivacyLink} /> : <ComingSoonFooter showPrivacyLink={showPrivacyLink} />}
    </div>
  );
}
