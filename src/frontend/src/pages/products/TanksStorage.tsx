import InquiryForm from "@/components/InquiryForm";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Underground Storage Tanks (UST)",
    desc: "Fiberglass and steel underground fuel storage tanks for petrol station forecourts, compliant with safety standards.",
  },
  {
    name: "Above-Ground Storage Tanks (AST)",
    desc: "Bulk fuel storage tanks for industrial sites, fleet depots, and commercial fuel storage above ground.",
  },
  {
    name: "Double-Wall Tanks",
    desc: "Double-wall tank systems with interstitial monitoring for environmental protection and leak containment.",
  },
  {
    name: "Skid-Mounted Fuel Tanks",
    desc: "Self-contained skid-mounted fuel storage units with integrated dispensing for mobile and remote applications.",
  },
  {
    name: "Bunded Fuel Tanks",
    desc: "Safety-bunded above-ground tanks with containment for industrial and construction site fuel storage.",
  },
  {
    name: "Tank Accessories & Fittings",
    desc: "Sump chambers, fill points, vent caps, overfill prevention valves, and UST accessories.",
  },
];

const features = [
  "Fiberglass or steel construction options",
  "Single and double-wall configurations",
  "Capacity from 1,000L to 100,000L+",
  "Overfill prevention systems included",
  "Environmental protection compliance",
  "Corrosion-resistant internal lining",
];

export default function TanksStorage() {
  return (
    <div data-ocid="tanks-storage.page">
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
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
              <Link to="/products" className="hover:text-accent/80">
                Products
              </Link>{" "}
              / Tanks & Storage
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Tanks & Storage Systems
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Underground, above-ground, double-wall and skid-mounted fuel
              storage tank solutions for petrol stations and industrial
              facilities.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#0a1628" }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div
                className="aspect-video rounded-sm overflow-hidden mb-8 border"
                style={{ borderColor: "rgba(212,160,23,0.3)" }}
              >
                <img
                  src="/assets/generated/tanks-storage.dim_600x400.jpg"
                  alt="Tanks & Storage"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2
                className="text-2xl font-extrabold mb-6"
                style={{ color: "#fff" }}
              >
                Product Range
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {products.map((p, i) => (
                  <div
                    key={p.name}
                    className="p-4 rounded-sm border"
                    style={{
                      backgroundColor: "#0d1f3c",
                      borderColor: "rgba(212,160,23,0.2)",
                    }}
                    data-ocid={`tanks-storage.item.${i + 1}`}
                  >
                    <h3
                      className="text-sm font-bold mb-1.5"
                      style={{ color: "#fff" }}
                    >
                      {p.name}
                    </h3>
                    <p className="text-xs text-foreground/60 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
              <h2
                className="text-2xl font-extrabold mb-6"
                style={{ color: "#fff" }}
              >
                Specifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <CheckCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: "#d4a017" }}
                    />
                    <span className="text-sm text-foreground/70">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div
                className="p-5 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
                data-ocid="tanks-storage.brands_section"
              >
                <h3
                  className="text-base font-bold mb-1"
                  style={{ color: "#d4a017" }}
                >
                  Brands & Manufacturers
                </h3>
                <p className="text-xs text-foreground/50 mb-4">
                  Equipment independently sourced from leading manufacturers
                </p>
                <ul className="space-y-2">
                  {[
                    "ZCL Composites",
                    "Containment Solutions",
                    "Xerxes Corporation",
                    "Permatank",
                    "Fuel Storage Systems",
                    "Custom Industrial Fabricators",
                    "Multi-brand sourcing available",
                  ].map((b) => (
                    <li
                      key={b}
                      className="text-sm text-foreground/70 flex items-center gap-2"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "#d4a017" }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-foreground/40 mt-4 leading-relaxed">
                  All brand names are used for identification purposes only.
                </p>
              </div>
              <div
                className="p-5 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
              >
                <h3
                  className="text-base font-bold mb-4"
                  style={{ color: "#fff" }}
                >
                  Get A Quote
                </h3>
                <InquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
