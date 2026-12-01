import { createHash } from "node:crypto";
import { getViewer } from "@/lib/viewer";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: { photo: true, photoType: true, status: true, profilePublic: true },
  });

  if (!user?.photo) {
    return new Response(null, { status: 404 });
  }

  const viewer = await getViewer();
  const isOwner = viewer?.id === id;

  if (!isOwner) {
    if (viewer && !viewer.canBrowse) {
      return new Response(null, { status: 404 });
    }
    if (user.status !== "APPROVED") {
      return new Response(null, { status: 404 });
    }
    if (!viewer && !user.profilePublic) {
      return new Response(null, { status: 404 });
    }
  }

  // The URL stays the same when a member changes their photo, so the browser
  // must revalidate every time; the ETag keeps unchanged photos cheap (304).
  const headers = {
    "Cache-Control": "private, no-cache",
    ETag: `"${createHash("sha1").update(user.photo).digest("base64url")}"`,
  };
  if (req.headers.get("if-none-match")?.includes(headers.ETag)) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(new Uint8Array(user.photo), {
    headers: { ...headers, "Content-Type": user.photoType ?? "application/octet-stream" },
  });
}
