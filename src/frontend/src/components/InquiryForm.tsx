import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSubmitInquiry } from "@/hooks/useQueries";
import type { InquiryForm as InquiryFormType } from "@/types";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const productOptions = [
  "General Inquiry",
  "Fuel Dispensers",
  "Submersible Turbine Pumps (STP)",
  "Automatic Tank Gauging (ATG) Systems",
  "Flow Meters & Fuel Management",
  "Tanks & Storage Systems",
  "Pipelines & Forecourt Equipment",
  "LPG & Industrial Gas Equipment",
  "Marine & Industrial Fueling",
  "Complete Fuel Station Setup",
  "Other",
];

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending, isError } = useSubmitInquiry();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormType>();

  const onSubmit = async (data: InquiryFormType) => {
    try {
      await mutateAsync(data);
      setSubmitted(true);
      reset();
    } catch (_e) {
      // error shown via isError
    }
  };

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 text-center"
        data-ocid="inquiry.success_state"
      >
        <CheckCircle className="w-16 h-16 mb-4" style={{ color: "#d4a017" }} />
        <h3 className="text-xl font-bold text-foreground mb-2">
          Inquiry Submitted!
        </h3>
        <p className="text-foreground/60 mb-6">
          We've received your inquiry and will respond within 24 hours.
        </p>
        <Button
          onClick={() => setSubmitted(false)}
          variant="outline"
          style={{ borderColor: "#d4a017", color: "#d4a017" }}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      data-ocid="inquiry.form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label
            htmlFor="name"
            className="text-sm font-medium text-foreground/80"
          >
            Full Name *
          </Label>
          <Input
            id="name"
            placeholder="John Smith"
            className="border-input bg-card/50"
            style={{ borderColor: errors.name ? "#ef4444" : undefined }}
            data-ocid="inquiry.name_input"
            {...register("name", { required: true })}
          />
          {errors.name && (
            <p
              className="text-xs text-destructive"
              data-ocid="inquiry.name_field_error"
            >
              Name is required
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="email"
            className="text-sm font-medium text-foreground/80"
          >
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="john@company.com"
            className="border-input bg-card/50"
            data-ocid="inquiry.email_input"
            {...register("email", {
              required: true,
              pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            })}
          />
          {errors.email && (
            <p
              className="text-xs text-destructive"
              data-ocid="inquiry.email_field_error"
            >
              Valid email required
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="phone"
            className="text-sm font-medium text-foreground/80"
          >
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 9876543210"
            className="border-input bg-card/50"
            data-ocid="inquiry.phone_input"
            {...register("phone", { required: true })}
          />
          {errors.phone && (
            <p
              className="text-xs text-destructive"
              data-ocid="inquiry.phone_field_error"
            >
              Phone is required
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="company"
            className="text-sm font-medium text-foreground/80"
          >
            Company Name
          </Label>
          <Input
            id="company"
            placeholder="Your Company Ltd."
            className="border-input bg-card/50"
            data-ocid="inquiry.company_input"
            {...register("company")}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="productInterest"
          className="text-sm font-medium text-foreground/80"
        >
          Product Interest *
        </Label>
        <select
          id="productInterest"
          className="w-full px-3 py-2 text-sm rounded-sm border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          style={{ borderColor: "rgba(212,160,23,0.3)" }}
          data-ocid="inquiry.product_interest_select"
          {...register("productInterest", { required: true })}
        >
          <option value="">Select a product category...</option>
          {productOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.productInterest && (
          <p
            className="text-xs text-destructive"
            data-ocid="inquiry.product_interest_field_error"
          >
            Please select a product interest
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="message"
          className="text-sm font-medium text-foreground/80"
        >
          Message / Requirements
        </Label>
        <textarea
          id="message"
          rows={4}
          placeholder="Describe your requirements, quantity, project details..."
          className="w-full px-3 py-2 text-sm rounded-sm border bg-card/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          style={{ borderColor: "rgba(212,160,23,0.3)" }}
          data-ocid="inquiry.message_textarea"
          {...register("message")}
        />
      </div>

      {isError && (
        <div
          className="flex items-center gap-2 text-sm text-destructive"
          data-ocid="inquiry.error_state"
        >
          <AlertCircle className="w-4 h-4" />
          <span>
            Failed to submit. Please try again or contact us directly.
          </span>
        </div>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full font-bold tracking-wide py-3 text-base"
        style={{ backgroundColor: "#d4a017", color: "#0a1628" }}
        data-ocid="inquiry.submit_button"
      >
        {isPending ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </span>
        ) : (
          "Send Inquiry"
        )}
      </Button>
    </form>
  );
}
