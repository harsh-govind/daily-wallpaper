"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/auth/use-auth";
import { cn } from "@/lib/utils";
import type { GoogleLoginButtonProps } from "@/types/components/common";

export function GoogleLoginButton({
  label = "Continue with Google",
  returnHere = false,
  size = "lg",
  variant = "default",
  className,
}: GoogleLoginButtonProps) {
  const { isLoading: isAuthLoading, signInWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const isPending = isLoading || isAuthLoading;

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      disabled={isPending}
      onClick={() => {
        setIsLoading(true);
        const callbackUrl = returnHere ? `${window.location.pathname}${window.location.search}` : undefined;
        void signInWithGoogle(callbackUrl).finally(() => {
          setIsLoading(false);
        });
      }}
      className={cn(size === "lg" && "h-11 px-5", className)}
    >
      {isPending ? "Opening Google…" : label}
    </Button>
  );
}
