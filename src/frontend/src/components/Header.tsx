import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/", scrollId: "home" },
  { label: "About", href: "/about", scrollId: null },
  { label: "Products", href: "/products", scrollId: null },
  { label: "Contact", href: "/contact", scrollId: null },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-elevated"
          : "bg-card/80 backdrop-blur-sm border-b border-border/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center transition-smooth"
            data-ocid="header.logo_link"
            aria-label="Neelikeshadhi Haircare — Home"
          >
            <img
              src="/assets/logo.png"
              alt="Neelikeshadhi Haircare"
              className="h-14 w-auto object-contain"
              style={{ maxHeight: "56px" }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-body tracking-wider text-foreground/70 hover:text-accent transition-smooth uppercase [&.active]:text-accent"
                data-ocid={`header.nav_${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2 text-xs font-body tracking-widest uppercase bg-accent text-accent-foreground rounded hover:bg-accent/90 transition-smooth shadow-subtle"
              data-ocid="header.shop_cta"
            >
              Shop Now
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center w-10 h-10 text-foreground/70 hover:text-accent transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            data-ocid="header.mobile_menu_toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="md:hidden bg-card border-t border-border/40 px-6 py-6 flex flex-col gap-5 fade-in"
          data-ocid="header.mobile_menu"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-body tracking-widest uppercase text-foreground/70 hover:text-accent transition-smooth py-1 text-left [&.active]:text-accent"
              data-ocid={`header.mobile_nav_${link.label.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-5 py-3 text-xs font-body tracking-widest uppercase bg-accent text-accent-foreground rounded text-center hover:bg-accent/90 transition-smooth"
            data-ocid="header.mobile_shop_cta"
          >
            Shop Now
          </a>
        </div>
      )}
    </header>
  );
}
