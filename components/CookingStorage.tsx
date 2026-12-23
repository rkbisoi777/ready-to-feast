import { bestWith, cooking, storage } from "@/data/content";
import { reveal } from "@/lib/reveal";

export default function CookingStorage({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-labelledby="cook-title" className={compact ? "" : "section bg-forest text-white"}>
      <div className={compact ? "" : "container-x"}>
        {!compact && (
          <div className="mb-10 text-center" {...reveal()}>
            <p className="eyebrow mb-3 !text-gold-light">Ready to cook marinade, fresh to your door</p>
            <h2 id="cook-title" className="text-4xl text-cream sm:text-5xl">Cooking &amp; storage</h2>
          </div>
        )}
        {!compact && (
          <figure className="mx-auto mb-10 max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl shadow-black/30" {...reveal()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/pack-front-back.webp"
              alt="Ready to Feast marinated chicken pack: front with the RTF logo, back with cooking, storage and serving instructions"
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </figure>
        )}
        <div className="grid gap-6 md:grid-cols-2">
          <div {...reveal(1, 120)} className={`rounded-2xl p-7 ${compact ? "bg-cream" : "bg-white/5 ring-1 ring-white/15"}`}>
            <h3 id={compact ? "cook-title" : undefined} className={`text-3xl ${compact ? "" : "text-gold-light"}`}>Cooking instructions</h3>
            <dl className="mt-4 space-y-4">
              {cooking.map((c) => (
                <div key={c.title}>
                  <dt className="font-semibold">{c.title}</dt>
                  <dd className={compact ? "text-muted" : "text-white/80"}>{c.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div {...reveal(2, 120)} className={`rounded-2xl p-7 ${compact ? "bg-cream" : "bg-white/5 ring-1 ring-white/15"}`}>
            <h3 className={`text-3xl ${compact ? "" : "text-gold-light"}`}>Storage instructions</h3>
            <ul className={`mt-4 list-disc space-y-2 pl-5 ${compact ? "text-muted" : "text-white/80"}`}>
              {storage.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <h3 className={`mt-6 text-2xl ${compact ? "" : "text-gold-light"}`}>Best with</h3>
            <ul className={`mt-2 list-disc space-y-1 pl-5 ${compact ? "text-muted" : "text-white/80"}`}>
              {bestWith.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
