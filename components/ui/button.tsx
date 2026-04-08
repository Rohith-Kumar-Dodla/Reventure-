import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "link"
    size?: "sm" | "md" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const variants = {
            primary: "bg-navy text-white hover:bg-navy-hover shadow-lg shadow-navy/20 border border-transparent",
            secondary: "bg-cyan text-navy font-bold hover:bg-cyan-hover shadow-lg shadow-cyan/20 border border-transparent",
            outline: "border border-navy/20 text-navy hover:bg-navy/5",
            ghost: "text-navy hover:bg-navy/5 border border-transparent",
            danger: "bg-red-500 text-white hover:bg-red-600 border border-transparent",
            link: "text-navy underline-offset-4 hover:underline border-none p-0 h-auto shadow-none",
        }

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-11 px-6 text-base",
            lg: "h-14 px-8 text-lg",
        }

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95 cursor-pointer",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
