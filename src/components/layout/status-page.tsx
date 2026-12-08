import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import type { StatusPageProps } from "@/types/components/common";

export function StatusPage({ code, title, description, action }: StatusPageProps) {
  return (
    <main id="main-content" className="grid min-h-screen place-items-center bg-background px-6">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <p className="font-mono text-sm text-muted-foreground">{code}</p>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="flex gap-2">
          {action}
          <Button variant={action ? "outline" : "default"} asChild>
            <Link href={ROUTES.landing}>Go home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
