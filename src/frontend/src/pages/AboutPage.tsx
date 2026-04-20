import { Leaf, ShieldCheck, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

const VALUES = [
  {
    icon: Leaf,
    title: "Natural Ingredients",
    description:
      "Every formula is crafted from pure, plant-derived botanicals — no harsh chemicals, no synthetic fillers. Just the best nature has to offer.",
  },
  {
    icon: Sparkles,
    title: "Ayurvedic Heritage",
    description:
      "Rooted in centuries of Ayurvedic wisdom, our recipes blend ancient herbal knowledge with modern standards of safety and efficacy.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Effective",
    description:
      "Carefully tested for every hair type. Our products work gently yet powerfully — visible results without irritation or compromise.",
  },
  {
    icon: Star,
    title: "Trusted Quality",
    description:
      "From sourcing to packaging, quality is our north star. Thousands of customers trust Neelikeshadhi for consistent, premium-grade haircare.",
  },
];

function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AboutPage() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    const handleScroll = () => {
      const top = el.getBoundingClientRect().top;
      el.style.setProperty("--parallax-offset", `${top * 0.12}px`);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      data-ocid="about.page"
      className="pt-28 pb-0 overflow-hidden"
    >
      {/* ── Hero Banner ── */}
      <div
        ref={parallaxRef}
        className="relative min-h-[480px] flex items-center justify-center gradient-botanical overflow-hidden"
        style={{ backgroundAttachment: "local" }}
      >
        {/* Decorative botanical SVG overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          aria-hidden
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1200 480"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            role="presentation"
          >
            <title>Decorative botanical background</title>
            <circle cx="100" cy="80" r="180" fill="oklch(0.74 0.13 80)" />
            <circle cx="1100" cy="400" r="220" fill="oklch(0.52 0.14 155)" />
            <circle cx="600" cy="500" r="160" fill="oklch(0.74 0.13 80)" />
          </svg>
        </div>

        {/* Subtle leaf pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M40 4 C40 4 60 20 60 40 C60 60 40 76 40 76 C40 76 20 60 20 40 C20 20 40 4 40 4Z' fill='none' stroke='%23d4af37' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "80px 80px",
          }}
          aria-hidden
        />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <RevealSection>
            <span className="inline-block text-accent text-xs tracking-[0.25em] uppercase font-body mb-5 opacity-80">
              Our Story
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6">
              About <em className="not-italic text-gold">Neelikeshadhi</em>
            </h1>
            <p className="font-body text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto">
              Where ancient Ayurvedic wisdom meets modern natural haircare.
            </p>
          </RevealSection>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* ── Brand Story — alternating layout ── */}
      <div className="bg-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <RevealSection delay={0.1}>
              <span className="inline-block text-accent text-xs tracking-[0.25em] uppercase font-body mb-4 opacity-80">
                Who We Are
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6 leading-snug">
                Rooted in Nature,{" "}
                <span className="text-gold italic">Crafted with Care</span>
              </h2>
              <p className="font-body text-muted-foreground text-base leading-relaxed mb-6">
                Neelikeshadhi Haircare is a premium natural haircare brand
                offering herbal and Ayurvedic-based products designed to promote
                hair growth, reduce hair fall, and improve scalp health. Our
                products are made using carefully selected natural ingredients
                for safe and effective results.
              </p>
              <p className="font-body text-muted-foreground text-base leading-relaxed">
                Every bottle carries the trust of generations — blending
                time-tested botanical knowledge with the gentle science of
                modern herbal formulation, so you get results you can feel and
                see.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <Leaf className="w-4 h-4 text-accent opacity-50" />
                <div className="h-px flex-1 bg-border" />
              </div>
            </RevealSection>

            {/* Image */}
            <RevealSection delay={0.25}>
              <div
                data-ocid="about.brand_image"
                className="relative rounded-2xl overflow-hidden shadow-2xl group"
              >
                <img
                  src="/assets/generated/about-botanicals.dim_1200x800.jpg"
                  alt="Natural Ayurvedic ingredients — herbs, flowers, and oils used in Neelikeshadhi Haircare"
                  className="w-full h-[420px] object-cover group-hover:scale-105 transition-smooth duration-700"
                  loading="lazy"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-5 left-5 bg-card/90 backdrop-blur-sm border border-accent/20 rounded-xl px-5 py-3 shadow-lg">
                  <p className="font-display text-sm text-gold leading-none mb-1">
                    Pure &amp; Potent
                  </p>
                  <p className="font-body text-xs text-muted-foreground tracking-wide uppercase">
                    100% Natural Formulas
                  </p>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </div>

      {/* ── Decorative Divider ── */}
      <div className="bg-muted/30 py-3 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden">
          <div className="flex items-center gap-8 animate-[marquee_18s_linear_infinite] whitespace-nowrap w-max">
            {[
              { label: "🌿 Natural Ingredients", id: "ni1" },
              { label: "✦ Ayurvedic Heritage", id: "ah1" },
              { label: "🌸 Herbal Formulas", id: "hf1" },
              { label: "✦ Safe & Effective", id: "se1" },
              { label: "🌿 Natural Ingredients", id: "ni2" },
              { label: "✦ Ayurvedic Heritage", id: "ah2" },
              { label: "🌸 Herbal Formulas", id: "hf2" },
              { label: "✦ Safe & Effective", id: "se2" },
            ].map(({ label, id }) => (
              <span
                key={id}
                className="font-body text-xs tracking-[0.18em] uppercase text-accent/60"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Values Grid ── */}
      <div className="bg-card py-20 lg:py-28" data-ocid="about.values_section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-14">
              <span className="inline-block text-accent text-xs tracking-[0.25em] uppercase font-body mb-4 opacity-80">
                Our Principles
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                What We Stand For
              </h2>
            </div>
          </RevealSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, index) => (
              <motion.div
                key={value.title}
                data-ocid={`about.value_card.${index + 1}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.1,
                }}
                className="group relative bg-background border border-border rounded-2xl p-7 hover:border-accent/40 transition-smooth hover:shadow-lg hover:-translate-y-1 cursor-default"
              >
                {/* Gold top accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />

                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-accent/10 group-hover:border-accent/30 transition-smooth mb-5">
                  <value.icon className="w-5 h-5 text-primary group-hover:text-accent transition-smooth" />
                </div>

                <h3 className="font-display text-lg text-foreground mb-3 group-hover:text-gold transition-smooth">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Botanical Ingredient Strip ── */}
      <div
        className="relative bg-background py-20 lg:py-28 overflow-hidden"
        data-ocid="about.ingredients_section"
      >
        {/* Background decorative circles */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Ingredient visual grid */}
            <RevealSection delay={0.05}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { emoji: "🌺", name: "Hibiscus", benefit: "Hair Growth" },
                  { emoji: "🌿", name: "Rosemary", benefit: "Scalp Stimulant" },
                  { emoji: "🍃", name: "Henna", benefit: "Strengthens Roots" },
                  { emoji: "🌱", name: "Neem", benefit: "Anti-Dandruff" },
                ].map((item, i) => (
                  <motion.div
                    key={item.name}
                    data-ocid={`about.ingredient.${i + 1}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-card border border-border rounded-2xl p-5 flex flex-col items-center text-center hover:border-accent/40 transition-smooth group"
                  >
                    <span
                      className="text-4xl mb-3"
                      role="img"
                      aria-label={item.name}
                    >
                      {item.emoji}
                    </span>
                    <p className="font-display text-sm text-foreground mb-1 group-hover:text-gold transition-smooth">
                      {item.name}
                    </p>
                    <p className="font-body text-xs text-muted-foreground tracking-wide uppercase">
                      {item.benefit}
                    </p>
                  </motion.div>
                ))}
              </div>
            </RevealSection>

            {/* Text */}
            <RevealSection delay={0.2}>
              <span className="inline-block text-accent text-xs tracking-[0.25em] uppercase font-body mb-4 opacity-80">
                Potent Botanicals
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6 leading-snug">
                Ingredients That{" "}
                <span className="text-gold italic">Actually Work</span>
              </h2>
              <p className="font-body text-muted-foreground text-base leading-relaxed mb-5">
                We source each ingredient with intention — choosing only those
                with proven Ayurvedic track records and modern efficacy studies.
                From the antioxidant-rich hibiscus to scalp-stimulating rosemary
                water, every element is selected to deliver real, visible
                results.
              </p>
              <p className="font-body text-muted-foreground text-base leading-relaxed">
                No compromise. No filler. Just pure botanical potency in every
                drop.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Hibiscus",
                  "Rosemary",
                  "Henna",
                  "Neem",
                  "Amla",
                  "Bhringraj",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-body text-foreground/70 tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </div>

      {/* ── Mission Statement Banner ── */}
      <RevealSection>
        <div
          data-ocid="about.mission_banner"
          className="gradient-botanical border-y border-border/40 py-16 px-6 text-center relative overflow-hidden"
        >
          {/* Decorative lines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, oklch(0.74 0.13 80) 0, oklch(0.74 0.13 80) 1px, transparent 0, transparent 50%)",
              backgroundSize: "60px 100%",
            }}
            aria-hidden
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <Leaf className="w-8 h-8 text-accent mx-auto mb-6 opacity-70" />
            <blockquote className="font-display text-2xl md:text-3xl text-foreground italic leading-relaxed mb-5">
              "Our mission is simple — bring the power of nature to every
              strand, with integrity and love."
            </blockquote>
            <cite className="not-italic font-body text-xs text-accent tracking-[0.2em] uppercase opacity-80">
              — Neelikeshadhi Haircare
            </cite>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
