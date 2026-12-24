import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const baseUrl = "https://" + "top-tiny-garage.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return pages;

  const supabase = createClient(url, key);

  const { data, error } = await supabase
    .from("products")
    .select("id,updated_at,created_at");

  if (error || !data) return pages;

  const productPages: MetadataRoute.Sitemap = data.map((product) => ({
    url: `${baseUrl}/products/${product.id}`,
    lastModified: new Date(
      product.updated_at || product.created_at || new Date()
    ),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...pages, ...productPages];
}
