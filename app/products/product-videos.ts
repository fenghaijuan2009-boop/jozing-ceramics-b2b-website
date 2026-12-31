export type ProductVideo = {
  title: string;
  uploadDate: string;
  duration: string;
  startMuted?: boolean;
} & ({ youtubeId: string; src?: never } | { src: string; youtubeId?: never });

// Match a video by product code so title and URL edits do not change the association.
export const productVideos: Partial<Record<string, ProductVideo>> = {
  "JZ-A1601687735580": {
    youtubeId: "SGq0h_q9PWc",
    title: "Wholesale Ceramic Soup Spoons | 500 for US$95 Before Freight | JOZING",
    uploadDate: "2026-12-31",
    duration: "PT22S",
  },
  "JZ-A1601783911911": {
    youtubeId: "Ee8yvWTSTis",
    title: "Wholesale Ceramic Coffee Mugs | 450 mL, 5 Boho Designs, MOQ 200",
    uploadDate: "2026-12-30",
    duration: "PT20S",
  },
  "JZ-A11000037703372-MIX": {
    src: "/products/white-mix-11000037703372/white-dinnerware.mp4",
    title: "Mixed White Ceramic Dinnerware by the Ton | Inside the Cartons",
    uploadDate: "2026-12-29",
    duration: "PT34.805S",
  },
  "JZ-A11000037361126": {
    youtubeId: "jWOY8ik35OM",
    title: "Wholesale Stock Clearance | 10.8-Inch Red Porcelain Dinner Plates | JOZING",
    uploadDate: "2026-12-29",
    duration: "PT20S",
  },
};
