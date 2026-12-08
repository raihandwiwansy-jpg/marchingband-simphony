import { readGithubJson } from "@/lib/github";
import siteSettingsFallback from "@/content/site-settings.json";
import trainingFallback from "@/content/training.json";
import announcementsFallback from "@/content/announcements.json";
import organizationFallback from "@/content/organization.json";
import membersFallback from "@/content/members.json";
import galleryFallback from "@/content/gallery.json";

export async function getContent(name) {
  const files = {
    settings: ["content/site-settings.json", siteSettingsFallback],
    training: ["content/training.json", trainingFallback],
    announcements: ["content/announcements.json", announcementsFallback],
    organization: ["content/organization.json", organizationFallback],
    members: ["content/members.json", membersFallback],
    gallery: ["content/gallery.json", galleryFallback]
  };
  const [path, fallback] = files[name];
  if (!path) throw new Error("Unknown content source");
  try {
    return await readGithubJson(path, fallback);
  } catch {
    return fallback;
  }
}
