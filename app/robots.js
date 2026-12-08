export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: "https://replace-with-domain.example/sitemap.xml"
  };
}
