import Link from "next/link";
import { site } from "@/data/site";
import { WhatsAppIcon } from "./Icons";
import PackVisual from "./PackVisual";
import type { Product } from "@/lib/types";

export default function Hero({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="hero-title">
      {/* TODO(owner): replace with a new banner photo of the seven packs when ready. */}
      <div className="overflow-hidden bg-gradient-to-b from-cream-light to-cream">
        <ul className="container-x grid grid-cols-4 items-end gap-2 pt-6 sm:grid-cols-5 sm:gap-3 lg:grid-cols-7">
          {products.map((p, i) => (
            <li
              key={p.handle}
              className={`animate-fade-up ${i % 2 ? "sm:-translate-y-4" : ""} ${i > 4 ? "hidden lg:block" : i > 3 ? "hidden sm:block" : ""}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <Link href={`/products/${p.handle}/`} className="block aspect-[4/5] overflow-hidden rounded-t-2xl transition-transform duration-300 hover:-translate-y-1" aria-label={p.title}>
                <PackVisual product={p} priority={i < 4} size="sm" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative overflow-hidden bg-forest py-12 text-center sm:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_20rem_at_50%_0%,rgb(224_187_112/0.14),transparent)]" />
        <div className="container-x relative">
          <h1 id="hero-title" className="text-5xl text-cream sm:text-7xl lg:text-8xl">
            <span className="block animate-fade-up [animation-delay:150ms]">House-made flavour.</span>
            <span className="block animate-fade-up [animation-delay:300ms]">Zero prep. Pure protein.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl animate-fade-up text-lg font-medium text-gold-light [animation-delay:450ms] sm:text-xl">
            Tender, juicy boneless chicken marinated in real spices and ready in minutes. No chopping, no messy marinating, no flavour compromises.
          </p>
          <div className="mt-8 flex animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:600ms] sm:flex-row">
            <Link href="/products/" className="btn-light">
              Shop flavours now
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-2 border-white/70 text-white hover:bg-white hover:text-forest"
            >
              <WhatsAppIcon className="size-5" /> Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
