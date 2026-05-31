import { Package } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: string | null;
  image_url: string | null;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--cream)]">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Package className="h-12 w-12" />
          </div>
        )}
      </div>
      <div className="space-y-2 p-5">
        <h3 className="font-display text-lg font-semibold leading-tight">{product.name}</h3>
        {product.description && (
          <p className="line-clamp-3 text-sm text-muted-foreground">{product.description}</p>
        )}
        {product.price && <p className="pt-1 text-sm font-medium text-primary">{product.price}</p>}
      </div>
    </article>
  );
}
