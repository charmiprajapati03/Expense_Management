import { AuthProvider } from "@/contexts/auth-context";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const loginBg = PlaceHolderImages.find(p => p.id === 'login-background');
  
  return (
    <AuthProvider>
      <div className="relative flex min-h-screen items-center justify-center bg-background">
        {loginBg && (
            <Image
                src={loginBg.imageUrl}
                alt={loginBg.description}
                fill
                className="object-cover opacity-20"
                data-ai-hint={loginBg.imageHint}
            />
        )}
        <main className="z-10">{children}</main>
      </div>
    </AuthProvider>
  );
}
