import InquiryForm from "@/components/InquiryForm";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Automatic Tank Gauging Systems",
    desc: "Complete ATG console and probe systems for real-time fuel inventory monitoring across underground storage tanks.",
  },
  {
    name: "Tank Level Probes",
    desc: "Magnetostrictive and float-type probes for accurate continuous level measurement in underground storage tanks.",
  },
  {
    name: "Leak Detection Systems",
    desc: "Automatic leak detection equipment for underground tanks, pipes, and sumps — regulatory compliance ready.",
  },
  {
    name: "Fuel Inventory Management",
    desc: "Software and hardware solutions for automated fuel inventory tracking, reconciliation, and reporting.",
  },
  {
    name: "Interstitial Monitoring",
    desc: "Double-wall tank monitoring sensors and sumps for containment integrity and leak detection.",
  },
  {
    name: "ATG Communication Modules",
    desc: "Remote communication modules for ATG data connectivity to central management and cloud monitoring platforms.",
  },
];

const features = [
  "Real-time fuel level monitoring",
  "Regulatory leak detection compliance",
  "Multi-tank monitoring from single console",
  "Remote data access via TCP/IP",
  "Theft and variance detection alerts",
  "Automatic inventory reconciliation",
];

const brands = ["Veeder-Root", "OPW", "Franklin Fueling"];

export default function ATGSystems() {
  return (
    <div data-ocid="atg-systems.page">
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
              / ATG Systems
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Automatic Tank Gauging Systems
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Advanced fuel inventory monitoring, leak detection, and tank
              gauging systems from Veeder-Root, OPW, and Franklin Fueling.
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
                  src="/assets/generated/atg-systems.dim_600x400.jpg"
                  alt="ATG Systems"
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
                    data-ocid={`atg-systems.item.${i + 1}`}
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
                Key Capabilities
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
