import type { Metadata } from "next";

export const SITE_URL = "https://reunion-diagnosis-site-three.vercel.app/";
export const SITE_TITLE = "復縁可能性診断｜今の向き合い方をやさしく整理";
export const SITE_DESCRIPTION = "元恋人との距離感や連絡状況をもとに、今のあなたに合った向き合い方をやさしく整理します。全10問・無料。";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = path === "/" ? title : `${title} | 復縁可能性診断`;
  const images = [{ url: new URL("/opengraph-image.png", SITE_URL).href, width: 1200, height: 630, alt: "復縁可能性診断" }];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: new URL(path, SITE_URL).href },
    openGraph: {
      type: "website",
      siteName: "復縁可能性診断",
      title: fullTitle,
      description,
      url: new URL(path, SITE_URL).href,
      locale: "ja_JP",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
