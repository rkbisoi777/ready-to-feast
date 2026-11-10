import Link from "next/link";

export default function CTABanner() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-gold py-16 text-center text-forest sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-gold-light/40" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 size-96 rounded-full bg-forest/15" />
      <div className="container-x relative" data-reveal>
        <h2 id="cta-title" className="text-5xl text-forest sm:text-6xl">Your protein goals, minus the prep.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-forest/80">Choose your flavours and be ready to feast in minutes.</p>
        <Link href="/products/" className="btn mt-8 bg-forest text-cream shadow-md shadow-forest/30 hover:bg-forest-dark">Order your feast</Link>
      </div>
    </section>
  );
}
