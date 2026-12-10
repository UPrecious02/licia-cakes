import Image from "next/image";
import Link from "next/link";
import { naira } from "@/lib/site";
import { hasPriceRange, type Product } from "@/lib/products";

export default function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <Link
      href={`/shop/${product.slug}/`}
      className="group flex flex-col overflow-hidden rounded-[20px] bg-icing transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(42,23,18,0.12)]"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className={`flex flex-col gap-1.5 ${compact ? "px-3.5 pt-3 pb-4" : "px-[18px] pt-4 pb-5"}`}>
        <span className={`font-semibold ${compact ? "text-[15px]" : "text-[17px]"}`}>{product.name}</span>
        <span className="text-[15px] text-plum">
          {product.platter ? `Build your own, from ${naira(product.price)}` : `${hasPriceRange(product) ? "From " : ""}${naira(product.price)}`}
        </span>
      </div>
    </Link>
  );
}
