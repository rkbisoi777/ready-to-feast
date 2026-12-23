import Link from "next/link";
import { ArrowIcon } from "./Icons";

export default function CTABanner() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-forest text-cream">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero/wok-left-960.webp"
        srcSet="/images/hero/wok-left-960.webp 960w, /images/hero/wok-left.webp 1672w"
        sizes="100vw"
        alt=""
        width={1672}
        height={941}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-left"
      />
      <div aria-hidden className="absolute inset-0 bg-forest/75 md:bg-transparent md:bg-gradient-to-l md:from-forest md:via-forest/70 md:to-transparent" />
      <div className="container-x relative flex py-16 sm:py-24 md:justify-end">
        <div className="mx-auto max-w-lg text-center md:mx-0 md:text-left" data-reveal>
          <h2 id="cta-title" className="text-5xl text-cream sm:text-6xl">Your protein goals, minus the prep.</h2>
          <p className="mt-4 text-lg text-cream/85">Choose your flavours and be ready to feast in 15 minutes.</p>
          <Link href="/products/" className="btn-primary mt-8 px-8 text-lg">
            Order your feast <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
