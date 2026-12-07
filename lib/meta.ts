import type { Metadata } from "next";

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "C.L. Hibbard Plumbing, Heating & Air Conditioning. We will fix it after others have tried.",
};

/** Title, description, self-referencing canonical and link-preview tags for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description, images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
