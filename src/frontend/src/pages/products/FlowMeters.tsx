import InquiryForm from "@/components/InquiryForm";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Digital Flow Meters",
    desc: "High-accuracy digital flow meters for fuel measurement in dispensing, transfer, and custody metering applications.",
  },
  {
    name: "Fuel Management Systems",
    desc: "Integrated hardware and software platforms for monitoring fuel consumption, stock levels, and transaction data.",
  },
  {
    name: "RFID Fuel Access Systems",
    desc: "RFID-based fuel authorization systems for fleet and industrial fueling with real-time transaction logging.",
  },
  {
    name: "Fleet Management Systems",
    desc: "Complete fleet fueling management platforms combining RFID identification, flow metering, and reporting software.",
  },
  {
    name: "Oval Gear Flow Meters",
    desc: "Precision positive displacement oval gear meters for accurate measurement of diesel and heavy fuel oils.",
  },
  {
    name: "Turbine Flow Meters",
    desc: "Turbine-type meters for high-flow petroleum measurement in transfer and dispensing applications.",
  },
];

const features = [
  "Measurement accuracy ±0.2% to ±0.5%",
  "Display and pulse output options",
  "Temperature compensation capability",
  "Batch dispensing preset controls",
  "Data logging and reporting",
  "RFID / card integration ready",
];

const brands = ["Piusi", "Liquid Controls", "Avery Hardoll"];

export default function FlowMeters() {
  return (
    <div data-ocid="flow-meters.page">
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
              / Flow Meters
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Flow Meters & Fuel Management
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Precision digital flow meters, RFID fuel management systems, and
              fleet automation from Piusi, Liquid Controls, and Avery Hardoll.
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
                  src="/assets/generated/flow-meters.dim_600x400.jpg"
                  alt="Flow Meters"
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
                    data-ocid={`flow-meters.item.${i + 1}`}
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
                Technical Specifications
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
