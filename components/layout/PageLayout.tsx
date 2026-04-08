import { Sidebar } from "@/components/layout/Sidebar";

interface PageLayoutProps {
    children: React.ReactNode;
    className?: string; // Content area class
}

export function PageLayout({ children, className }: PageLayoutProps) {
    return (
        <div className="flex min-h-screen bg-light-gray">
            <Sidebar />
            <main className={`flex-1 overflow-y-auto h-screen ${className || ""}`}>
                {children}
            </main>
        </div>
    );
}
