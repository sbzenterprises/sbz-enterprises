import InquiryForm from "@/components/InquiryForm";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Marine Fuel Transfer Skids",
    desc: "Skid-mounted fuel transfer pump packages for port and ship fueling operations with flow metering and safety systems.",
  },
  {
    name: "Bulk Transfer Pumps",
    desc: "High-capacity centrifugal and gear pumps for bulk fuel transfer at ports, depots, and industrial facilities.",
  },
  {
    name: "Barge Fueling Systems",
    desc: "Modular fueling systems for barge and ship-to-ship fuel transfer operations in marine environments.",
  },
  {
    name: "Industrial Fueling Skids",
    desc: "Custom-built industrial fuel supply skids for power plants, mining operations, and large industrial facilities.",
  },
  {
    name: "Tanker Loading Arms",
    desc: "Loading arm systems for efficient and safe fuel transfer between tanker trucks and storage tanks.",
  },
  {
    name: "Emergency Generator Fueling",
    desc: "Automated fueling systems for standby generator fuel management, day tanks, and automatic refill systems.",
  },
];

const features = [
  "ATEX and marine certified equipment",
  "Stainless steel and coated steel construction",
  "Flow rates from 200 to 5,000+ LPM",
  "Intrinsically safe control systems",
  "Emergency shutoff capability",
  "Meter proving and calibration options",
];

export default function MarineIndustrial() {
  return (
    <div data-ocid="marine-industrial.page">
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
              / Marine & Industrial
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Marine & Industrial Fueling
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Heavy-duty fuel transfer skids, bulk transfer pumps, marine
              fueling equipment, and industrial fueling systems for demanding
              applications.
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
                  src="/assets/generated/marine-industrial.dim_600x400.jpg"
                  alt="Marine & Industrial Fueling"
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
                    data-ocid={`marine-industrial.item.${i + 1}`}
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
                Industrial Specifications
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
                data-ocid="marine-industrial.brands_section"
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
                    "Piusi",
                    "Graco",
                    "Colder Products Company",
                    "Gorman-Rupp",
                    "Blackmer (PSG)",
                    "Emco Wheaton",
                    "Various industrial fueling equipment manufacturers",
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
