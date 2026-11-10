import { faqs } from "@/data/content";
import SectionHeading from "./SectionHeading";
import { PlusIcon } from "./Icons";
import { reveal } from "@/lib/reveal";

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently asked questions" />
        <div className="divide-y divide-ink/10 border-y border-ink/10" {...reveal()}>
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-xl font-semibold uppercase text-forest transition-colors hover:text-gold-deep [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-forest">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <p className="pb-5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
