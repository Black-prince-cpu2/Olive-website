import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import heroImg from "@/assets/hero.jpg";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactButtons, CONTACT } from "@/components/ContactButtons";
import { ProductCard, type Product } from "@/components/ProductCard";
import { ArrowRight, ShieldCheck, Truck, Wrench } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Olive Tech — Quality Refrigerator Parts & Components" },
      {
        name: "description",
        content:
          "Olive Tech supplies trusted refrigerator parts and components. Browse our catalog and reach us on WhatsApp or email for fast service.",
      },
      { property: "og:title", content: "Olive Tech — Refrigerator Parts" },
      {
        property: "og:description",
        content: "Trusted refrigerator parts trading. Fast quotes via WhatsApp or email.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("products")
      .select("id,name,description,price,image_url")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setProducts(data ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-hero)]" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <div className="space-y-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Authentic parts. Honest trade.
            </span>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Refrigerator parts,
              <span className="block bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                sourced with care.
              </span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground">
              Olive Tech trades premium components — compressors, coils, thermostats, gaskets and
              more — to technicians and businesses who can&apos;t afford downtime.
            </p>
            <ContactButtons size="lg" />
            <a
              href="#products"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Browse our catalog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[image:var(--gradient-primary)] opacity-20 blur-3xl" />
            <img
              src={heroImg}
              alt="Premium refrigerator components"
              width={1536}
              height={1024}
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
          {[
            { Icon: ShieldCheck, t: "Verified Quality", d: "Sourced from trusted manufacturers." },
            { Icon: Truck, t: "Fast Dispatch", d: "Local delivery & nationwide shipping." },
            { Icon: Wrench, t: "Expert Support", d: "Talk to a parts specialist any day." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="font-medium">{t}</div>
                <div className="text-sm text-muted-foreground">{d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Catalog</p>
            <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Our parts</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-muted-foreground sm:block">
            Don&apos;t see what you need? Send us the part name or photo on WhatsApp.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-2xl bg-secondary" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">
              Our catalog is being updated. Reach out and we&apos;ll source what you need.
            </p>
            <div className="mt-6 flex justify-center">
              <ContactButtons />
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border bg-[color:var(--cream)]">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Get in touch</p>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Need a part? Let&apos;s talk.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Send us a message and our team will respond with availability, pricing, and dispatch
            options.
          </p>
          <div className="mt-8 flex justify-center">
            <ContactButtons size="lg" />
          </div>
          <div className="mt-8 flex flex-col items-center gap-1 text-sm text-muted-foreground">
            <span>WhatsApp: +234 803 219 9987</span>
            <span>Email: {CONTACT.EMAIL}</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Olive Tech. All rights reserved.</span>
          <span>Refrigerator parts trading.</span>
        </div>
      </footer>
    </div>
  );
}
