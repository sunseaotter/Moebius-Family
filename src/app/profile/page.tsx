import Link from "next/link";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/viewer";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "./profile-form";
import { AdminProfileForm } from "./admin-profile-form";
import { CommunityProfileFields } from "@/components/community-profile-fields";
import { ChangePasswordForm } from "@/components/change-password-form";
import { DeleteAccountForm } from "@/components/delete-account-form";

export default async function ProfilePage() {
  const viewer = await getViewer();
  if (!viewer) redirect("/login");
  const readOnly = !viewer.canBrowse && viewer.status === "REJECTED";

  const me = await prisma.user.findUnique({
    where: { id: viewer.id },
    select: {
      id: true,
      email: true,
      name: true,
      alsoKnownAs: true,
      nationality: true,
      tttStartYear: true,
      tttGroupName: true,
      lifePurpose: true,
      gd: true,
      workPortfolio: true,
      contactEmail: true,
      contactEmailPublic: true,
      fbId: true,
      personalWebsite: true,
      profilePublic: true,
      aboutYourself: true,
      hasPhoto: true,
      updatedAt: true,
    },
  });
  if (!me) redirect("/login");

  const photo = { userId: me.id, hasPhoto: me.hasPhoto, updatedAt: me.updatedAt };

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 sm:py-16">
      <h1 className="font-display text-2xl text-wood-800 mb-1">My Profile</h1>
      <p className="text-sm text-wood-600 mb-8">{me.email}</p>
      {!viewer.canBrowse && (
        <p className="-mt-4 mb-8">
          <Link href={`/members/${me.id}`} className="text-sm text-sage-700 hover:underline">
            View my profile page →
          </Link>
        </p>
      )}
      {readOnly ? (
        <fieldset disabled className="opacity-70">
          <CommunityProfileFields defaults={me} photo={photo} />
        </fieldset>
      ) : viewer.role === "ADMIN" ? (
        <AdminProfileForm
          photo={photo}
          defaults={{ name: me.name, contactEmail: me.contactEmail, fbId: me.fbId }}
        />
      ) : (
        <ProfileForm
          photo={photo}
          defaults={{
            name: me.name,
            alsoKnownAs: me.alsoKnownAs,
            nationality: me.nationality,
            tttStartYear: me.tttStartYear,
            tttGroupName: me.tttGroupName,
            lifePurpose: me.lifePurpose,
            gd: me.gd,
            workPortfolio: me.workPortfolio,
            contactEmail: me.contactEmail,
            contactEmailPublic: me.contactEmailPublic,
            fbId: me.fbId,
            personalWebsite: me.personalWebsite,
            profilePublic: me.profilePublic,
            aboutYourself: me.aboutYourself,
          }}
        />
      )}
      <ChangePasswordForm />
      {viewer.role !== "ADMIN" && <DeleteAccountForm />}
    </div>
  );
}
