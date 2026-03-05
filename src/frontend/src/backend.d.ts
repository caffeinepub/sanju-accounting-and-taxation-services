import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ConsultationRequest {
    serviceType: string;
    name: string;
    preferredDateTime: string;
    phone: string;
}
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllConsultationRequests(): Promise<Array<ConsultationRequest>>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    submitConsultation(name: string, phone: string, preferredDateTime: string, serviceType: string): Promise<void>;
    submitContact(name: string, email: string, phone: string, message: string): Promise<void>;
}
