import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Globe,
  Package,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";

const capabilities = [
  {
    icon: <Package className="w-6 h-6" />,
    title: "Multi-Brand Sourcing",
    desc: "We independently source petroleum equipment from leading global manufacturers based on your exact technical requirements and budget.",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Import/Export Coordination",
    desc: "International procurement support for sourcing specialized equipment not readily available in India.",
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Technical Consultation",
    desc: "Expert technical guidance for equipment selection, compatibility assessment, and fuel station integration.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Bulk Supply Capability",
    desc: "Capacity to handle large volume orders for fuel station chains, industrial facilities, and government projects.",
  },
];

const expertise = [
  "Fuel dispenser sourcing and supply",
  "Submersible turbine pump systems",
  "Automatic tank gauging systems",
  "Flow meters & fuel management",
  "Underground & above-ground tanks",
  "Forecourt equipment & accessories",
  "LPG & industrial gas equipment",
  "Marine fueling systems",
];

export default function About() {
  return (
    <div data-ocid="about.page">
      {/* Hero */}
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="about.hero_section"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div
              className="text-xs font-bold tracking-widest uppercase mb-4"
              style={{ color: "#d4a017" }}
            >
              About Us
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-6"
              style={{ color: "#fff" }}
            >
              Independent Petroleum Equipment Supplier & Solutions Provider
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              SBZ Enterprises is a Palakkad-based independent industrial supply
              platform specializing in petroleum equipment, fuel station
              hardware, and industrial fueling systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company overview */}
      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="about.overview_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-3xl font-extrabold mb-6"
                style={{ color: "#fff" }}
              >
                Who We Are
              </h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                <p>
                  SBZ Enterprises operates as an independent multi-brand
                  petroleum equipment supplier serving fuel stations, industrial
                  plants, fleet operators, and government agencies across India.
                  We are not tied to any single brand or manufacturer — our goal
                  is to provide you with the most technically suitable and
                  commercially competitive equipment for your specific project.
                </p>
                <p>
                  With deep industry knowledge and established sourcing
                  networks, we supply equipment from leading global brands
                  including Tatsuno, Gilbarco, Wayne, Veeder-Root, OPW, Franklin
                  Fueling, Piusi, Elaflex, Tokheim, Red Jacket, and Husky —
                  based on customer requirements.
                </p>
                <p>
                  Our services span from single equipment supply to complete
                  fuel station setup coordination, including technical
                  consultation, multi-brand sourcing, and import/export support.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {expertise.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: "#d4a017" }}
                    />
                    <span className="text-sm text-foreground/70">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.3)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: "#d4a017" }}
                >
                  Our Mission
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  To be the most reliable independent petroleum equipment
                  supplier in India, providing multi-brand sourcing solutions
                  with technical expertise and competitive pricing for fuel
                  station operators, industrial plants, and fleet managers.
                </p>
              </div>
              <div
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.3)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: "#d4a017" }}
                >
                  Our Positioning
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  We independently source and supply petroleum equipment from
                  multiple global manufacturers. We are not an official dealer,
                  authorized distributor, or franchise of any brand. This
                  independence allows us to recommend the best-fit solution for
                  each customer without brand bias.
                </p>
              </div>
              <div
                className="p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.3)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: "#d4a017" }}
                >
                  Contact Details
                </h3>
                <div className="space-y-1.5 text-sm text-foreground/70">
                  <p>SBZ Enterprises, Palakkad 678004, Kerala, India</p>
                  <p>Phone: +91 91 88 520881</p>
                  <p>Email: sbzintl@gmail.com</p>
                  <p>Web: www.sbze.in</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        className="py-20"
        style={{ backgroundColor: "#05101e" }}
        data-ocid="about.capabilities_section"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "#d4a017" }}
            >
              What We Offer
            </div>
            <h2 className="text-3xl font-extrabold" style={{ color: "#fff" }}>
              Our Core Capabilities
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 p-6 rounded-sm border"
                style={{
                  backgroundColor: "#0d1f3c",
                  borderColor: "rgba(212,160,23,0.2)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "rgba(212,160,23,0.1)",
                    color: "#d4a017",
                  }}
                >
                  {cap.icon}
                </div>
                <div>
                  <h3
                    className="text-base font-bold mb-2"
                    style={{ color: "#fff" }}
                  >
                    {cap.title}
                  </h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-center"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="about.cta_section"
      >
        <div className="container mx-auto px-6">
          <h2
            className="text-2xl font-extrabold mb-4"
            style={{ color: "#fff" }}
          >
            Ready to discuss your petroleum equipment needs?
          </h2>
          <p className="text-foreground/60 mb-8">
            Contact our team for multi-brand sourcing solutions and competitive
            pricing.
          </p>
          <Link to="/contact" data-ocid="about.contact_button">
            <Button
              size="lg"
              className="font-bold tracking-wide"
              style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
            >
              Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
