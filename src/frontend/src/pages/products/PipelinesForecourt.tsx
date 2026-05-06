import InquiryForm from "@/components/InquiryForm";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Fuel Dispensing Hoses",
    desc: "High-quality fuel delivery hoses for petrol, diesel, and LPG dispensing — anti-static, pressure-rated construction.",
  },
  {
    name: "Automatic Nozzles",
    desc: "Automatic shut-off nozzles for petrol, diesel, and LPG with flow control and fuel splash prevention.",
  },
  {
    name: "Breakaway Couplings",
    desc: "Safety breakaway couplings for drive-away protection, preserving nozzle and pump equipment integrity.",
  },
  {
    name: "Swivel Joints",
    desc: "Rotary swivel connectors for flexible hose operation, enabling 360-degree rotation under pressure.",
  },
  {
    name: "Fuel Valves & Fittings",
    desc: "Ball valves, check valves, foot valves, and pipeline fittings for fuel distribution systems.",
  },
  {
    name: "Underground Piping Systems",
    desc: "Double-wall flexible pipe systems and fittings for underground fuel conveyance from tanks to dispensers.",
  },
];

const features = [
  "Anti-static construction to IEC standards",
  "ATEX rated for hazardous areas",
  "Petrol, diesel, ethanol, biodiesel compatible",
  "Pressure-rated for system pressures",
  "UV and weathering resistant",
  "CE and FM certified options",
];

const brands = ["OPW", "Elaflex", "Husky"];

export default function PipelinesForecourt() {
  return (
    <div data-ocid="pipelines-forecourt.page">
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
              / Pipelines & Forecourt
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Pipelines & Forecourt Equipment
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Complete range of fuel hoses, nozzles, breakaways, valves and
              forecourt accessories from OPW, Elaflex, and Husky.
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
                  src="/assets/generated/pipelines-forecourt.dim_600x400.jpg"
                  alt="Pipelines & Forecourt"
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
                    data-ocid={`pipelines-forecourt.item.${i + 1}`}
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
                Safety & Standards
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
