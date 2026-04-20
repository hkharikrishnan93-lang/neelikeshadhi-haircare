import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

const WA_LINK =
  "https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details.";

interface Product {
  id: string;
  emoji: string;
  name: string;
  description: string;
  benefits: string[];
}

const PRODUCTS: Product[] = [
  {
    id: "hair-oil",
    emoji: "🌿",
    name: "Hair Oil",
    description:
      "A nourishing herbal oil that strengthens roots, reduces hair fall, and promotes healthy hair growth.",
    benefits: ["Strengthens Roots", "Reduces Hair Fall", "Hair Growth"],
  },
  {
    id: "hibiscus-powder",
    emoji: "🌺",
    name: "Hibiscus Powder",
    description:
      "Rich in natural nutrients, helps in hair growth, controls dandruff, and adds shine to hair.",
    benefits: ["Hair Growth", "Controls Dandruff", "Adds Shine"],
  },
  {
    id: "henna-powder",
    emoji: "🍃",
    name: "Henna Powder",
    description:
      "A natural conditioner that strengthens hair, adds color, and improves scalp health.",
    benefits: ["Strengthens Hair", "Natural Color", "Scalp Health"],
  },
  {
    id: "rosemary-water",
    emoji: "💧",
    name: "Rosemary Water",
    description:
      "Stimulates hair growth, improves blood circulation in the scalp, and reduces hair fall.",
    benefits: ["Stimulates Growth", "Blood Circulation", "Reduces Hair Fall"],
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("reveal-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      data-ocid={`products.item.${index + 1}`}
      className="reveal-card group relative flex flex-col bg-card border border-border rounded-2xl overflow-hidden
        transition-smooth hover:shadow-[0_8px_40px_0px_oklch(0.74_0.13_80_/_0.18)] hover:border-accent/60
        focus-within:border-accent/60 cursor-default"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Top botanical accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary opacity-70" />

      {/* Emoji icon area */}
      <div className="flex items-center justify-center pt-10 pb-4">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-4xl
          bg-secondary border border-accent/25 shadow-inner transition-smooth
          group-hover:scale-110 group-hover:border-accent/60 group-hover:shadow-[0_0_18px_0px_oklch(0.74_0.13_80_/_0.28)]"
          aria-hidden="true"
        >
          {product.emoji}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 px-7 pb-8 gap-4">
        <h3 className="font-display text-2xl font-semibold text-foreground text-center leading-snug tracking-wide">
          {product.name}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed text-center flex-1">
          {product.description}
        </p>

        {/* Benefit tags */}
        <div
          data-ocid={`products.tags.${index + 1}`}
          className="flex flex-wrap gap-2 justify-center"
        >
          {product.benefits.map((benefit) => (
            <Badge
              key={benefit}
              variant="outline"
              className="text-xs font-medium border-accent/40 text-gold bg-accent/5
                transition-smooth group-hover:border-accent/70 group-hover:bg-accent/10"
            >
              ✦ {benefit}
            </Badge>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`products.order_button.${index + 1}`}
          aria-label={`Order ${product.name} via WhatsApp`}
          className="mt-2 block"
        >
          <Button
            type="button"
            variant="outline"
            className="w-full border-accent/50 text-gold bg-transparent font-semibold tracking-wide
              transition-smooth hover:bg-accent/15 hover:border-accent hover:shadow-[0_0_12px_0px_oklch(0.74_0.13_80_/_0.30)]
              focus-visible:ring-accent active:scale-[0.98] gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.526 5.855L0 24l6.335-1.505A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.802 9.802 0 0 1-5.027-1.384l-.36-.214-3.762.893.944-3.664-.235-.376A9.796 9.796 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182c5.432 0 9.818 4.388 9.818 9.818 0 5.432-4.386 9.818-9.818 9.818z" />
            </svg>
            Order on WhatsApp
          </Button>
        </a>
      </div>
    </div>
  );
}

export function ProductsPage() {
  return (
    <section
      id="products"
      data-ocid="products.page"
      className="min-h-screen py-24 px-4 gradient-botanical"
    >
      {/* Section header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-3">
          ✦ Our Collection ✦
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-5">
          Natural Haircare Products
        </h2>
        <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent mb-5" />
        <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
          Crafted from Ayurvedic herbs and pure botanicals, each product is
          designed to restore strength, vitality, and radiance to your hair.
        </p>
      </div>

      {/* Product grid */}
      <div
        data-ocid="products.list"
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {PRODUCTS.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {/* Bottom CTA strip */}
      <div className="max-w-6xl mx-auto mt-16 text-center">
        <p className="text-muted-foreground text-sm mb-5">
          Interested in multiple products? Reach out for a personalised
          recommendation.
        </p>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="products.contact_cta"
          aria-label="Chat with us on WhatsApp for a personalised haircare recommendation"
        >
          <Button
            type="button"
            className="gap-2 px-8 py-3 text-base font-semibold tracking-wide
              bg-accent text-accent-foreground transition-smooth
              hover:opacity-90 hover:shadow-[0_4px_24px_0px_oklch(0.74_0.13_80_/_0.35)]
              active:scale-[0.98]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.526 5.855L0 24l6.335-1.505A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.802 9.802 0 0 1-5.027-1.384l-.36-.214-3.762.893.944-3.664-.235-.376A9.796 9.796 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182c5.432 0 9.818 4.388 9.818 9.818 0 5.432-4.386 9.818-9.818 9.818z" />
            </svg>
            Chat with Us on WhatsApp
          </Button>
        </a>
      </div>
    </section>
  );
}
