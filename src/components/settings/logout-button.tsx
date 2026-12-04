"use client";

import { LogOut } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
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
      className="h-11 px-5"
    >
      <LogOut />
      {isLoading ? "Logging out..." : "Log out"}
    </Button>
  );
}
