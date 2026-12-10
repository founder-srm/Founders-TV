import { redirect } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { LogoutButton } from "@/components/profile/logout-button";
import {
  DetailList,
  ProfileHeader,
  ProfileSection,
} from "@/components/profile/profile-sections";
import { Separator } from "@/components/ui/separator";
import { getCurrentUser } from "@/lib/auth/current-user";
import { auth } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth/sign-in");
  }

  async function logout() {
    "use server";
    await auth.signOut();
    redirect("/");
  }

  return (
    <main className="flex min-h-svh flex-col gap-24 pt-36 sm:gap-32 sm:pt-44">
      <Navbar />

      <Container className="flex max-w-4xl flex-col">
        <ProfileHeader name={user.name} email={user.email} image={user.image} />

        <Separator className="mt-12" />

        <ProfileSection
          title="Account"
          description="The details you signed up with."
        >
          <DetailList
            details={[
              { label: "Name", value: user.name },
              { label: "Email", value: user.email },
              {
                label: "Email status",
                value: user.emailVerified ? "Verified" : "Not verified",
              },
            ]}
          />
        </ProfileSection>

        <Separator />

        <ProfileSection
          title="Session"
          description="Signing out ends your session on this device."
        >
          <LogoutButton onLogout={logout} />
        </ProfileSection>
      </Container>

      <SiteFooter />
    </main>
  );
}
