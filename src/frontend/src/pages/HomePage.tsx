import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  Droplets,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const PRODUCTS = [
  {
    id: "hair-oil",
    name: "Hair Oil",
    tagline: "Roots Strengthening Formula",
    description:
      "Nourishing herbal oil that strengthens roots, reduces hair fall, and promotes healthy hair growth.",
    badge: "Best Seller",
    icon: "🌿",
  },
  {
    id: "hibiscus-powder",
    name: "Hibiscus Powder",
    tagline: "Growth & Shine Booster",
    description:
      "Rich in natural nutrients, helps in hair growth, controls dandruff, and adds lustrous shine.",
    badge: "Natural",
    icon: "🌺",
  },
  {
    id: "henna-powder",
    name: "Henna Powder",
    tagline: "Natural Conditioning Treatment",
    description:
      "A natural conditioner that strengthens hair, adds vibrant color, and improves scalp health.",
    badge: "Pure",
    icon: "🌱",
  },
  {
    id: "rosemary-water",
    name: "Rosemary Water",
    tagline: "Scalp Revival Mist",
    description:
      "Stimulates hair growth, improves blood circulation in the scalp, and reduces hair fall.",
    badge: "New",
    icon: "💧",
  },
];

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Promotes Hair Growth",
    description:
      "Ayurvedic formulas clinically inspired to stimulate follicles and accelerate growth.",
  },
  {
    icon: ShieldCheck,
    title: "Reduces Hair Fall",
    description:
      "Strengthens hair from the roots, minimizing breakage and thinning.",
  },
  {
    icon: Leaf,
    title: "Controls Dandruff",
    description:
      "Antifungal and soothing botanicals keep the scalp clean and balanced.",
  },
  {
    icon: Droplets,
    title: "Nourishes Scalp",
    description:
      "Deep moisture and essential nutrients restore vitality and shine.",
  },
];

