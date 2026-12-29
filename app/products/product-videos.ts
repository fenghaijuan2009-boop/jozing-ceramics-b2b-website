type ProductVideo = {
  youtubeId: string;
  poster: string;
  title: string;
  uploadDate: string;
  duration: string;
};

// Match a video by product code so title and URL edits do not change the association.
export const productVideos: Partial<Record<string, ProductVideo>> = {
  "JZ-A11000037361126": {
    youtubeId: "jWOY8ik35OM",
    poster: "/products/import-11000037361126/video-jWOY8ik35OM.webp",
    title: "Wholesale Stock Clearance | 10.8-Inch Red Porcelain Dinner Plates | JOZING",
    uploadDate: "2026-12-29",
    duration: "PT20S",
  },
};
