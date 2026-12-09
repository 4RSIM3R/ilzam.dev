import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/guestay";
import { SectionIntro } from "./section";

export function GuestayFaq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border bg-muted">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionIntro
              kicker="Pertanyaan umum"
              title="Jawaban singkat sebelum kita jadwalkan demo."
            />
          </div>

          <div className="lg:col-span-8">
            <Accordion className="border-t border-border">
              {FAQS.map((faq, i) => (
                <AccordionItem key={faq.question} value={`item-${i}`} className="border-b border-border">
                  <AccordionTrigger className="py-5 text-left font-display text-[1.3rem] font-normal text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-[1.7] text-muted-foreground md:text-[15px]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
