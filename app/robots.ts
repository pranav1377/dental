import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/admin/dashboard.html", "/admin/index.html"],
      },
    ],
    sitemap: "https://dental-kappa-five.vercel.app/sitemap.xml",
  };
}
