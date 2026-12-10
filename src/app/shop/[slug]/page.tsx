import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import PlatterOrder from "@/components/PlatterOrder";
import ProductOrder from "@/components/ProductOrder";
import { categories, getProduct, products } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category);
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-[clamp(16px,4vw,40px)] py-2 text-sm text-plum">
        <Link href="/shop/" className="underline-offset-4 hover:underline">
          Shop
        </Link>{" "}
        / {category?.label} / <span aria-current="page">{product.name}</span>
      </nav>

      <div className="mx-auto grid max-w-7xl items-start gap-[clamp(24px,5vw,64px)] px-[clamp(16px,4vw,40px)] pt-4 pb-16 md:grid-cols-2">
        <ProductGallery images={product.gallery} name={product.name} />

        <div className="flex min-w-0 flex-col gap-[22px]">
          <div className="flex flex-col gap-2.5">
            <h1 className="text-[clamp(34px,4.5vw,56px)] leading-none font-extrabold tracking-tight">{product.name}</h1>
            <p className="text-base leading-relaxed text-plum">{product.description}</p>
          </div>

          {product.platter ? <PlatterOrder product={product} /> : <ProductOrder product={product} />}

          <dl className="grid grid-cols-1 gap-4 border-t border-rose-line pt-[18px] text-sm leading-normal sm:grid-cols-3">
            <div>
              <dt className="font-semibold">Freshness</dt>
              <dd className="text-plum">{product.freshness}</dd>
            </div>
            <div>
              <dt className="font-semibold">Allergens</dt>
              <dd className="text-plum">{product.allergens}</dd>
            </div>
            <div>
              <dt className="font-semibold">Delivery</dt>
              <dd className="text-plum">Across Lagos, fee by area</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="mx-auto flex max-w-7xl flex-col gap-5 px-[clamp(16px,4vw,40px)] pb-20">
        <h2 className="text-[clamp(24px,3vw,30px)] font-extrabold tracking-tight">You might also like</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
