
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Simplified Sheet (SidePanel) Implementation using Context

const SheetContext = React.createContext<{
    open: boolean;
    setOpen: (v: boolean) => void;
} | null>(null);

export const Sheet = ({ children }: { children: React.ReactNode }) => {
    const [open, setOpen] = React.useState(false);
    return (
        <SheetContext.Provider value={{ open, setOpen }}>
            {children}
        </SheetContext.Provider>
    );
};

export const SheetTrigger = ({ asChild, children }: { asChild?: boolean, children: React.ReactNode }) => {
    const context = React.useContext(SheetContext);
    // If asChild is true, we clone the child and add onClick. 
    // Simplified: just wrap in a span if not aggressive ref merging
    return (
        <div onClick={() => context?.setOpen(true)} className="inline-block cursor-pointer">
            {children}
        </div>
    );
};

export const SheetContent = ({ side = "right", className, children }: { side?: "right" | "left", className?: string, children: React.ReactNode }) => {
    const context = React.useContext(SheetContext);

    // Using AnimatePresence requires this component to be always rendered but condition inside? 
    // Or we render this based on context?
    // Proper way: usage in page is <SheetContent>...</SheetContent>. It sits in DOM.
    // We should portal it ideally, or just fixed position it.

    if (!context) return null;

    return (
        <AnimatePresence>
            {context.open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => context.setOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                    />
                    {/* Panel */}
                    <motion.div
                        initial={{ x: side === "right" ? "100%" : "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: side === "right" ? "100%" : "-100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className={cn(
                            "fixed inset-y-0 right-0 z-50 h-full w-3/4  border-l bg-white p-6 shadow-2xl transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
                            className
                        )}
                    >
                        <div className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
                            <X className="h-4 w-4 cursor-pointer" onClick={() => context.setOpen(false)} />
                            <span className="sr-only">Close</span>
                        </div>
                        {children}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)} {...props} />
);
export const SheetFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
export const SheetTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className={cn("text-lg font-semibold text-navy", className)} {...props} />
);
export const SheetDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className={cn("text-sm text-gray-500", className)} {...props} />
);
export const SheetClose = ({ className, ...props }: any) => {
    // Hidden standard close mainly for accessibility or API compat
    const context = React.useContext(SheetContext);
    return (
        <button className={cn("", className)} onClick={() => context?.setOpen(false)} {...props} />
    )
};
