import { prisma } from "@/lib/prisma";

export default async function ContactAdminPage() {
  // Uses the contact email on the admin's profile, so it can be changed there.
  const admins = await prisma.user.findMany({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
    select: { id: true, contactEmail: true },
  });

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
      <h1 className="font-display text-2xl text-wood-800 mb-3">Contact Admin</h1>
      <p className="text-wood-700 mb-6">
        Have a question or need help? Send us an email and our admin team will get back to
        you.
      </p>

      <ul className="space-y-4">
        {admins.map((admin) => (
          <li
            key={admin.id}
            className="rounded-2xl border border-wood-200 bg-white/60 p-6 text-center"
          >
            <p className="mb-4 break-all text-lg text-wood-800">{admin.contactEmail}</p>
            <a
              href={`mailto:${admin.contactEmail}`}
              className="block rounded-full bg-sage-600 py-2 text-white hover:bg-sage-700"
            >
              Send an email
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
