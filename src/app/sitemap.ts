import type { MetadataRoute } from "next";
import { initialCategories, initialProducts } from "@/data/mockData";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${siteUrl}/shop`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/corporate-gifting`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/faqs`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/blog`, lastModified, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/track-order`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/shipping-policy`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/refund-policy`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/privacy-policy`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/terms`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = initialCategories.map((cat) => ({
    url: `${siteUrl}/category/${cat.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = initialProducts.map((prod) => ({
    url: `${siteUrl}/product/${prod.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
