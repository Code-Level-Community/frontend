import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    {
        variants: {
            variant: {
                default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
                secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
                warning: "border-transparent bg-yellow-500 text-secondary-foreground hover:bg-yellow-500/80",
                destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
                outline: "text-foreground",
                experimental: "bg-amber-500/20 text-amber-700 border-amber-500/50 dark:bg-amber-500/30 dark:text-amber-300 dark:border-amber-400/50",
                communityApproved: "bg-blue-600 text-white border-blue-700 shadow-sm shadow-blue-500/30",
                expertApproved: "bg-emerald-600 text-white border-emerald-700 shadow-sm shadow-emerald-500/30",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
