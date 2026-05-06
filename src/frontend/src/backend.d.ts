import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SubmitInquiryResponse {
    id: InquiryId;
    success: boolean;
}
export type InquiryId = bigint;
export interface SubmitInquiryRequest {
    name: string;
    email: string;
    company: string;
    message: string;
    productInterest: string;
    phone: string;
}
export interface Inquiry {
    id: InquiryId;
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: bigint;
    productInterest: string;
    phone: string;
}
export interface backendInterface {
    deleteInquiry(id: InquiryId): Promise<boolean>;
    listInquiries(): Promise<Array<Inquiry>>;
    submitInquiry(req: SubmitInquiryRequest): Promise<SubmitInquiryResponse>;
}
