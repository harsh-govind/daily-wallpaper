import { GoogleLoginButton } from "@/components/auth/google-login-button";

export function LandingPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6">
      <GoogleLoginButton />
    </main>
  );
}
