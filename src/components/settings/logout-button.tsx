"use client";

import { LogOut } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { SETTINGS_COPY } from "@/constants/app/shell";
import { useAuth } from "@/hooks/auth/use-auth";

export function LogoutButton() {
  const { signOutUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Button
      type="button"
      variant="outline"
      disabled={isLoading}
      onClick={() => {
        setIsLoading(true);
        void signOutUser().finally(() => {
          setIsLoading(false);
        });
      }}
    >
      <LogOut />
      {isLoading ? SETTINGS_COPY.loggingOut : SETTINGS_COPY.logout}
    </Button>
  );
}
