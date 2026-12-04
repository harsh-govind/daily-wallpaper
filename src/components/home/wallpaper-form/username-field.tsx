import { FormField } from "@/components/home/wallpaper-form/form-field";
import type { UsernameFieldProps } from "@/types/components/home";

export function UsernameField({ value, onChange }: UsernameFieldProps) {
  return (
    <FormField label="GitHub username" htmlFor="username">
      <div className="flex h-10 items-center rounded-lg border bg-background focus-within:ring-3 focus-within:ring-ring/50">
        <span className="pl-3 text-sm text-muted-foreground">github.com/</span>
        <input
          id="username"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="octocat"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="h-full min-w-0 flex-1 bg-transparent pr-3 text-sm outline-none"
        />
      </div>
    </FormField>
  );
}
