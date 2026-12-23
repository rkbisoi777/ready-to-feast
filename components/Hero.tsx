import Link from "next/link";
import { site } from "@/data/site";
import { ArrowIcon, DumbbellIcon, LeafIcon, NoOilIcon, TimerIcon, WhatsAppIcon } from "./Icons";

const badges = [
  { Icon: TimerIcon, label: "Ready in 15 mins" },
  { Icon: DumbbellIcon, label: "High protein" },
  { Icon: NoOilIcon, label: "No added oil" },
  { Icon: LeafIcon, label: "No added preservatives" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-forest text-cream">
      <div className="container-x relative z-10 py-10 text-center md:flex md:min-h-[34rem] md:items-center md:py-16 md:text-left lg:min-h-[40rem]">
        <div className="md:max-w-xl lg:max-w-2xl">
          <p className="animate-fade-up font-display text-sm font-bold uppercase tracking-[0.3em] text-gold-light">Ready to Feast</p>
          <h1 id="hero-title" className="mt-2 animate-fade-up text-6xl leading-[0.9] text-cream [animation-delay:120ms] sm:text-7xl lg:text-8xl">
            Marinated
            <br />
            Chicken
          </h1>
          <span aria-hidden className="mx-auto mt-4 block h-1 w-28 animate-fade-up rounded-full bg-gradient-to-r from-gold to-gold-light [animation-delay:200ms] md:mx-0" />
          <p className="mx-auto mt-5 max-w-lg animate-fade-up text-lg text-cream/85 [animation-delay:280ms] md:mx-0">
            Tender boneless chicken, marinated in real spices. Open the pack, cook, and feast.
          </p>

          <ul className="mx-auto mt-7 grid max-w-lg animate-fade-up grid-cols-4 [animation-delay:380ms] md:mx-0 md:divide-x md:divide-cream/20">
            {badges.map(({ Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 px-1 text-center text-xs font-medium leading-tight sm:text-sm">
                <Icon className="size-8 text-gold-light sm:size-9" />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex animate-fade-up flex-col items-center gap-3 [animation-delay:480ms] sm:flex-row sm:justify-center md:justify-start">
            <Link href="/products/" className="btn-primary px-8 text-lg">
              Order now <ArrowIcon />
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-2 border-cream/60 text-cream hover:bg-cream hover:text-forest"
            >
              <WhatsAppIcon className="size-5" /> Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* One photo: under the text and cropped to the wok on phones, behind the text from tablet up. */}
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/images/hero/wok-right-chevron-960.webp 960w, /images/hero/wok-right-chevron.webp 1672w"
          sizes="100vw"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/wok-mobile.webp"
          alt="Marinated chicken pieces tossed in a wok with peppers and onion"
          width={720}
          height={727}
          fetchPriority="high"
          className="-mt-6 aspect-square w-full object-cover md:absolute md:inset-0 md:mt-0 md:aspect-auto md:h-full md:animate-hero-zoom md:object-right"
        />
      </picture>
      <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-forest via-forest/70 to-transparent md:block" />
    </section>
  );
}
