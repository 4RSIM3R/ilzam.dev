import { OUTCOMES } from "@/lib/guestay";
import { cn } from "@/lib/utils";
import { SectionIntro, sectionClass } from "./section";

// Section 5: Crisp, non-technical 3-column executive outcomes for Owner, GM/FO, and Finance.
export function OutcomesSection() {
  return (
    <section id="manfaat" className={sectionClass}>
      <SectionIntro
        kicker="Manfaat untuk tim Anda"
        title="Dibangun untuk Owner, GM, Front Office, hingga Accounting."
      />

      <div className="mt-14 grid divide-y divide-border border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:py-12">
        {OUTCOMES.map((item, idx) => (
          <div
            key={item.who}
            className={cn(
              "py-8 lg:py-0",
              idx === 0 && "lg:pr-8",
              idx === 1 && "lg:px-8",
              idx === 2 && "lg:pl-8",
            )}
          >
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand uppercase">{item.who}</p>
            <h3 className="mt-3 font-display text-2xl leading-snug font-normal text-foreground">{item.title}</h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
