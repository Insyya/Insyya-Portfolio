import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input bg-card text-foreground shadow-soft placeholder:text-muted-foreground/80 focus-visible:border-primary/50 focus-visible:ring-primary/10 aria-invalid:border-destructive/60 flex min-h-36 w-full resize-y rounded-xl border px-4 py-3 text-sm transition-[border-color,box-shadow] duration-300 outline-none focus-visible:ring-4 focus-visible:outline-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
