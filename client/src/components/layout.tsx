import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Home, Sparkles, ClipboardList, ShieldCheck } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/recommendations", label: "Ideas", icon: Sparkles },
    { href: "/my-home", label: "My Home", icon: ClipboardList },
    { href: "/admin", label: "Admin", icon: ShieldCheck },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-heading text-xl font-bold text-primary cursor-pointer">
          <span className="text-2xl">GharSajawat</span>
        </Link>
        
        <div className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary cursor-pointer",
                location === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Nav Placeholder - keeping it simple for now */}
        <div className="md:hidden text-primary">
          <span className="text-sm font-bold">Menu</span>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-6 md:py-10">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4 md:px-6">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          © 2024 GharSajawat. Empowering Indian Homeowners.
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}
