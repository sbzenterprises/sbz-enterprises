import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const productCategories = [
  { label: "Fuel Dispensers", href: "/products/fuel-dispensers" },
  { label: "STP Pumps", href: "/products/stp-pumps" },
  { label: "ATG Systems", href: "/products/atg-systems" },
  { label: "Flow Meters", href: "/products/flow-meters" },
  { label: "Tanks & Storage", href: "/products/tanks-storage" },
  { label: "Pipelines & Forecourt", href: "/products/pipelines-forecourt" },
  { label: "LPG & Gas", href: "/products/lpg-gas" },
  { label: "Marine & Industrial", href: "/products/marine-industrial" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function SBZLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 shrink-0"
      data-ocid="header.logo"
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SBZ Enterprises"
      >
        <title>SBZ Enterprises</title>
        <path
          d="M22 2L38 9V22C38 31 30.5 38.5 22 42C13.5 38.5 6 31 6 22V9L22 2Z"
          fill="#0a1628"
          stroke="#d4a017"
          strokeWidth="2"
        />
        <text
          x="22"
          y="25"
          textAnchor="middle"
          fill="#d4a017"
          fontSize="13"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          SBZ
        </text>
      </svg>
      <div className="flex flex-col leading-tight">
        <span
          className="text-sm font-bold tracking-widest"
          style={{ color: "#d4a017" }}
        >
          SBZ ENTERPRISES
        </span>
        <span className="text-[10px] tracking-wider text-foreground/60">
          PETROLEUM EQUIPMENT SUPPLY
        </span>
      </div>
    </Link>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled ? "shadow-elevated" : ""
      }`}
      style={{
        backgroundColor: "#0a1628",
        borderBottom: "1px solid rgba(212,160,23,0.2)",
      }}
    >
      {/* Top bar */}
      <div
        className="hidden md:flex items-center justify-end gap-6 px-6 py-1.5 text-xs"
        style={{ backgroundColor: "#05101e" }}
      >
        <a
          href="tel:+919188520881"
          className="flex items-center gap-1.5 text-foreground/60 hover:text-accent transition-colors"
        >
          <Phone className="w-3 h-3" />
          <span>+91 91 88 520881</span>
        </a>
        <a
          href="mailto:sbzintl@gmail.com"
          className="flex items-center gap-1.5 text-foreground/60 hover:text-accent transition-colors"
        >
          <Mail className="w-3 h-3" />
          <span>sbzintl@gmail.com</span>
        </a>
      </div>

      {/* Main nav */}
      <div className="flex items-center justify-between px-4 md:px-8 py-3">
        <SBZLogo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.label} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProductsOpen((p) => !p)}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 hover:text-accent transition-colors rounded-sm"
                  data-ocid="header.products_dropdown"
                  type="button"
                >
                  Products{" "}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${productsOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {productsOpen && (
                  <div
                    className="absolute top-full left-0 mt-1 w-56 rounded-sm border py-1 z-50 shadow-elevated"
                    style={{
                      backgroundColor: "#0d1f3c",
                      borderColor: "rgba(212,160,23,0.3)",
                    }}
                  >
                    <Link
                      to="/products"
                      className="block px-4 py-2 text-sm font-semibold text-foreground/90 hover:bg-accent/10 hover:text-accent transition-colors border-b mb-1"
                      style={{ borderColor: "rgba(212,160,23,0.2)" }}
                      data-ocid="header.all_products_link"
                    >
                      All Products
                    </Link>
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.href}
                        to={cat.href}
                        className="block px-4 py-2 text-sm text-foreground/70 hover:bg-accent/10 hover:text-accent transition-colors"
                        data-ocid="header.product_link"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-accent transition-colors rounded-sm"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden lg:inline-flex"
            data-ocid="header.get_quote_button"
          >
            <Button
              className="font-semibold tracking-wide text-sm"
              style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
            >
              Get Quote
            </Button>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden p-2 text-foreground/80 hover:text-accent transition-colors"
            aria-label="Toggle menu"
            data-ocid="header.mobile_menu_button"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t"
          style={{
            backgroundColor: "#0d1f3c",
            borderColor: "rgba(212,160,23,0.2)",
          }}
          data-ocid="header.mobile_menu"
        >
          <nav className="flex flex-col py-2">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.label}>
                  <Link
                    to="/products"
                    className="px-6 py-3 text-sm font-medium text-foreground/80 hover:text-accent transition-colors block"
                    data-ocid="header.mobile_products_link"
                  >
                    Products
                  </Link>
                  <div
                    className="pl-6 border-l ml-6"
                    style={{ borderColor: "rgba(212,160,23,0.2)" }}
                  >
                    {productCategories.map((cat) => (
                      <Link
                        key={cat.href}
                        to={cat.href}
                        className="block px-4 py-2 text-sm text-foreground/60 hover:text-accent transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="px-6 py-3 text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="px-6 py-3">
              <Link to="/contact" data-ocid="header.mobile_get_quote_button">
                <Button
                  className="w-full font-semibold"
                  style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
                >
                  Get Quote
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        backgroundColor: "#05101e",
        borderTop: "1px solid rgba(212,160,23,0.2)",
      }}
    >
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg
                width="36"
                height="36"
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>SBZ Enterprises Logo</title>
                <path
                  d="M22 2L38 9V22C38 31 30.5 38.5 22 42C13.5 38.5 6 31 6 22V9L22 2Z"
                  fill="#0a1628"
                  stroke="#d4a017"
                  strokeWidth="2"
                />
                <text
                  x="22"
                  y="25"
                  textAnchor="middle"
                  fill="#d4a017"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  SBZ
                </text>
              </svg>
              <div>
                <div
                  className="text-sm font-bold tracking-widest"
                  style={{ color: "#d4a017" }}
                >
                  SBZ ENTERPRISES
                </div>
                <div className="text-[10px] text-foreground/50 tracking-wider">
                  PETROLEUM EQUIPMENT SUPPLY
                </div>
              </div>
            </div>
            <p className="text-sm text-foreground/60 leading-relaxed mb-4">
              Independent multi-brand petroleum equipment supplier serving fuel
              stations, industrial plants, and fleet operators across India.
            </p>
            <div className="space-y-1.5 text-sm text-foreground/60">
              <p>Palakkad 678004, Kerala, India</p>
              <a
                href="tel:+919188520881"
                className="block hover:text-accent transition-colors"
              >
                +91 91 88 520881
              </a>
              <a
                href="mailto:sbzintl@gmail.com"
                className="block hover:text-accent transition-colors"
              >
                sbzintl@gmail.com
              </a>
              <a
                href="https://www.sbze.in"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-accent transition-colors"
              >
                www.sbze.in
              </a>
            </div>
          </div>
          <div>
            <h4
              className="text-sm font-bold tracking-widest uppercase mb-4"
              style={{ color: "#d4a017" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Industries", href: "/industries" },
                { label: "Brands", href: "/brands" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-foreground/60 hover:text-accent transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="text-sm font-bold tracking-widest uppercase mb-4"
              style={{ color: "#d4a017" }}
            >
              Products
            </h4>
            <ul className="space-y-2">
              {productCategories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    to={cat.href}
                    className="text-sm text-foreground/60 hover:text-accent transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="text-sm font-bold tracking-widest uppercase mb-4"
              style={{ color: "#d4a017" }}
            >
              Get In Touch
            </h4>
            <p className="text-sm text-foreground/60 mb-4">
              Ready to source petroleum equipment for your project? Contact us
              for a detailed quote.
            </p>
            <Link to="/contact" data-ocid="footer.get_quote_button">
              <Button
                className="w-full font-semibold"
                style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
              >
                Request Quote
              </Button>
            </Link>
            <a
              href="https://wa.me/919188520881"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex items-center justify-center gap-2 mt-3 w-full py-2 rounded-sm text-sm font-semibold transition-smooth"
              style={{ backgroundColor: "#25D366", color: "#fff" }}
              data-ocid="footer.whatsapp_button"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="white"
              >
                <title>WhatsApp</title>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
        <div
          className="border-t mt-10 pt-6"
          style={{ borderColor: "rgba(212,160,23,0.15)" }}
        >
          <p className="text-xs text-foreground/40 leading-relaxed mb-3">
            <strong className="text-foreground/60">Disclaimer:</strong> This
            website is an independent industrial supply platform. All
            trademarks, logos, and brand names are property of their respective
            owners and are used strictly for identification/reference purposes
            only.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-foreground/40">
            <span>&copy; {year} SBZ Enterprises. All rights reserved.</span>
            <span>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919188520881"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-elevated transition-smooth hover:scale-110"
      style={{ backgroundColor: "#25D366" }}
      data-ocid="whatsapp.floating_button"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="white"
      >
        <title>WhatsApp</title>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0a1628", color: "#e8ecf4" }}
    >
      <Header />
      <main className="flex-1 pt-[80px] md:pt-[108px]">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
