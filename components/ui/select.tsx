
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

// Simplified Select implementation
export const Select = React.forwardRef<HTMLDivElement, { children: React.ReactNode, defaultValue?: string, onValueChange?: (val: string) => void }>(({ children, defaultValue, onValueChange }, ref) => {
    const [value, setValue] = React.useState(defaultValue || "");
    const [open, setOpen] = React.useState(false);

    // Provide context for children
    return (
        <SelectContext.Provider value={{ value, setValue, open, setOpen, onValueChange }}>
            <div className="relative" ref={ref}>
                {children}
            </div>
        </SelectContext.Provider>
    );
});
Select.displayName = "Select";

const SelectContext = React.createContext<{
    value: string;
    setValue: (v: string) => void;
    open: boolean;
    setOpen: (v: boolean) => void;
    onValueChange?: (v: string) => void;
} | null>(null);

export const SelectTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, children, ...props }, ref) => {
    const context = React.useContext(SelectContext);
    if (!context) throw new Error("SelectTrigger must be used within Select");

    return (
        <button
            ref={ref}
            onClick={() => context.setOpen(!context.open)}
            className={cn(
                "flex h-10 w-full items-center justify-between rounded-md border border-navy/20 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-navy/20 disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            {...props}
        >
            {children}
            <ChevronDown className="h-4 w-4 opacity-50" />
        </button>
    );
});
SelectTrigger.displayName = "SelectTrigger";

export const SelectValue = React.forwardRef<HTMLSpanElement, { placeholder?: string }>(({ placeholder }, ref) => {
    const context = React.useContext(SelectContext);
    return (
        <span className="pointer-events-none block truncate">
            {context?.value || placeholder}
        </span>
    );
});
SelectValue.displayName = "SelectValue";

export const SelectContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => {
    const context = React.useContext(SelectContext);
    if (!context || !context.open) return null;

    return (
        <div
            ref={ref}
            className={cn(
                "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-navy/20 bg-white text-navy shadow-md animate-in fade-in-0 zoom-in-95 mt-1 w-full",
                className
            )}
            {...props}
        >
            <div className="p-1">{children}</div>
        </div>
    );
});
SelectContent.displayName = "SelectContent";

export const SelectItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value: string }>(({ className, children, value, ...props }, ref) => {
    const context = React.useContext(SelectContext);
    if (!context) return null;

    return (
        <div
            ref={ref}
            onClick={() => {
                context.setValue(value); // This is just local display value essentially if mapped correctly, but simpler here
                // Ideally we map label/value. For this mock, we assume children is text.
                // In real select, value is internal, children is display. 
                // We'll just set the value state relative to what the user clicked.
                // Actually, SelectValue displays context.value.
                // Ideally SelectValue should find the child matching the value. 
                // For simplified version:
                context.setValue(children as string);
                context.onValueChange?.(value);
                context.setOpen(false);
            }}
            className={cn(
                "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-navy/5 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
                className
            )}
            {...props}
        >
            <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                {/* Check icon if selected - simplied: just show if matches text value currently stored */}
                {/* This is a bit hacky for a mockup, but works for the demo */}
            </span>
            <span className="truncate">{children}</span>
        </div>
    );
});
SelectItem.displayName = "SelectItem";
