import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "./profile-form";
import { AdminProfileForm } from "./admin-profile-form";
import { ChangePasswordForm } from "@/components/change-password-form";
import { DeleteAccountForm } from "@/components/delete-account-form";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const me = await prisma.user.findUnique({
    where: { id: session.user.id },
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
      {session.user.role === "ADMIN" ? (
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
      {session.user.role !== "ADMIN" && <DeleteAccountForm />}
    </div>
  );
}
