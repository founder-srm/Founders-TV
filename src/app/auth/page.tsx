import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth/server";

// Server components using auth methods must be rendered dynamically
export const dynamic = "force-dynamic";

export default async function AuthPage() {
  const { data: session } = await auth.getSession();

  if (session?.user) {
    return (
      <AuthShell
        title={`Signed in as ${session.user.name}`}
        description="You can like films and join the discussion."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="xl">
            <Link href="/">Go to Founders TV</Link>
          </Button>
          <Button asChild size="xl" variant="outline">
            <Link href="/profile">View profile</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="You're not signed in"
      description="Sign in or create an account to like films and join the discussion."
    >
      <div className="flex flex-wrap gap-3">
        <Button asChild size="xl">
          <Link href="/auth/sign-in">Sign in</Link>
        </Button>
        <Button asChild size="xl" variant="outline">
          <Link href="/auth/sign-up">Create account</Link>
        </Button>
      </div>
    </AuthShell>
  );
}
