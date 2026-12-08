import { GalleryClient } from "@/components/gallery-client";
import { getContent } from "@/lib/content";

export const metadata = { title: "Dokumentasi", description: "Galeri dokumentasi penampilan, latihan, acara, dan kompetisi Marching Band Simphony." };

export default async function GalleryPage() {
  const gallery = await getContent("gallery");
  return <GalleryClient items={gallery.items || []} updatedAt={gallery.updatedAt} />;
}
