import Link from "next/link";
import { site } from "@/data/site";
import { ArrowIcon, DumbbellIcon, LeafIcon, NoOilIcon, TimerIcon, WhatsAppIcon } from "./Icons";

const badges = [
  { Icon: TimerIcon, label: "Ready in 15 mins" },
  { Icon: DumbbellIcon, label: "High protein" },
  { Icon: NoOilIcon, label: "No added oil" },
  { Icon: LeafIcon, label: "No added preservatives" },
];

function Badges({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-4 ${className}`}>
      {badges.map(({ Icon, label }) => (
        <li key={label} className="flex flex-col items-center gap-2 px-1 text-center text-xs font-medium leading-tight sm:text-sm">
          <Icon className="size-8 text-gold-light sm:size-9" />
          {label}
        </li>
      ))}
    </ul>
  );
}

function WhatsAppButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn border-2 border-cream/60 text-cream hover:bg-cream hover:text-forest ${className}`}
    >
      <WhatsAppIcon className="size-5" /> Order on WhatsApp
    </a>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-forest text-cream">
      {/* Phones get a tall photo with the text on its empty top; tablet up gets the wide photo with the text on the left. */}
      <div className="relative min-h-[calc(100vw*16/9)] overflow-hidden md:flex md:min-h-[34rem] md:items-center lg:min-h-[40rem]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/images/hero/wok-right-chevron-960.webp 960w, /images/hero/wok-right-chevron.webp 1672w"
            sizes="100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/wok-portrait.webp"
            alt="Marinated chicken pieces tossed in a wok with peppers and onion"
            width={720}
            height={1281}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full animate-hero-zoom object-cover object-bottom md:object-right"
          />
        </picture>
        <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-forest/60 to-transparent md:hidden" />
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-forest via-forest/70 to-transparent md:block" />

        <div className="container-x relative pt-8 text-center md:py-16 md:text-left">
          <div className="md:max-w-xl lg:max-w-2xl">
            <p className="animate-fade-up font-display text-sm font-bold uppercase tracking-[0.3em] text-gold-light">Ready to Feast</p>
            <h1 id="hero-title" className="mt-2 animate-fade-up text-[clamp(3rem,15vw,3.75rem)] leading-[0.9] text-cream [animation-delay:120ms] sm:text-7xl lg:text-8xl">
              Marinated
              <br />
              Chicken
            </h1>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-28 animate-fade-up rounded-full bg-gradient-to-r from-gold to-gold-light [animation-delay:200ms] md:mx-0" />
            <p className="mx-auto mt-4 max-w-xs animate-fade-up text-base text-cream/90 sm:max-w-lg sm:text-lg [animation-delay:280ms] md:mx-0 md:mt-5">
              Tender boneless chicken, marinated in real spices. Open the pack, cook, and feast.
            </p>

            <Badges className="mt-7 hidden max-w-lg animate-fade-up [animation-delay:380ms] md:grid md:divide-x md:divide-cream/20" />

            <div className="mt-6 flex animate-fade-up items-center justify-center gap-3 [animation-delay:480ms] md:mt-8 md:justify-start">
              <Link href="/products/" className="btn-primary px-8 text-lg">
                Order now <ArrowIcon />
              </Link>
              <WhatsAppButton className="hidden md:inline-flex" />
            </div>
          </div>
        </div>
      </div>

      {/* Phones: the badges and WhatsApp button sit under the photo so they don't cover the food. */}
      <div className="container-x py-8 text-center md:hidden">
        <Badges />
        <WhatsAppButton className="mt-7" />
      </div>
    </section>
  );
}