function RevealSection({
  children,
  className = "",
  delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = `opacity 0.75s ease-out ${delay}ms, transform 0.75s ease-out ${delay}ms`;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transition = "opacity 1s ease-out";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = "1";
      });
    });
  }, []);

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-ocid="home.hero_section"
      >
        {/* Background layers */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-botanical.dim_1600x900.jpg')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/65" aria-hidden="true" />
        <div
          className="absolute inset-0 gradient-botanical opacity-60"
          aria-hidden="true"
        />

        {/* Decorative botanical rings */}
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border border-accent/5 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full border border-accent/8 pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-28 pb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/40 bg-accent/5 mb-8">
            <Leaf className="w-3 h-3 text-accent" />
            <span className="text-xs text-accent tracking-[0.2em] uppercase font-body">
              Premium Ayurvedic Haircare
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl leading-tight text-foreground mb-6">
            Experience the Power
            <br />
            <span className="text-accent">of Nature</span>{" "}
            <span className="text-foreground">for Your Hair ✨</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 font-body leading-relaxed mb-4 max-w-2xl mx-auto">
            Stronger, Healthier, and Naturally Beautiful
          </p>
          <p className="text-base text-foreground/50 font-body leading-relaxed mb-12 max-w-xl mx-auto">
            Crafted with the finest Ayurvedic herbs and botanicals for hair that
            radiates vitality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-accent text-accent-foreground font-body text-sm tracking-widest uppercase rounded hover:bg-accent/90 transition-smooth shadow-elevated"
              data-ocid="home.hero_products_cta"
            >
              Explore Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-9 py-4 border border-accent/40 text-accent font-body text-sm tracking-widest uppercase rounded hover:bg-accent/10 transition-smooth"
              data-ocid="home.hero_shop_cta"
            >
              <SiWhatsapp className="w-4 h-4" />
              Shop on WhatsApp
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={() =>
            document
              .querySelector("#benefits")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-foreground/40 hover:text-accent transition-smooth"
          aria-label="Scroll to discover more"
          data-ocid="home.scroll_indicator"
        >
          <span className="text-xs tracking-widest uppercase font-body">
            Discover
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </section>

      {/* ─── Benefits Strip ───────────────────────────────── */}
      <section
        id="benefits"
        className="bg-card border-y border-border/40 py-14"
        data-ocid="home.benefits_section"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-4">
              <span className="text-xs text-accent tracking-[0.2em] uppercase font-body">
                Why Neelikeshadhi
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              The Benefits of Nature
            </h2>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <RevealSection
                  key={benefit.title}
                  delay={i * 100}
                  className="flex flex-col items-center text-center gap-3 p-6 rounded-lg bg-background/50 border border-border/30 hover:border-accent/30 transition-smooth"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 border border-accent/20">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display text-foreground text-sm leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed hidden md:block">
                    {benefit.description}
                  </p>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Featured Products Mini-Grid ──────────────────── */}
      <section
        id="featured-products"
        className="py-24 bg-muted/20"
        data-ocid="home.products_section"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-6">
              <span className="text-xs text-accent tracking-[0.2em] uppercase font-body">
                Our Collection
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              Premium Natural Products
            </h2>
            <p className="text-foreground/60 font-body max-w-xl mx-auto">
              Each product is a labor of love — handcrafted with potent
              botanicals for visible, lasting results.
            </p>
          </RevealSection>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="home.products_list"
          >
            {PRODUCTS.map((product, i) => (
              <RevealSection
                key={product.id}
                delay={i * 80}
                data-ocid={`home.product_card.${i + 1}`}
              >
                <div className="group h-full flex flex-col bg-card rounded-lg border border-border/40 hover:border-accent/40 transition-smooth shadow-subtle hover:shadow-elevated overflow-hidden">
                  {/* Icon area */}
                  <div className="flex items-center justify-center h-40 bg-muted/40 border-b border-border/30 text-5xl transition-smooth group-hover:bg-accent/5">
                    {product.icon}
                  </div>
                  <div className="flex flex-col flex-1 p-5 gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-foreground text-base leading-tight">
                        {product.name}
                      </h3>
                      <span className="flex-shrink-0 text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-body">
                        {product.badge}
                      </span>
                    </div>
                    <p className="text-xs text-accent font-body tracking-wide">
                      {product.tagline}
                    </p>
                    <p className="text-xs text-muted-foreground font-body leading-relaxed flex-1">
                      {product.description}
                    </p>
                    <a
                      href={`https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20the%20${encodeURIComponent(product.name)}%20from%20Neelikeshadhi%20Haircare.%20Please%20share%20more%20details.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-accent/10 border border-accent/30 text-accent text-xs font-body tracking-widest uppercase rounded hover:bg-accent hover:text-accent-foreground transition-smooth"
                      data-ocid={`home.product_order.${i + 1}`}
                    >
                      <SiWhatsapp className="w-3.5 h-3.5" />
                      Order Now
                    </a>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-accent/40 text-accent font-body text-sm tracking-widest uppercase rounded hover:bg-accent hover:text-accent-foreground transition-smooth"
              data-ocid="home.view_all_products"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* ─── About Teaser ────────────────────────────────── */}
      <section
        id="about-teaser"
        className="py-24 bg-background"
        data-ocid="home.about_section"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-6">
                <span className="text-xs text-accent tracking-[0.2em] uppercase font-body">
                  Our Story
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6">
                Rooted in Nature,
                <br />
                <span className="text-accent">Backed by Tradition</span>
              </h2>
              <p className="text-foreground/70 leading-relaxed text-base mb-6 font-body">
                Neelikeshadhi Haircare is a premium natural haircare brand
                offering herbal and Ayurvedic-based products designed to promote
                hair growth, reduce hair fall, and improve scalp health.
              </p>
              <p className="text-foreground/55 leading-relaxed text-sm mb-8 font-body">
                Our products are made using carefully selected natural
                ingredients for safe and effective results. Every bottle carries
                centuries of botanical wisdom, refined for the modern world.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { value: "100%", label: "Natural Ingredients" },
                  { value: "4+", label: "Premium Products" },
                  { value: "0", label: "Harsh Chemicals" },
                  { value: "∞", label: "Care & Commitment" },
                ].map((stat) => (
                  <div
                    key={`stat-${stat.label}`}
                    className="p-4 rounded bg-card border border-border/40"
                  >
                    <div className="font-display text-2xl text-accent">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 font-body">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm text-accent font-body tracking-widest uppercase hover:gap-3 transition-smooth"
                data-ocid="home.about_link"
              >
                Learn Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </RevealSection>

            <RevealSection className="relative" delay={200}>
              <div className="aspect-square rounded-lg overflow-hidden border border-border/40 shadow-elevated">
                <img
                  src="/assets/generated/hero-botanical.dim_1600x900.jpg"
                  alt="Natural botanical ingredients"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card border border-accent/30 rounded-lg px-5 py-4 shadow-elevated">
                <div className="flex items-center gap-3">
                  <Leaf className="w-6 h-6 text-accent" />
                  <div>
                    <div className="font-display text-accent text-sm">
                      Pure Ayurvedic
                    </div>
                    <div className="text-xs text-muted-foreground font-body">
                      Naturally formulated
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ──────────────────────────────────── */}
      <section
        className="py-20 bg-card border-y border-border/40"
        data-ocid="home.cta_section"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <RevealSection>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
              Ready for <span className="text-accent">Naturally Beautiful</span>{" "}
              Hair?
            </h2>
            <p className="text-foreground/60 font-body mb-8">
              Reach out on WhatsApp to place your order or get personalized
              product advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-body text-sm tracking-widest uppercase rounded hover:bg-accent/90 transition-smooth shadow-elevated"
                data-ocid="home.bottom_whatsapp_cta"
              >
                <SiWhatsapp className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <a
                href="https://www.instagram.com/neelikeshadhi_haircare_oil/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-foreground/20 text-foreground/80 font-body text-sm tracking-widest uppercase rounded hover:border-accent/50 hover:text-accent transition-smooth"
                data-ocid="home.bottom_instagram_cta"
              >
                <SiInstagram className="w-4 h-4" />
                Follow on Instagram
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
