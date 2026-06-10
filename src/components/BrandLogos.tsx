export const brandLogoImages = {
  "meta-ads": {
    src: "/images/meta-ads.png",
    alt: "Meta Ads",
    width: 240,
    height: 48,
  },
  "google-ads": {
    src: "/images/google-ads.png",
    alt: "Google Ads",
    width: 64,
    height: 64,
  },
} as const;

export type BrandLogoKey = keyof typeof brandLogoImages;
