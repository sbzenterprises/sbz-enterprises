import InquiryForm from "@/components/InquiryForm";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

const contactDetails = [
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Phone",
    value: "+91 91 88 520881",
    href: "tel:+919188520881",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "sbzintl@gmail.com",
    href: "mailto:sbzintl@gmail.com",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Address",
    value: "Palakkad 678004, Kerala, India",
    href: "https://maps.google.com/?q=Palakkad,Kerala,India",
  },
  {
    icon: <ExternalLink className="w-5 h-5" />,
    label: "Website",
    value: "www.sbze.in",
    href: "https://www.sbze.in",
  },
];

export default function Contact() {
  return (
    <div data-ocid="contact.page">
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #05101e 0%, #0a1628 50%, #1a2f5e 100%)",
        }}
        data-ocid="contact.hero_section"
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
              Contact Us
            </div>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#fff" }}
            >
              Get In Touch
            </h1>
            <p className="text-lg text-foreground/70 max-w-xl">
              Ready to source petroleum equipment? Fill the inquiry form or
              reach us directly — we respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="py-20"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="contact.main_section"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2
                  className="text-2xl font-extrabold mb-6"
                  style={{ color: "#fff" }}
                >
                  Contact Details
                </h2>
                <div className="space-y-4">
                  {contactDetails.map((cd) => (
                    <a
                      key={cd.label}
                      href={cd.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 rounded-sm border transition-smooth hover:border-accent group"
                      style={{
                        backgroundColor: "#0d1f3c",
                        borderColor: "rgba(212,160,23,0.2)",
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0 transition-smooth group-hover:bg-accent/20"
                        style={{
                          backgroundColor: "rgba(212,160,23,0.1)",
                          color: "#d4a017",
                        }}
                      >
                        {cd.icon}
                      </div>
                      <div>
                        <div className="text-xs text-foreground/50 mb-0.5">
                          {cd.label}
                        </div>
                        <div className="text-sm font-medium text-foreground/90">
                          {cd.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                <a
                  href="https://wa.me/919188520881"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 mt-6 w-full py-3 rounded-sm text-sm font-bold transition-smooth hover:opacity-90"
                  style={{ backgroundColor: "#25D366", color: "#fff" }}
                  data-ocid="contact.whatsapp_button"
                  aria-label="Chat on WhatsApp"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <title>WhatsApp</title>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>

                <div
                  className="mt-6 p-4 rounded-sm border"
                  style={{
                    backgroundColor: "#0d1f3c",
                    borderColor: "rgba(212,160,23,0.2)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4" style={{ color: "#d4a017" }} />
                    <span
                      className="text-sm font-bold"
                      style={{ color: "#d4a017" }}
                    >
                      Business Hours
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-foreground/60">
                    <div className="flex justify-between">
                      <span>Monday – Saturday</span>
                      <span>9:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                    <div className="mt-2 text-xs text-foreground/50">
                      IST (Indian Standard Time, UTC+5:30)
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 p-8 rounded-sm border"
              style={{
                backgroundColor: "#0d1f3c",
                borderColor: "rgba(212,160,23,0.2)",
              }}
            >
              <h2 className="text-xl font-bold mb-6" style={{ color: "#fff" }}>
                Send An Inquiry
              </h2>
              <InquiryForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-0" data-ocid="contact.map_section">
        <div
          className="h-64 flex items-center justify-center border-t"
          style={{
            backgroundColor: "#05101e",
            borderColor: "rgba(212,160,23,0.2)",
          }}
        >
          <div className="text-center">
            <MapPin
              className="w-8 h-8 mx-auto mb-2"
              style={{ color: "#d4a017" }}
            />
            <p className="text-sm text-foreground/60">
              SBZ Enterprises — Palakkad 678004, Kerala, India
            </p>
            <a
              href="https://maps.google.com/?q=Palakkad,Kerala,India"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs mt-1 inline-block transition-colors hover:text-accent"
              style={{ color: "#d4a017" }}
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
