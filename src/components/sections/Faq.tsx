import { faqs } from "@/data/faq";
import { delay } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Perguntas frequentes em acordeão nativo (<details>): acessível e funciona sem JS. */
export function Faq() {
  return (
    <section id="perguntas" className="relative bg-cream py-20 text-charcoal sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          tone="light"
          kicker="Ficou alguma dúvida?"
          title={
            <>
              Perguntas <em>frequentes</em>
            </>
          }
          intro="O que mais perguntam pra gente — do horário ao cachorro-quente."
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              name="faq"
              className="faq-item reveal group rounded-2xl bg-cream-dark/70 ring-1 ring-charcoal/5 open:bg-white open:shadow-lg open:ring-charcoal/10"
              style={delay(Math.min(i, 5) * 70)}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-bold sm:text-lg [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-red text-xl leading-none text-cream transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-muted sm:text-lg">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
