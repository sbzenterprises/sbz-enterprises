import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const industries = [
  {
    id: "petrol-pumps",
    title: "Petrol Pumps & Fuel Stations",
    desc: "Complete equipment supply for retail fuel stations — dispensers, pumps, ATG systems, forecourt hardware, automation, and storage solutions.",
    icon: "🪣",
    applications: [
      "Fuel dispensers",
      "Submersible pumps",
      "ATG systems",
      "Forecourt accessories",
    ],
  },
  {
    id: "fleet-operators",
    title: "Fleet Operators",
    desc: "Fleet fueling systems, RFID fuel management, bulk dispensers, flow meters, and fuel tracking solutions for private and commercial fleets.",
    icon: "🚚",
    applications: [
      "RFID fuel systems",
      "Flow meters",
      "Fleet dispensers",
      "Fuel management software",
    ],
  },
  {
    id: "mining",
    title: "Mining & Quarrying",
    desc: "Heavy-duty industrial fueling equipment for mining operations — bulk transfer pumps, high-flow dispensers, skid-mounted fuel systems.",
    icon: "⛏️",
    applications: [
      "Bulk transfer pumps",
      "Skid fuel systems",
      "High-flow dispensers",
      "Tank storage",
    ],
  },
  {
    id: "marine",
    title: "Marine & Ports",
    desc: "Marine fueling equipment for ports, harbors, and offshore operations — fuel transfer skids, bulk pumping systems, marine nozzles.",
    icon: "⚓",
    applications: [
      "Marine nozzles",
      "Fuel transfer skids",
      "Bulk pumping",
      "Safety breakaways",
    ],
  },
  {
    id: "industrial",
    title: "Industrial Plants & Factories",
    desc: "Industrial fuel handling systems for power generation, manufacturing, and heavy industry. Bulk fuel storage, transfer, and dispensing.",
    icon: "🏭",
    applications: [
      "Bulk storage tanks",
      "Transfer systems",
      "Flow metering",
      "Generator fueling",
    ],
  },
  {
    id: "logistics",
    title: "Logistics & Transport Hubs",
    desc: "High-throughput fuel dispensing for logistics centers and transport depots. Automation systems for fuel cost tracking and management.",
    icon: "📦",
    applications: [
      "High-flow dispensers",
      "Automation systems",
      "RFID management",
      "Fleet tracking",
    ],
  },
  {
    id: "government",
    title: "Government & Defence",
    desc: "Bulk fuel procurement, storage, and distribution systems for government fleets, military bases, and public sector fuel management.",
    icon: "🏛️",
    applications: [
      "Bulk storage",
      "ATG monitoring",
      "Secure dispensing",
      "Audit systems",
    ],
  },
  {
    id: "aviation",
    title: "Aviation & Airports",
    desc: "Aviation fuel handling equipment, hydrant systems, mobile fueling units, and aviation-grade flow meters for airport fuel operations.",
    icon: "✈️",
    applications: [
      "Aviation dispensers",
      "Hydrant systems",
      "Fuel meters",
      "Mobile units",
    ],
  },
];

export default function Industries() {
  return (
    <div data-ocid="industries.page">
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="industries.hero_section"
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
              Industries Served
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Petroleum Equipment for Every Industry
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              From retail fuel stations to offshore marine operations, we supply
              the right petroleum equipment for diverse industrial applications.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="industries.list_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
                data-ocid={`industries.item.${i + 1}`}
              >
                <div className="text-3xl mb-4">{ind.icon}</div>
                <h3
                  className="text-base font-bold mb-2"
                  style={{ color: "#fff" }}
                >
                  {ind.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed mb-4">
                  {ind.desc}
                </p>
                <ul className="space-y-1">
                  {ind.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-center gap-2 text-xs text-foreground/60"
                    >
                      <span
                        className="w-1 h-1 rounded-full shrink-0"
                        style={{ backgroundColor: "#d4a017" }}
                      />
                      {app}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-16 text-center"
        style={{ backgroundColor: "#05101e" }}
        data-ocid="industries.cta_section"
      >
        <div className="container mx-auto px-6">
          <h2
            className="text-2xl font-extrabold mb-4"
            style={{ color: "#fff" }}
          >
            Serving your industry?
          </h2>
          <p className="text-foreground/60 mb-8">
            Contact us with your specific application requirements for a
            tailored equipment supply solution.
          </p>
          <Link to="/contact" data-ocid="industries.contact_button">
            <Button
              size="lg"
              className="font-bold"
              style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
            >
              Discuss Your Requirements <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
