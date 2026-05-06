import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const brands = [
  {
    name: "Tatsuno",
    category: "Fuel Dispensers",
    desc: "Japanese manufacturer of fuel dispensers and measuring systems for petroleum stations.",
    products: ["Fuel dispensers", "Preset dispensers", "Commercial dispensers"],
  },
  {
    name: "Gilbarco Veeder-Root",
    category: "Fuel Dispensers / ATG",
    desc: "Leading global provider of fuel dispensing and fleet management technology.",
    products: ["Encore dispensers", "ATG systems", "POS systems"],
  },
  {
    name: "Wayne",
    category: "Fuel Dispensers",
    desc: "Global manufacturer of fuel dispensing equipment for retail and commercial applications.",
    products: [
      "Ovation dispensers",
      "Commercial dispensers",
      "Fleet dispensers",
    ],
  },
  {
    name: "Tokheim",
    category: "Fuel Dispensers",
    desc: "European fuel dispenser manufacturer with advanced flow measurement technology.",
    products: ["Quantium dispensers", "Fleet systems", "Accessories"],
  },
  {
    name: "Piusi",
    category: "Flow Meters",
    desc: "Italian manufacturer specializing in fluid handling and fuel management systems.",
    products: ["Flow meters", "Fuel management", "RFID systems"],
  },
  {
    name: "Censtar",
    category: "Fuel Dispensers",
    desc: "Chinese manufacturer of fuel dispensers for diverse petroleum station configurations.",
    products: ["CS series dispensers", "LPG dispensers", "Fleet dispensers"],
  },
  {
    name: "Franklin Fueling Systems",
    category: "STP / ATG",
    desc: "US manufacturer of submersible pumps, ATG systems, and underground storage tank equipment.",
    products: ["STP pumps", "ATG probes", "Pipe systems"],
  },
  {
    name: "Red Jacket",
    category: "STP Pumps",
    desc: "Established brand for submersible turbine pumps used in petroleum storage systems.",
    products: ["STP pumps", "Turbine systems", "Motor protection"],
  },
  {
    name: "Veeder-Root",
    category: "ATG Systems",
    desc: "Leading manufacturer of automatic tank gauging and fuel inventory management systems.",
    products: ["TLS-450 ATG", "Mag-SUMP probes", "Vapor recovery"],
  },
  {
    name: "OPW",
    category: "ATG / Forecourt",
    desc: "Global leader in fluid handling products for petroleum retail and industrial applications.",
    products: ["ATG systems", "Nozzles", "Breakaways", "Valves"],
  },
  {
    name: "Elaflex",
    category: "Hoses & Nozzles",
    desc: "German manufacturer of rubber and thermoplastic hoses, nozzles, and breakaway couplings.",
    products: ["Fuel hoses", "Nozzles", "Breakaway couplers"],
  },
  {
    name: "Husky",
    category: "Nozzles & Fittings",
    desc: "Manufacturer of nozzles, swivels, and fluid handling products for fuel station forecourts.",
    products: ["Dispensing nozzles", "Swivel joints", "Hose accessories"],
  },
  {
    name: "Liquid Controls",
    category: "Flow Meters",
    desc: "Manufacturer of precision flow metering equipment for petroleum and industrial liquids.",
    products: ["Positive displacement meters", "Industrial meters"],
  },
  {
    name: "Avery Hardoll",
    category: "Flow Meters",
    desc: "UK manufacturer of flow meters and measurement systems for aviation and industrial fuel.",
    products: ["Aviation meters", "Industrial meters", "Systems"],
  },
];

export default function Brands() {
  return (
    <div data-ocid="brands.page">
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="brands.hero_section"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div
              className="text-xs font-bold tracking-widest uppercase mb-4"
              style={{ color: "#d4a017" }}
            >
              Brands We Supply
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Global Petroleum Equipment Brands
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              We independently source and supply equipment from various global
              manufacturers based on customer requirements.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="brands.list_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
                data-ocid={`brands.item.${i + 1}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-base font-bold" style={{ color: "#fff" }}>
                    {brand.name}
                  </h3>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-sm shrink-0 ml-2"
                    style={{
                      backgroundColor: "rgba(212,160,23,0.1)",
                      color: "#d4a017",
                      border: "1px solid rgba(212,160,23,0.2)",
                    }}
                  >
                    {brand.category}
                  </span>
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed mb-3">
                  {brand.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {brand.products.map((p) => (
                    <span
                      key={p}
                      className="text-xs px-2 py-0.5 rounded-sm"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.05)",
                        color: "#a0aec0",
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div
            className="mt-10 p-6 rounded-sm border text-center"
            style={{
              backgroundColor: "#0d1f3c",
              borderColor: "rgba(212,160,23,0.2)",
            }}
          >
            <p className="text-sm text-foreground/50 leading-relaxed">
              <strong className="text-foreground/70">Disclaimer:</strong> We
              independently source and supply equipment from various global
              manufacturers based on customer requirements. All trademarks,
              logos, and brand names are property of their respective owners and
              are used strictly for identification/reference purposes only. SBZ
              Enterprises is not an official dealer, authorized distributor, or
              franchise of any listed brand.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 text-center"
        style={{ backgroundColor: "#05101e" }}
        data-ocid="brands.cta_section"
      >
        <div className="container mx-auto px-6">
          <h2
            className="text-2xl font-extrabold mb-4"
            style={{ color: "#fff" }}
          >
            Need a specific brand or model?
          </h2>
          <p className="text-foreground/60 mb-8">
            Share your requirements and we'll source the right equipment for
            your project.
          </p>
          <Link to="/contact" data-ocid="brands.contact_button">
            <Button
              size="lg"
              className="font-bold"
              style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
            >
              Request Equipment <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
