export type EnquiryStatus = "NEW" | "READ" | "ARCHIVED";

export type ContactEnquiry = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  submittedAt: string;
};

export const contactEnquiries: ContactEnquiry[] = [
  {
    id: "1",
    fullName: "Margaret Wilson",
    email: "margaret@example.com",
    phone: "+44 7400 123456",
    service: "Companionship Care",
    message:
      "I am looking for companionship support for my elderly mother twice a week.",
    status: "NEW",
    submittedAt: "2 hours ago",
  },
  {
    id: "2",
    fullName: "James Carter",
    email: "james@example.com",
    phone: "+44 7700 654321",
    service: "Personal Care",
    message:
      "We need help arranging personal care support for my father after hospital discharge.",
    status: "READ",
    submittedAt: "Yesterday",
  },
  {
    id: "3",
    fullName: "Helen Brooks",
    email: "helen@example.com",
    phone: "+44 7900 222333",
    service: "Live-in Care",
    message:
      "Please send more information about live-in care packages and availability.",
    status: "ARCHIVED",
    submittedAt: "1 week ago",
  },
];
