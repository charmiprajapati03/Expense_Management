"use client"

import { AuthProvider, AuthContext } from "@/contexts/auth-context";
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { MainNav } from "@/components/main-nav";
import { UserNav } from "@/components/user-nav";
import { Logo } from "@/components/logo";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import { Loader2 } from "lucide-react";

function AppLayoutContent({ children }: { children: React.ReactNode }) {
    const auth = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (!auth?.loading && !auth?.user) {
            router.push('/login');
        }
    }, [auth?.loading, auth?.user, router]);

    if (auth?.loading || !auth?.user) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    return (
        <SidebarProvider>
            <Sidebar collapsible="icon">
                <MainNav />
            </Sidebar>
            <SidebarInset>
                <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
                    <SidebarTrigger className="md:hidden" />
                    <div className="md:hidden">
                        <Logo />
                    </div>
                    <div className="flex-1">
                        {/* Can add breadcrumbs or page title here */}
                    </div>
                    <UserNav />
                </header>
                <main className="flex-1 overflow-y-auto p-4 lg:p-6">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <AppLayoutContent>{children}</AppLayoutContent>
        </AuthProvider>
    );
}
