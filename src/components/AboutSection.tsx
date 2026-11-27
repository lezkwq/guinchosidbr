import { COMPANY } from "@/data/guincho-sidbr";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function AboutSection() {
  return (
    <section id="sobre" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground uppercase sm:text-3xl lg:text-4xl">
            SOBRE O GUINCHO SID BR
          </h2>
          <div className="mx-auto mt-3.5 h-1 w-14 bg-primary" aria-hidden="true" />
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <Reveal className="space-y-4 text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p className="font-medium text-foreground">
              O Guincho SID BR é um serviço de transporte de veículos em Joinville - SC.
            </p>
            <p>
              Para consultar o atendimento, entre em contato pelo telefone ou WhatsApp e informe os
              detalhes do transporte que você precisa.
            </p>
            <p>O Guincho SID BR está localizado no bairro Profipo, em Joinville.</p>
          </Reveal>
          <Reveal delayMs={100} className="mt-7 text-center">
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand px-7 py-3 text-sm uppercase"
            >
              <WhatsAppIcon className="h-5 w-5" />
              FALAR COM O SID BR
            </a>
          </Reveal>
        </div>

        {/* Service and location indicators retain the reference's split color treatment. */}
        <Reveal delayMs={150} className="mt-14">
          <div className="grid grid-cols-1 overflow-hidden rounded-lg shadow-md sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center bg-primary px-6 py-9 text-center text-primary-foreground sm:py-10">
              <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">TRANSPORTE</span>
              <span className="mt-2 text-xs font-semibold tracking-wider uppercase sm:text-sm">
                {COMPANY.service}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center bg-surface-charcoal px-6 py-9 text-center text-secondary-foreground sm:py-10">
              <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">JOINVILLE</span>
              <span className="mt-2 text-xs font-medium text-secondary-foreground/85 sm:text-sm">
                {COMPANY.region}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
