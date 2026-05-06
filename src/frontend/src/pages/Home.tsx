import InquiryForm from "@/components/InquiryForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  Droplets,
  Fuel,
  Gauge,
  Settings,
} from "lucide-react";
import { motion } from "motion/react";

const productCategories = [
  {
    id: "fuel-dispensers",
    title: "Fuel Dispensers",
    desc: "STP pumps, dual nozzle & high-flow dispensers for petrol stations",
    img: "/assets/generated/fuel-dispenser.dim_600x400.jpg",
    href: "/products/fuel-dispensers",
  },
  {
    id: "stp-pumps",
    title: "STP Pumps",
    desc: "Submersible turbine systems, pressure & fuel transfer pumps",
    img: "/assets/generated/stp-pumps.dim_600x400.jpg",
    href: "/products/stp-pumps",
  },
  {
    id: "atg-systems",
    title: "ATG Systems",
    desc: "Tank gauging, leak detection, and fuel inventory monitoring",
    img: "/assets/generated/atg-systems.dim_600x400.jpg",
    href: "/products/atg-systems",
  },
  {
    id: "flow-meters",
    title: "Flow Meters",
    desc: "Digital flow meters, RFID fuel systems, fleet management",
    img: "/assets/generated/flow-meters.dim_600x400.jpg",
    href: "/products/flow-meters",
  },
  {
    id: "tanks-storage",
    title: "Tanks & Storage",
    desc: "Underground, above-ground, double-wall & skid tanks",
    img: "/assets/generated/tanks-storage.dim_600x400.jpg",
    href: "/products/tanks-storage",
  },
  {
    id: "pipelines-forecourt",
    title: "Pipelines & Forecourt",
    desc: "Hoses, nozzles, breakaways, valves & forecourt accessories",
    img: "/assets/generated/pipelines-forecourt.dim_600x400.jpg",
    href: "/products/pipelines-forecourt",
  },
];

const stats = [
  { value: "500+", label: "Projects Supported" },
  { value: "11+", label: "Global Brands" },
  { value: "8", label: "Equipment Categories" },
  { value: "24hrs", label: "Response Time" },
];

const whyChooseUs = [
  {
    icon: <Fuel className="w-6 h-6" />,
    title: "Multi-Brand Sourcing",
    desc: "Access to leading global petroleum equipment brands sourced based on your technical requirements.",
  },
  {
    icon: <Gauge className="w-6 h-6" />,
    title: "Technical Consultation",
    desc: "Expert guidance for equipment selection, specifications, and fuel station integration planning.",
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Competitive Pricing",
    desc: "Direct sourcing relationships enable competitive pricing for bulk and project orders.",
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Complete Solutions",
    desc: "From individual components to complete fuel station setups with supply chain coordination.",
  },
];

const supportedBrands = [
  "Tatsuno",
  "Gilbarco",
  "Wayne",
  "Veeder-Root",
  "OPW",
  "Franklin Fueling",
  "Piusi",
  "Elaflex",
  "Tokheim",
  "Red Jacket",
  "Husky",
];

