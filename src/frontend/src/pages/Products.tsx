import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    id: "fuel-dispensers",
    title: "Fuel Dispensers",
    desc: "STP pumps, single & dual nozzle dispensers, high-flow and fleet fueling dispensers for petrol stations.",
    img: "/assets/generated/fuel-dispenser.dim_600x400.jpg",
    href: "/products/fuel-dispensers",
    brands: ["Tatsuno", "Gilbarco", "Wayne", "Tokheim"],
  },
  {
    id: "stp-pumps",
    title: "Submersible Turbine Pumps",
    desc: "STP systems, turbine systems, pressure systems, and fuel transfer pumps.",
    img: "/assets/generated/stp-pumps.dim_600x400.jpg",
    href: "/products/stp-pumps",
    brands: ["Franklin Fueling", "Red Jacket"],
  },
  {
    id: "atg-systems",
    title: "ATG Systems",
    desc: "Automatic tank gauging, tank monitoring, leak detection, and fuel inventory systems.",
    img: "/assets/generated/atg-systems.dim_600x400.jpg",
    href: "/products/atg-systems",
    brands: ["Veeder-Root", "OPW", "Franklin Fueling"],
  },
  {
    id: "flow-meters",
    title: "Flow Meters & Fuel Management",
    desc: "Digital flow meters, fuel monitoring, automation, fleet management, and RFID systems.",
    img: "/assets/generated/flow-meters.dim_600x400.jpg",
    href: "/products/flow-meters",
    brands: ["Piusi", "Liquid Controls", "Avery Hardoll"],
  },
  {
    id: "tanks-storage",
    title: "Tanks & Storage Systems",
    desc: "Underground, above-ground, double-wall, skid tanks and storage solutions.",
    img: "/assets/generated/tanks-storage.dim_600x400.jpg",
    href: "/products/tanks-storage",
    brands: [],
  },
  {
    id: "pipelines-forecourt",
    title: "Pipelines & Forecourt",
    desc: "Fuel hoses, nozzles, breakaways, valves, pipeline accessories, and forecourt fittings.",
    img: "/assets/generated/pipelines-forecourt.dim_600x400.jpg",
    href: "/products/pipelines-forecourt",
    brands: ["OPW", "Elaflex", "Husky"],
  },
  {
    id: "lpg-gas",
    title: "LPG & Industrial Gas",
    desc: "LPG dispensers, pumps, industrial gas transfer systems, and gas flow systems.",
    img: "/assets/generated/lpg-gas.dim_600x400.jpg",
    href: "/products/lpg-gas",
    brands: [],
  },
  {
    id: "marine-industrial",
    title: "Marine & Industrial Fueling",
    desc: "Fuel transfer skids, bulk transfer pumps, marine fueling equipment.",
    img: "/assets/generated/marine-industrial.dim_600x400.jpg",
    href: "/products/marine-industrial",
    brands: [],
  },
];

export default function Products() {
  return (
    <div data-ocid="products.page">
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="products.hero_section"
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
              Product Catalogue
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Petroleum Equipment Supply
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Multi-brand sourcing across all major petroleum equipment
              categories. Equipment sourced from leading global manufacturers
              based on your project requirements.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="products.catalogue_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`products.item.${i + 1}`}
              >
                <Link
                  to={cat.href}
                  className="group block rounded-sm overflow-hidden border h-full transition-smooth hover:border-accent"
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
                      className="text-sm font-bold mb-2"
                      style={{ color: "#fff" }}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-xs text-foreground/60 mb-3 leading-relaxed">
                      {cat.desc}
                    </p>
                    {cat.brands.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {cat.brands.slice(0, 3).map((b) => (
                          <span
                            key={b}
                            className="text-[10px] px-2 py-0.5 rounded-sm"
                            style={{
                              backgroundColor: "rgba(212,160,23,0.1)",
                              color: "#d4a017",
                              border: "1px solid rgba(212,160,23,0.2)",
                            }}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase"
                      style={{ color: "#d4a017" }}
                    >
                      View Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
