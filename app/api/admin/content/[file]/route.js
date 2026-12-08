import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { writeGithubJson } from "@/lib/github";

const allowed = new Set([
  "site-settings.json",
  "training.json",
  "announcements.json",
  "organization.json",
  "members.json",
  "gallery.json"
]);

export async function PUT(request, { params }) {
  try {
    await requireAdmin();
    const { file } = await params;
    if (!allowed.has(file)) return NextResponse.json({ error: "File tidak diizinkan." }, { status: 400 });
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Konten harus berupa objek JSON." }, { status: 400 });
    }
    if (file === "members.json") {
      if (!Array.isArray(body.items)) return NextResponse.json({ error: "members.items harus berupa array." }, { status: 400 });
      for (const division of ["Divisi IT", "Divisi SDM", "Divisi Keamanan"]) {
        const slots = body.items.filter((item) => item.division === division);
        if (slots.length !== 4) return NextResponse.json({ error: `${division} harus memiliki tepat 4 slot.` }, { status: 400 });
      }
    }
    if (file === "training.json" && !Array.isArray(body.schedule)) {
      return NextResponse.json({ error: "training.schedule harus berupa array." }, { status: 400 });
    }
    if (file === "gallery.json" && !Array.isArray(body.items)) {
      return NextResponse.json({ error: "gallery.items harus berupa array." }, { status: 400 });
    }
    await writeGithubJson(`content/${file}`, body);
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (error) {
    const status = error.message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: error.message || "Gagal menyimpan konten." }, { status });
  }
}
