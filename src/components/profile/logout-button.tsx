"use client";

import { LogOut } from "lucide-react";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface LogoutButtonProps {
  onLogout: () => Promise<void>;
}

export function LogoutButton({ onLogout }: LogoutButtonProps) {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      variant="outline"
      size="xl"
      disabled={pending}
      onClick={() => startTransition(onLogout)}
    >
      {pending ? (
        <Spinner data-icon="inline-start" />
      ) : (
        <LogOut data-icon="inline-start" />
      )}
      Sign out
    </Button>
  );
}
