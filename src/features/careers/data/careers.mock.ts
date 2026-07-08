export type CareerStatus = "OPEN" | "DRAFT" | "CLOSED";

export type CareerVacancy = {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  type: string;
  applications: number;
  status: CareerStatus;
  updatedAt: string;
};

export const careerVacancies: CareerVacancy[] = [
  {
    id: "care-assistant",
    title: "Care Assistant",
    slug: "care-assistant",
    department: "Care Team",
    location: "London, UK",
    type: "Full-time",
    applications: 18,
    status: "OPEN",
    updatedAt: "2 days ago",
  },
  {
    id: "live-in-carer",
    title: "Live-in Carer",
    slug: "live-in-carer",
    department: "Care Team",
    location: "Manchester, UK",
    type: "Full-time",
    applications: 9,
    status: "OPEN",
    updatedAt: "1 week ago",
  },
  {
    id: "care-coordinator",
    title: "Care Coordinator",
    slug: "care-coordinator",
    department: "Operations",
    location: "Birmingham, UK",
    type: "Part-time",
    applications: 4,
    status: "DRAFT",
    updatedAt: "3 weeks ago",
  },
  {
    id: "support-worker",
    title: "Support Worker",
    slug: "support-worker",
    department: "Care Team",
    location: "Leeds, UK",
    type: "Full-time",
    applications: 22,
    status: "CLOSED",
    updatedAt: "1 month ago",
  },
];
