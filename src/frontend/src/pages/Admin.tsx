import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeleteInquiry, useListInquiries } from "@/hooks/useQueries";
import {
  Building,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Tag,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";

export default function Admin() {
  const { data: inquiries, isLoading, isError, refetch } = useListInquiries();
  const { mutate: deleteInquiry } = useDeleteInquiry();

  return (
    <div data-ocid="admin.page">
      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #05101e 0%, #0a1628 100%)",
        }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <div
                className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: "#d4a017" }}
              >
                Admin Panel
              </div>
              <h1 className="text-3xl font-extrabold" style={{ color: "#fff" }}>
                Inquiry Management
              </h1>
            </div>
            <Button
              onClick={() => refetch()}
              variant="outline"
              size="sm"
              className="gap-2"
              style={{ borderColor: "rgba(212,160,23,0.4)", color: "#d4a017" }}
              data-ocid="admin.refresh_button"
            >
              <RefreshCw className="w-4 h-4" /> Refresh
            </Button>
          </div>
        </div>
      </section>

      <section
        className="py-10"
        style={{ backgroundColor: "#0a1628" }}
        data-ocid="admin.inquiries_section"
      >
        <div className="container mx-auto px-6">
          {isLoading && (
            <div className="space-y-4" data-ocid="admin.loading_state">
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} className="h-32 rounded-sm" />
              ))}
            </div>
          )}

          {isError && (
            <div className="text-center py-12" data-ocid="admin.error_state">
              <p className="text-destructive mb-4">Failed to load inquiries.</p>
              <Button onClick={() => refetch()} variant="outline">
                Try Again
              </Button>
            </div>
          )}

          {!isLoading && !isError && (!inquiries || inquiries.length === 0) && (
            <div className="text-center py-12" data-ocid="admin.empty_state">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
              <p className="text-foreground/60">No inquiries yet.</p>
            </div>
          )}

          {!isLoading && inquiries && inquiries.length > 0 && (
            <div className="space-y-4">
              {inquiries.map(
                (
                  inq: {
                    id: bigint;
                    name: string;
                    email: string;
                    phone: string;
                    company: string;
                    productInterest: string;
                    message: string;
                    timestamp: bigint;
                  },
                  i: number,
                ) => (
                  <motion.div
                    key={String(inq.id)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-6 rounded-sm border"
                    style={{
                      backgroundColor: "#0d1f3c",
                      borderColor: "rgba(212,160,23,0.2)",
                    }}
                    data-ocid={`admin.inquiry.${i + 1}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <h3 className="font-bold" style={{ color: "#fff" }}>
                            {inq.name}
                          </h3>
                          <Badge
                            style={{
                              backgroundColor: "rgba(212,160,23,0.15)",
                              color: "#d4a017",
                              border: "1px solid rgba(212,160,23,0.3)",
                            }}
                          >
                            {inq.productInterest}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-foreground/60 mb-3">
                          <span className="flex items-center gap-1.5">
                            <Mail
                              className="w-3.5 h-3.5"
                              style={{ color: "#d4a017" }}
                            />
                            {inq.email}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Phone
                              className="w-3.5 h-3.5"
                              style={{ color: "#d4a017" }}
                            />
                            {inq.phone}
                          </span>
                          {inq.company && (
                            <span className="flex items-center gap-1.5">
                              <Building
                                className="w-3.5 h-3.5"
                                style={{ color: "#d4a017" }}
                              />
                              {inq.company}
                            </span>
                          )}
                        </div>
                        {inq.message && (
                          <p
                            className="text-sm text-foreground/60 border-t pt-3"
                            style={{ borderColor: "rgba(212,160,23,0.1)" }}
                          >
                            {inq.message}
                          </p>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteInquiry(inq.id)}
                        className="shrink-0 text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                        data-ocid={`admin.delete_button.${i + 1}`}
                        aria-label="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ),
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
