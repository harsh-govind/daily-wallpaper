"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/auth/use-auth";

export function GoogleLoginButton() {
  const { isLoading: isAuthLoading, signInWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const isPending = isLoading || isAuthLoading;

  return (
    <Button
      type="button"
      size="lg"
      disabled={isPending}
      onClick={() => {
        setIsLoading(true);
        void signInWithGoogle().finally(() => {
          setIsLoading(false);
        });
      }}
      className="h-11 px-5"
    >
      {isPending ? "Opening Google..." : "Continue with Google"}
    </Button>
  );
}
