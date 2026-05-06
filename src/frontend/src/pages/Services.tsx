import InquiryForm from "@/components/InquiryForm";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  FileSearch,
  Globe,
  HelpCircle,
  Package,
  Settings,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: <Package className="w-8 h-8" />,
    title: "Equipment Sourcing",
    desc: "Multi-brand sourcing of petroleum equipment from leading global and Indian manufacturers. We identify the best technical fit for your requirements across Tatsuno, Gilbarco, Veeder-Root, Franklin Fueling, and more.",
    points: [
      "Technical specification matching",
      "Multiple brand comparisons",
      "Competitive price benchmarking",
    ],
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: "Supply Chain Support",
    desc: "End-to-end supply chain management from procurement to delivery. We handle logistics coordination, documentation, and ensure timely supply for project timelines.",
    points: [
      "Procurement management",
      "Delivery coordination",
      "Project timeline alignment",
    ],
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: "Fuel Station Setup Support",
    desc: "Comprehensive equipment supply coordination for new fuel station projects. We source all required equipment — dispensers, pumps, ATG systems, forecourt accessories — from appropriate suppliers.",
    points: [
      "Complete equipment lists",
      "Brand selection guidance",
      "Phased supply planning",
    ],
  },
  {
    icon: <FileSearch className="w-8 h-8" />,
    title: "Industrial Procurement",
    desc: "Specialized procurement services for industrial fueling systems, bulk fuel handling, and fleet fueling infrastructure for factories, mines, logistics hubs, and marine facilities.",
    points: [
      "Industrial spec compliance",
      "Bulk quantity handling",
      "Technical documentation",
    ],
  },
  {
    icon: <HelpCircle className="w-8 h-8" />,
    title: "Technical Consultation",
    desc: "Expert consultation on equipment selection, compatibility assessment, and system integration. We help you identify the right equipment for your fuel type, flow requirements, and automation needs.",
    points: [
      "System compatibility review",
      "Flow calculation support",
      "Automation integration advice",
    ],
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Export/Import Coordination",
    desc: "International sourcing and import coordination for specialized petroleum equipment not readily available domestically. Customs documentation support and international freight coordination.",
    points: [
      "International sourcing",
      "Import documentation",
      "Customs coordination",
    ],
  },
];

export default function Services() {
  return (
    <div data-ocid="services.page">
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="services.hero_section"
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
              Services
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Petroleum Equipment Supply Services
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              From single equipment sourcing to complete fuel station setup —
              comprehensive supply chain services for petroleum equipment.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="services.list_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
                data-ocid={`services.item.${i + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-sm flex items-center justify-center mb-5"
                  style={{
                    backgroundColor: "rgba(212,160,23,0.1)",
                    color: "#d4a017",
                  }}
                >
                  {svc.icon}
                </div>
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: "#fff" }}
                >
                  {svc.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed mb-4">
                  {svc.desc}
                </p>
                <ul className="space-y-1.5">
                  {svc.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm text-foreground/70"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "#d4a017" }}
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ backgroundColor: "#05101e" }}
        data-ocid="services.inquiry_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div
                className="text-xs font-bold tracking-widest uppercase mb-3"
                style={{ color: "#d4a017" }}
              >
                Discuss Your Requirements
              </div>
              <h2
                className="text-3xl font-extrabold mb-4"
                style={{ color: "#fff" }}
              >
                Let Us Source The Right Equipment For You
              </h2>
              <p className="text-foreground/60 leading-relaxed">
                Whether you're setting up a new fuel station, expanding an
                existing facility, or need specialized industrial fueling
                equipment — our team will identify the right multi-brand
                solution at competitive prices.
              </p>
            </div>
            <div
              className="p-8 rounded-sm border"
              style={{
                backgroundColor: "#0d1f3c",
                borderColor: "rgba(212,160,23,0.2)",
              }}
            >
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
