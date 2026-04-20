import { Link } from "@tanstack/react-router";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const FOOTER_LINKS = [
  { label: "Home", href: "/" as const },
  { label: "About", href: "/about" as const },
  { label: "Products", href: "/products" as const },
  { label: "Contact", href: "/contact" as const },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="bg-card border-t border-border/40"
      data-ocid="footer.section"
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center w-fit">
            <img
              src="/assets/logo.png"
              alt="Neelikeshadhi Haircare"
              className="h-11 w-auto object-contain"
              style={{ maxHeight: "44px" }}
            />
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Natural Care for Strong &amp; Healthy Hair. Premium Ayurvedic
            formulas crafted with nature's finest botanicals.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <a
              href="https://www.instagram.com/neelikeshadhi_haircare_oil/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-muted hover:bg-accent/20 border border-border hover:border-accent/40 text-muted-foreground hover:text-accent transition-smooth"
              aria-label="Instagram"
              data-ocid="footer.instagram_link"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-muted hover:bg-accent/20 border border-border hover:border-accent/40 text-muted-foreground hover:text-accent transition-smooth"
              aria-label="WhatsApp"
              data-ocid="footer.whatsapp_link"
            >
              <SiWhatsapp className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-foreground/80 text-sm tracking-widest uppercase">
            Quick Links
          </h3>
          <nav className="flex flex-col gap-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm text-muted-foreground hover:text-accent transition-smooth w-fit"
                data-ocid={`footer.nav_${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-foreground/80 text-sm tracking-widest uppercase">
            Contact Us
          </h3>
          <div className="flex flex-col gap-3">
            <a
              href="https://wa.me/919946256859"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth group"
              data-ocid="footer.phone_primary"
            >
              <SiWhatsapp className="w-4 h-4 text-accent/60 group-hover:text-accent transition-smooth" />
              +91 99462 56859
            </a>
            <a
              href="https://wa.me/918921606856"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth group"
              data-ocid="footer.phone_alternate"
            >
              <SiWhatsapp className="w-4 h-4 text-accent/60 group-hover:text-accent transition-smooth" />
              +91 89216 06856
            </a>
            <a
              href="https://www.instagram.com/neelikeshadhi_haircare_oil/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth group"
              data-ocid="footer.instagram_handle"
            >
              <SiInstagram className="w-4 h-4 text-accent/60 group-hover:text-accent transition-smooth" />
              @neelikeshadhi_haircare_oil
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Neelikeshadhi Haircare. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/70 hover:text-accent transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
