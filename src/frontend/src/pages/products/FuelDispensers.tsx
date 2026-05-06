import InquiryForm from "@/components/InquiryForm";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Single Nozzle Fuel Dispenser",
    desc: "Standard retail dispenser for petrol and diesel, suitable for single-grade forecourts.",
  },
  {
    name: "Dual Nozzle Fuel Dispenser",
    desc: "Twin-sided dispensers for petrol and diesel, ideal for high-traffic fuel stations.",
  },
  {
    name: "High-Flow Dispensers",
    desc: "Heavy-duty dispensers designed for truck stops, commercial vehicles, and high-throughput operations.",
  },
  {
    name: "Fleet Fueling Dispensers",
    desc: "RFID-enabled fleet dispensers with automated fuel authorization and transaction logging.",
  },
  {
    name: "Diesel Dispensing Units",
    desc: "Dedicated diesel dispensing systems for commercial transport, mining, and logistics operations.",
  },
  {
    name: "Mobile Dispensing Systems",
    desc: "Portable and mobile fuel dispensing units for remote sites, mines, and construction projects.",
  },
  {
    name: "LPG & CNG Dispensers",
    desc: "Specialized dispensers for LPG autogas and CNG fueling stations.",
  },
  {
    name: "Multi-Product Dispensers",
    desc: "Multi-grade dispensers capable of dispensing multiple fuel types from a single unit.",
  },
];

const features = [
  "Electronic display with preset controls",
  "Flow rate measurement accuracy",
  "Multiple communication interfaces",
  "RFID and card authorization",
  "Remote monitoring capability",
  "Anti-skimming protection",
  "Vapor recovery compliance",
  "Stainless steel construction",
];

const brands = ["Tatsuno", "Gilbarco", "Wayne", "Tokheim", "Piusi", "Censtar"];

export default function FuelDispensers() {
  return (
    <div data-ocid="fuel-dispensers.page">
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
              / Fuel Dispensers
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Fuel Dispensers
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Complete range of fuel dispensing equipment sourced from leading
              global manufacturers including Tatsuno, Gilbarco, Wayne, Tokheim,
              and more.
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
                  src="/assets/generated/fuel-dispenser.dim_600x400.jpg"
                  alt="Fuel Dispensers"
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
                    data-ocid={`fuel-dispensers.item.${i + 1}`}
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
                Key Features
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
                  borderColor: "rgba(212,160,23,0.3)",
                }}
              >
                <h3
                  className="text-sm font-bold tracking-widest uppercase mb-4"
                  style={{ color: "#d4a017" }}
                >
                  Brands We Supply
                </h3>
                <div className="flex flex-wrap gap-2">
                  {brands.map((b) => (
                    <span
                      key={b}
                      className="text-xs px-3 py-1 rounded-sm"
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
                <p className="text-[10px] text-foreground/40 mt-3">
                  Brands listed for reference. All trademarks belong to their
                  respective owners.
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
