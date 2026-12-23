import type { Metadata } from "next";
import { getAllProducts } from "@/lib/catalog";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Shop All Flavours",
  description: "Shop marinated, high-protein boneless chicken in seven flavours, delivered from Andheri to Parel, Mumbai. Ready to cook in minutes.",
  alternates: { canonical: "/products/" },
};

export default async function ProductsPage() {
  const products = await getAllProducts();
  return (
    <>
      <section className="relative overflow-hidden bg-forest py-14 text-center sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/wok-right-960.webp"
          srcSet="/images/hero/wok-right-960.webp 960w, /images/hero/wok-right.webp 1672w"
          sizes="100vw"
          alt=""
          width={1672}
          height={941}
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div aria-hidden className="absolute inset-0 bg-forest/70" />
        <div className="container-x relative">
          <h1 className="animate-fade-up text-5xl text-cream sm:text-7xl">All flavours</h1>
          <p className="mx-auto mt-4 max-w-xl animate-fade-up text-lg text-gold-light [animation-delay:150ms]">
            Fresh boneless chicken, marinated for hours in real spices. Delivered fresh from Andheri to Parel.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <ProductGrid products={products} />
        </div>
      </section>
    </>
  );
}
