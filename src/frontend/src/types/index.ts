export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  productInterest: string;
  message: string;
}

export interface Inquiry extends InquiryForm {
  id: number;
  timestamp: number;
}

export interface SubmitInquiryResponse {
  id: bigint;
  success: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ProductCategory {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  icon: string;
}
