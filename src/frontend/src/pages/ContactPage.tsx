import { Instagram, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const WHATSAPP_PRIMARY = "https://wa.me/919946256859";
const WHATSAPP_ALTERNATE = "https://wa.me/918921606856";
const INSTAGRAM_URL = "https://www.instagram.com/neelikeshadhi_haircare_oil/";
const PREFILLED_MSG = encodeURIComponent(
  "Hi, I'm interested in Neelikeshadhi Haircare products. Please share more details.",
);

interface ContactCardProps {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  href: string;
  delay?: number;
  ocid: string;
}

function ContactCard({
  icon,
  label,
  sublabel,
  href,
  delay = 0,
  ocid,
}: ContactCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid={ocid}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="group relative flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-8 text-center transition-smooth hover:border-accent hover:shadow-[0_0_40px_oklch(0.74_0.13_80/0.15)] cursor-pointer"
    >
      {/* Gold top line on hover */}
      <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-accent scale-x-0 group-hover:scale-x-100 transition-smooth origin-left" />

      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-secondary text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-smooth shadow-inner">
        {icon}
      </div>

      <div className="space-y-1">
        <p className="font-display text-lg font-semibold text-foreground group-hover:text-accent transition-smooth">
          {label}
        </p>
        <p className="text-sm text-muted-foreground">{sublabel}</p>
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-smooth">
        Reach Out
      </span>
    </motion.a>
  );
}

export function ContactPage() {
  return (
    <div className="pt-[72px]">
      {/* Hero banner */}
      <section className="relative overflow-hidden gradient-botanical py-28 md:py-36">
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full border border-accent/10 opacity-40" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full border border-primary/20 opacity-30" />

        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Connect With Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl"
          >
            We&rsquo;d Love to{" "}
            <span className="text-gold italic">Hear From You</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-base text-muted-foreground md:text-lg"
          >
            Have questions about our products? Reach out via WhatsApp or
            Instagram — we typically respond within a few hours.
          </motion.p>
        </div>
      </section>

      {/* Contact cards grid */}
      <section
        className="bg-background py-20 md:py-28"
        data-ocid="contact.section"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Primary WhatsApp */}
            <ContactCard
              ocid="contact.whatsapp_primary.card"
              icon={<SiWhatsapp size={28} />}
              label="+91 99462 56859"
              sublabel="Primary WhatsApp"
              href={`${WHATSAPP_PRIMARY}?text=${PREFILLED_MSG}`}
              delay={0}
            />

            {/* Alternate WhatsApp */}
            <ContactCard
              ocid="contact.whatsapp_alternate.card"
              icon={<Phone size={28} />}
              label="+91 89216 06856"
              sublabel="Alternate WhatsApp"
              href={`${WHATSAPP_ALTERNATE}?text=${PREFILLED_MSG}`}
              delay={0.1}
            />

            {/* Instagram */}
            <ContactCard
              ocid="contact.instagram.card"
              icon={<SiInstagram size={28} />}
              label="@neelikeshadhi_haircare_oil"
              sublabel="Follow us on Instagram"
              href={INSTAGRAM_URL}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* CTA — primary WhatsApp chat */}
      <section className="bg-card py-20 md:py-28 border-t border-border">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 border border-accent/30 text-accent">
              <MessageCircle size={36} />
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                Ready to Order?
              </h2>
              <p className="mt-3 text-muted-foreground md:text-lg">
                Chat directly on WhatsApp for product inquiries, custom orders,
                and delivery information. Our team is happy to help.
              </p>
            </div>

            <a
              data-ocid="contact.whatsapp_cta.primary_button"
              href={`${WHATSAPP_PRIMARY}?text=${PREFILLED_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-accent-foreground shadow-lg transition-smooth hover:brightness-110 hover:shadow-[0_0_30px_oklch(0.74_0.13_80/0.4)] active:scale-95"
            >
              <SiWhatsapp size={20} />
              Chat on WhatsApp
            </a>

            <p className="text-xs text-muted-foreground">
              You&rsquo;ll be redirected to WhatsApp with a pre-filled message
            </p>
          </motion.div>
        </div>
      </section>

      {/* Social follow strip */}
      <section className="bg-muted/40 border-t border-border py-12">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4 md:flex-row md:justify-between"
          >
            <div>
              <p className="font-display text-lg font-semibold text-foreground">
                Follow Our Journey
              </p>
              <p className="text-sm text-muted-foreground">
                Behind-the-scenes, tips, and new arrivals on Instagram
              </p>
            </div>
            <a
              data-ocid="contact.instagram.follow_button"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-accent/50 bg-accent/10 px-6 py-3 text-sm font-semibold text-accent transition-smooth hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_20px_oklch(0.74_0.13_80/0.3)]"
            >
              <Instagram size={18} />
              @neelikeshadhi_haircare_oil
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
