export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  selectedServiceIds: string[];
  projectDescription: string;
  additionalRequirements: string;
}

export interface PreparedEnquiryBrief {
  preparedAt: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string | null;
  selectedServiceTitles: string[];
  projectDescription: string;
  additionalRequirements: string | null;
  summaryText: string;
  whatsappUrl: string;
  mailtoUrl: string;
}
