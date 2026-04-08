"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    onCheckedChange?: (checked: boolean) => void;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, onCheckedChange, onChange, ...props }, ref) => (
        <div className="relative flex items-center justify-center w-5 h-5">
            <input
                type="checkbox"
                ref={ref}
                onChange={(e) => {
                    onChange?.(e);
                    onCheckedChange?.(e.target.checked);
                }}
                className={cn(
                    "peer h-5 w-5 shrink-0 rounded border border-navy/20 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none checked:bg-cyan checked:border-cyan transition-colors cursor-pointer bg-white",
                    className
                )}
                {...props}
            />
            <Check className="absolute h-3.5 w-3.5 text-navy opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity font-bold" strokeWidth={3} />
        </div>
    )
)
Checkbox.displayName = "Checkbox"

export { Checkbox }
