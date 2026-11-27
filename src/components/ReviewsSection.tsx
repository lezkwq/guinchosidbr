import { ExternalLink } from "lucide-react";
import { COMPANY, REVIEWS } from "@/data/guincho-sidbr";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="bg-surface-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground uppercase sm:text-3xl lg:text-4xl">
            QUEM JÁ CHAMOU, RECOMENDA
          </h2>
          <div className="mx-auto mt-3.5 h-1 w-14 bg-primary" aria-hidden="true" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.author} delayMs={(index % 3) * 80}>
              <article className="flex h-full flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <div>
                  <blockquote className="text-center text-sm leading-relaxed text-muted-foreground">
                    “{review.text}”
                  </blockquote>
                  {review.detail && (
                    <p className="mt-2 text-center text-xs font-medium text-muted-foreground">
                      {review.detail}
                    </p>
                  )}
                </div>

                <p className="mt-5 border-t border-border pt-3 text-center text-xs font-bold tracking-wide text-foreground">
                  {review.author}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={COMPANY.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand px-7 py-3 text-xs uppercase sm:text-sm"
          >
            VER AVALIAÇÕES NO GOOGLE
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
