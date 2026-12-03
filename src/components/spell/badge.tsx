import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Spell Badge — adaptado à paleta ANA: variantes por função (neutro, marca, destaque, estados),
 * sem as cores genéricas do Tailwind. Pílula, peso regular, tipográfico.
 */
const badgeVariants = cva(
  "rounded-full font-normal leading-none inline-flex items-center justify-center gap-1 whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-mist-gray text-slate-gray",
        outline: "border border-line bg-paper-white text-slate-gray",
        brand: "bg-brand-50 text-brand-700",
        sky: "bg-sky-50 text-sky-600",
        indigo: "bg-indigo-50 text-indigo-700",
        success: "bg-success-50 text-[#006c10]",
        warning: "bg-sky-100 text-brand-800",
        critical: "bg-[#fdecec] text-[#a52728]",
      },
      size: {
        default: "px-2.5 py-1 text-xs",
        sm: "px-2 py-0.5 text-xs",
        lg: "px-3 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "span";
    return <Comp className={cn(badgeVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
