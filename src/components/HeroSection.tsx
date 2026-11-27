import { MapPin } from "lucide-react";
import sidbrHero from "@/assets/sidbr-hero-desktop.png";
import sidbrHeroMobile from "@/assets/sidbr-hero-mobile.jpg";
import { COMPANY } from "@/data/guincho-sidbr";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function HeroSection() {
  return (
    <>
      <section id="inicio" className="w-full overflow-hidden bg-surface-black">
        <div className="relative flex min-h-[calc(100svh-4rem)] items-center lg:min-h-[min(720px,calc(100svh-4rem))]">
          <img
            src={sidbrHeroMobile}
            alt="Guincho transportando um automóvel"
            fetchPriority="high"
            className="animate-hero-zoom absolute inset-0 h-full w-full object-cover object-center md:hidden"
          />
          <img
            src={sidbrHero}
            alt="Guincho transportando um automóvel"
            fetchPriority="high"
            className="animate-hero-zoom absolute inset-0 hidden h-full w-full object-cover object-[58%_55%] md:block"
          />
          <div className="hero-overlay absolute inset-0" aria-hidden="true" />

          <div className="relative z-10 w-full px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-surface-black/65 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-primary uppercase backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                Guincho e transporte de veículos
              </div>

              <div className="border-l-4 border-primary pl-4 sm:pl-5">
                <h1 className="text-3xl font-extrabold tracking-tight text-secondary-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  GUINCHO SID BR: TRANSPORTE DE VEÍCULOS EM JOINVILLE
                </h1>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary-foreground/90 sm:text-lg">
                Precisa transportar um veículo? Entre em contato com o Guincho SID BR para consultar
                o atendimento em Joinville.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand px-7 py-3.5 text-sm uppercase sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  CHAMAR NO WHATSAPP
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-xs font-medium text-secondary-foreground/80 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{COMPANY.addressShort}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Serviços e contato"
        className="border-b border-border bg-background shadow-xs"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="text-base font-bold tracking-tight text-foreground sm:text-lg lg:text-xl">
              GUINCHO E TRANSPORTE DE VEÍCULOS
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Atendimento em Joinville - SC</p>
          </div>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand shrink-0 px-6 py-2.5 text-xs uppercase sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            CHAMAR NO WHATSAPP
          </a>
        </div>
      </section>
    </>
  );
}
