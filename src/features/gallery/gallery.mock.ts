export type GalleryAlbum = {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  imageCount: number;
  status: "DRAFT" | "PUBLISHED";
  updatedAt: string;
};

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: "daily-care",
    title: "Daily Home Care",
    slug: "daily-home-care",
    description: "Warm everyday moments showing compassionate home support.",
    coverImage: "/images/gallery/daily-care.jpg",
    imageCount: 12,
    status: "PUBLISHED",
    updatedAt: "2 days ago",
  },
  {
    id: "companionship",
    title: "Companionship",
    slug: "companionship",
    description: "Friendly visits, conversation, and meaningful connection.",
    coverImage: "/images/gallery/companionship.jpg",
    imageCount: 8,
    status: "PUBLISHED",
    updatedAt: "1 week ago",
  },
  {
    id: "community",
    title: "Community Support",
    slug: "community-support",
    description: "Supporting clients with independence outside the home.",
    coverImage: "/images/gallery/community.jpg",
    imageCount: 10,
    status: "DRAFT",
    updatedAt: "3 weeks ago",
  },
];

export type GalleryImage = {
  id: string;
  albumId: string;
  title: string;
  imageUrl: string;
  isCover: boolean;
  uploadedAt: string;
};

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    albumId: "daily-care",
    title: "Morning care support",
    imageUrl: "/images/gallery/daily-care.jpg",
    isCover: true,
    uploadedAt: "2 days ago",
  },
  {
    id: "2",
    albumId: "daily-care",
    title: "Friendly companionship",
    imageUrl: "/images/gallery/companionship.jpg",
    isCover: false,
    uploadedAt: "3 days ago",
  },
  {
    id: "3",
    albumId: "daily-care",
    title: "Community visit",
    imageUrl: "/images/gallery/community.jpg",
    isCover: false,
    uploadedAt: "1 week ago",
  },
];
