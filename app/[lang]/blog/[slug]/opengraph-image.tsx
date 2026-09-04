import { ImageResponse } from "next/og";

import { getBlogByRef } from "@/lib/queries";
import { SITE_NAME, copy, stripHtml, truncate, type SeoLocale } from "@/lib/seo";
import { ogFrame, ogSize, ogFonts } from "@/lib/og";

/** Bloq yazısı üçün dinamik OG şəkli: kateqoriya etiketi + başlıq + qısa təsvir. */
export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: SeoLocale; slug: string }>;
}) {
  const { lang, slug } = await params;
  const c = copy(lang);
  const blog = await getBlogByRef(slug, lang);

  if (!blog) {
    return new ImageResponse(
      ogFrame({ eyebrow: SITE_NAME, title: c.notFound.title }),
      { ...ogSize, fonts: await ogFonts() }
    );
  }

  const subtitle =
    blog.excerpt.trim() !== ""
      ? truncate(blog.excerpt, 140)
      : truncate(stripHtml(blog.content), 140);

  return new ImageResponse(
    ogFrame({
      eyebrow: blog.category || SITE_NAME,
      title: truncate(blog.title, 90),
      subtitle,
    }),
    { ...ogSize, fonts: await ogFonts() }
  );
}