export default function Home() {
  return (
    <div data-ocid="home.page">
      {/* Hero */}
      <section
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="home.hero_section"
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/generated/hero-fuel-station.dim_1400x700.jpg"
            alt="Petroleum fuel station"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(5,16,30,0.95) 40%, rgba(5,16,30,0.6) 100%)",
          }}
        />

        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                className="mb-6 text-xs font-bold tracking-widest uppercase px-4 py-1.5"
                style={{
                  backgroundColor: "rgba(212,160,23,0.15)",
                  color: "#d4a017",
                  border: "1px solid rgba(212,160,23,0.4)",
                }}
              >
                Independent Petroleum Equipment Supplier
              </Badge>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6"
                style={{ color: "#fff" }}
              >
                Complete Petroleum
                <br />
                <span style={{ color: "#d4a017" }}>Equipment Supply</span>
                <br />
                Solutions
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 mb-3 max-w-xl leading-relaxed">
                Fuel Station Equipment &bull; Automation Systems &bull; Tank
                Solutions &bull; Industrial Fuel Handling
              </p>
              <p className="text-foreground/50 mb-10 max-w-xl">
                Products sourced from leading global brands including Tatsuno,
                Gilbarco, Veeder-Root, OPW, Franklin Fueling & more — based on
                your project requirements.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" data-ocid="home.request_quote_button">
                  <Button
                    size="lg"
                    className="font-bold tracking-wide text-base px-8 py-3"
                    style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
                  >
                    Request Quote <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/products" data-ocid="home.view_products_button">
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-bold tracking-wide text-base px-8 py-3"
                    style={{
                      borderColor: "rgba(212,160,23,0.5)",
                      color: "#d4a017",
                    }}
                  >
                    View Products
                  </Button>
                </Link>
                <Link to="/contact" data-ocid="home.contact_us_button">
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-bold tracking-wide text-base px-8 py-3"
                    style={{
                      borderColor: "rgba(255,255,255,0.25)",
                      color: "#fff",
                    }}
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown
            className="w-6 h-6"
            style={{ color: "rgba(212,160,23,0.6)" }}
          />
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-10 border-y"
        style={{
          backgroundColor: "#05101e",
          borderColor: "rgba(212,160,23,0.2)",
        }}
        data-ocid="home.stats_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div
                  className="text-3xl font-extrabold mb-1"
                  style={{ color: "#d4a017" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-foreground/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About summary */}
      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="home.about_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div
                className="text-xs font-bold tracking-widest uppercase mb-3"
                style={{ color: "#d4a017" }}
              >
                About SBZ Enterprises
              </div>
              <h2
                className="text-3xl md:text-4xl font-extrabold mb-6"
                style={{ color: "#fff" }}
              >
                Your Independent Petroleum Equipment Partner
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                SBZ Enterprises is an independent supplier and solutions
                provider specializing in petroleum equipment, fuel station
                hardware, and industrial fueling systems. Based in Palakkad,
                Kerala, we source and supply equipment from multiple global and
                Indian manufacturers.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-8">
                Our multi-brand sourcing capability ensures you get the most
                suitable equipment for your specific technical requirements —
                whether it's a single fuel dispenser or a complete fuel station
                setup.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Multi-brand sourcing",
                  "Bulk supply capability",
                  "Import/export coordination",
                  "Technical consultation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: "#d4a017" }}
                    />
                    <span className="text-sm text-foreground/70">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="mt-8 inline-flex"
                data-ocid="home.learn_more_button"
              >
                <Button
                  variant="outline"
                  style={{
                    borderColor: "rgba(212,160,23,0.4)",
                    color: "#d4a017",
                  }}
                >
                  Learn More About Us <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div
                className="aspect-video rounded-sm overflow-hidden border"
                style={{ borderColor: "rgba(212,160,23,0.3)" }}
              >
                <img
                  src="/assets/generated/products-hero.dim_1200x600.jpg"
                  alt="Industrial petroleum equipment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-4 -left-4 p-4 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.3)",
                }}
              >
                <div
                  className="text-2xl font-extrabold"
                  style={{ color: "#d4a017" }}
                >
                  15+
                </div>
                <div className="text-xs text-foreground/60">
                  Years Experience
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product categories */}
      <section
        className="py-20"
        style={{ backgroundColor: "#05101e" }}
        data-ocid="home.products_section"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "#d4a017" }}
            >
              Equipment Categories
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold"
              style={{ color: "#fff" }}
            >
              Featured Equipment Categories
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                data-ocid={`home.product_card.${i + 1}`}
              >
                <Link
                  to={cat.href}
                  className="group block rounded-sm overflow-hidden border transition-smooth hover:border-accent"
                  style={{
                    backgroundColor: "#0d1f3c",
                    borderColor: "rgba(212,160,23,0.2)",
                  }}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={cat.img}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3
                      className="text-base font-bold mb-1.5"
                      style={{ color: "#fff" }}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-sm text-foreground/60 mb-4 leading-relaxed">
                      {cat.desc}
                    </p>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase"
                      style={{ color: "#d4a017" }}
                    >
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/products" data-ocid="home.all_products_button">
              <Button
                size="lg"
                className="font-bold tracking-wide"
                style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
              >
                View All Products <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="home.why_section"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "#d4a017" }}
            >
              Why Choose Us
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold"
              style={{ color: "#fff" }}
            >
              The SBZ Enterprises Advantage
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: "rgba(212,160,23,0.1)",
                    color: "#d4a017",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  className="text-base font-bold mb-2"
                  style={{ color: "#fff" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section
        className="py-16 border-y"
        style={{
          backgroundColor: "#05101e",
          borderColor: "rgba(212,160,23,0.2)",
        }}
        data-ocid="home.brands_section"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <div
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#d4a017" }}
            >
              Brands We Supply
            </div>
            <p className="text-sm text-foreground/50">
              Products sourced from leading global petroleum equipment
              manufacturers
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {supportedBrands.map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 text-sm font-bold tracking-wide rounded-sm border transition-smooth hover:border-accent/60"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                  color: "#e8ecf4",
                }}
              >
                {brand}
              </span>
            ))}
          </div>
          <p className="text-center text-xs text-foreground/40 mt-6">
            All trademarks and brand names belong to their respective owners and
            are used only for product identification/reference purposes.
          </p>
        </div>
      </section>

      {/* Inquiry form */}
      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="home.inquiry_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div
                className="text-xs font-bold tracking-widest uppercase mb-3"
                style={{ color: "#d4a017" }}
              >
                Get A Quote
              </div>
              <h2
                className="text-3xl font-extrabold mb-4"
                style={{ color: "#fff" }}
              >
                Ready to Source Petroleum Equipment?
              </h2>
              <p className="text-foreground/60 mb-8 leading-relaxed">
                Share your requirements and we'll provide a detailed quote with
                technical specifications and competitive pricing within 24
                hours.
              </p>
              <div className="space-y-4">
                {[
                  "Fuel station setup & equipment",
                  "Industrial bulk fuel handling",
                  "Fleet fueling systems",
                  "ATG & automation systems",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle
                      className="w-5 h-5 shrink-0"
                      style={{ color: "#d4a017" }}
                    />
                    <span className="text-foreground/70">{item}</span>
                  </div>
                ))}
              </div>
              <div
                className="mt-8 p-4 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
              >
                <p
                  className="text-sm font-bold mb-1"
                  style={{ color: "#d4a017" }}
                >
                  Direct Contact
                </p>
                <p className="text-sm text-foreground/70">
                  +91 91 88 520881 &bull; sbzintl@gmail.com
                </p>
                <p className="text-sm text-foreground/60">
                  Palakkad 678004, Kerala, India
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-sm border"
              style={{
                backgroundColor: "#0d1f3c",
                borderColor: "rgba(212,160,23,0.2)",
              }}
            >
              <InquiryForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
