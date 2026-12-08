export default function sitemap() {
  const base = "https://replace-with-domain.example";
  return ["", "/about", "/gallery", "/latihan", "/perangkat"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7
  }));
}
