"use client";

import { LogoutButton } from "@/components/settings/logout-button";
import { useAuth } from "@/hooks/auth/use-auth";

export function Settings() {
    const { user } = useAuth();

    return (
        <main className="min-h-screen bg-background px-6 py-10">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
                <header className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                        {user?.email ?? user?.name ?? "Account"}
                    </p>
                    <h1 className="text-3xl font-semibold tracking-normal">Settings</h1>
                </header>

                <section className="flex flex-col items-start justify-between gap-4 border-y py-5 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <h2 className="text-base font-medium">Account</h2>
                        <p className="text-sm text-muted-foreground">
                            Manage the active session for this browser.
                        </p>
                    </div>
                    <LogoutButton />
                </section>
            </div>
        </main>
    );
}
