import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-input bg-card text-foreground shadow-soft placeholder:text-muted-foreground/80 focus-visible:border-primary/50 focus-visible:ring-primary/10 aria-invalid:border-destructive/60 flex h-11 w-full min-w-0 rounded-xl border px-4 text-sm transition-[border-color,box-shadow] duration-300 outline-none focus-visible:ring-4 focus-visible:outline-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
