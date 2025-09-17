import { useState } from "react";
import { Search, Facebook, Twitter, Instagram, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { StoriesBar } from "./StoriesBar";

interface SidebarProps {
  className?: string;
}

export function JournalistSidebar({ className }: SidebarProps) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Accueil", href: "/" },
    { name: "Journalistes", href: "/journalistes" },
    { name: "Articles & Vidéos", href: "/articles" },
    { name: "E-commerce", href: "/boutique" },
    { name: "Soutenir", href: "/soutenir" },
  ];

  // Icône personnalisée pour X (anciennement Twitter)
  const XIcon = ({ className }: { className?: string }) => (
    <span className={className} style={{ fontFamily: 'serif', fontSize: '1.5rem', lineHeight: '1', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      𝕏
    </span>
  );

  const socialLinks = [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "X", href: "#", icon: XIcon },
    { name: "Instagram", href: "#", icon: Instagram },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden bg-sidebar border border-sidebar-border"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? (
          <X className="h-5 w-5 text-sidebar-foreground" />
        ) : (
          <Menu className="h-5 w-5 text-sidebar-foreground" />
        )}
      </Button>

      {/* Sidebar */}
      <div className={cn(
        "fixed left-0 top-0 h-full w-72 bg-sidebar border-r border-sidebar-border flex flex-col z-40 transition-transform duration-300",
        "md:translate-x-0",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        className
      )}>
        {/* Header avec logo */}
        <div className="p-8 border-b border-sidebar-border">
          <h1 className="text-2xl font-bold text-sidebar-foreground tracking-tight">
            COLLECTIF
          </h1>
          <p className="text-sm text-sidebar-foreground/70 mt-1">
            Journalistes Indépendants
          </p>
        </div>

        {/* Stories Bar */}
        <div className="px-6 py-4 border-b border-sidebar-border">
          <StoriesBar />
        </div>

        {/* Navigation principale */}
        <nav className="flex-1 px-6 py-8">
          <ul className="space-y-2">
            {navigation.map((item) => {
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={cn(
                      "block py-3 text-base font-medium relative overflow-hidden group transition-colors duration-300",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-full">
                      {item.name}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Zone de recherche */}
        <div className="px-6 py-4 border-t border-sidebar-border">
          <div className="flex items-center justify-center">
            {!searchExpanded ? (
              <Button
                variant="ghost"
                size="icon"
                className="w-12 h-12 rounded-full border border-sidebar-border hover:bg-sidebar-accent"
                onClick={() => setSearchExpanded(true)}
              >
                <Search className="h-5 w-5 text-sidebar-foreground" />
              </Button>
            ) : (
              <div className="flex items-center space-x-2 w-full">
                <Input
                  placeholder="Rechercher..."
                  className="flex-1 bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/50"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-10 h-10"
                  onClick={() => setSearchExpanded(false)}
                >
                  ×
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Réseaux sociaux */}
        <div className="px-6 py-6 border-t border-sidebar-border">
          <div className="flex justify-center space-x-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors duration-200"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}