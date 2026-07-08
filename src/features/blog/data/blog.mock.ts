import { CalendarDays } from "lucide-react";

export type ArticleStatus = "PUBLISHED" | "DRAFT" | "UNPUBLISHED";

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  category: string;
  author: string;
  status: ArticleStatus;
  updatedAt: string;
  publishedAt?: string;
  readTime: string;
}

export const blogArticles: BlogArticle[] = [
  {
    id: "1",
    title: "Understanding Dementia Care",
    slug: "understanding-dementia-care",
    excerpt:
      "Supporting loved ones living with dementia through compassionate home care.",
    coverImage: "/images/blog/dementia-care.jpg",
    category: "Dementia Care",
    author: "Premald Care",
    status: "PUBLISHED",
    updatedAt: "2 Jul 2026",
    publishedAt: "2 Jul 2026",
    readTime: "6 min read",
  },
  {
    id: "2",
    title: "How Home Care Supports Independent Living",
    slug: "home-care-supports-independent-living",
    excerpt:
      "Helping older adults remain safe, comfortable, and independent at home.",
    coverImage: "/images/blog/home-care.jpg",
    category: "Home Care",
    author: "Premald Care",
    status: "PUBLISHED",
    updatedAt: "28 Jun 2026",
    publishedAt: "28 Jun 2026",
    readTime: "5 min read",
  },
  {
    id: "3",
    title: "Recognising When a Loved One Needs Extra Support",
    slug: "recognising-care-needs",
    excerpt:
      "Key signs that indicate professional home care may improve quality of life.",
    coverImage: "/images/blog/elder-support.jpg",
    category: "Care Advice",
    author: "Premald Care",
    status: "DRAFT",
    updatedAt: "25 Jun 2026",
    readTime: "8 min read",
  },
  {
    id: "4",
    title: "Benefits of Respite Care for Family Carers",
    slug: "benefits-of-respite-care",
    excerpt:
      "Why taking a break is one of the most important things a family carer can do.",
    coverImage: "/images/blog/respite-care.jpg",
    category: "Respite Care",
    author: "Premald Care",
    status: "UNPUBLISHED",
    updatedAt: "21 Jun 2026",
    readTime: "7 min read",
  },
];

export const blogCategories = [
  { id: "home-care", name: "Home Care" },
  { id: "elderly-support", name: "Elderly Support" },
  { id: "family-guidance", name: "Family Guidance" },
  { id: "care-advice", name: "Care Advice" },
];
