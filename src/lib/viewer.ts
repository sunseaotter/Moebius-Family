import { cache } from "react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/**
 * The logged-in user with their current role and status. These are read from the
 * database because the session cookie only knows the status at login time, so an
 * approval or rejection takes effect right away.
 *
 * `canBrowse` is false for pending and rejected accounts: they may only see
 * their own profile.
 */
export const getViewer = cache(async () => {
  const session = await auth();
  if (!session?.user) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true, status: true },
  });
  if (!user) return null;

  return { ...user, canBrowse: user.role === "ADMIN" || user.status === "APPROVED" };
});
