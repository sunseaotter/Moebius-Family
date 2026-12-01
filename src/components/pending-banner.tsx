import { getViewer } from "@/lib/viewer";

export async function PendingBanner() {
  const viewer = await getViewer();
  if (!viewer || viewer.canBrowse) return null;

  if (viewer.status === "REJECTED") {
    return (
      <div role="alert" className="bg-red-100 text-red-800 text-sm text-center py-2 px-4">
        Your application was not approved. You can only view your own profile. If you
        have questions, please contact us at globalmoebius@gmail.com.
      </div>
    );
  }

  return (
    <div className="bg-wood-200 text-wood-800 text-sm text-center py-2 px-4">
      Your account is waiting for admin approval. Until then, you can only view and
      edit your own profile.
    </div>
  );
}
