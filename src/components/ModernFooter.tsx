import { Facebook, X, Instagram, Linkedin, Mail, MapPin, Phone, Award, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ModernFooterProps {
  className?: string;
}

export function ModernFooter({ className }: ModernFooterProps) {
  const currentYear = new Date().getFullYear();

  // Icône personnalisée pour X (anciennement Twitter)
  const XIcon = ({ className }: { className?: string }) => (
    <span className={className} style={{ fontFamily: 'serif', fontSize: '1rem', lineHeight: '1', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      𝕏
    </span>
  );

  const footerSections = [
    {
      title: "Journalisme",
      links: [
        { name: "Nos journalistes", href: "/journalistes" },
        { name: "Méthodologie", href: "/methodologie" },
        { name: "Éthique", href: "/ethique" },
        { name: "Prix & Reconnaissance", href: "/prix" }
      ]
    },
    {
      title: "Contenu",
      links: [
        { name: "Articles", href: "/articles" },
        { name: "Reportages", href: "/reportages" },
        { name: "Analyses", href: "/analyses" },
        { name: "Archives", href: "/archives" }
      ]
    },
    {
      title: "Communauté",
      links: [
        { name: "Soutenir", href: "/soutenir" },
        { name: "Devenir membre", href: "/membre" },
        { name: "Événements", href: "/evenements" },
        { name: "Contact", href: "/contact" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "X", href: "#", icon: XIcon },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "#", icon: Linkedin }
  ];

  const stats = [
    { icon: Users, value: "15K+", label: "Lecteurs" },
    { icon: Award, value: "12", label: "Prix" },
    { icon: Globe, value: "25", label: "Pays" }
  ];

  return (
    <footer className={cn("bg-primary text-primary-foreground md:ml-72", className)}>
      {/* Section principale */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Logo et description */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">COLLECTIF</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                Journalistes indépendants engagés pour une information libre, 
                vérifiée et accessible à tous.
              </p>
            </div>

            {/* Statistiques */}
            <div className="space-y-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                      <Icon className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{stat.value}</div>
                      <div className="text-xs text-primary-foreground/70">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Newsletter rapide */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Newsletter</h4>
              <div className="flex space-x-2">
                <Input
                  placeholder="Votre email"
                  className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <Button size="sm" variant="secondary">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Liens de navigation */}
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-semibold text-sm">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Section contact et informations */}
      <div className="border-t border-primary-foreground/20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Contact */}
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-primary-foreground/70" />
              <div>
                <div className="text-sm font-medium">Paris, France</div>
                <div className="text-xs text-primary-foreground/70">Siège social</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-primary-foreground/70" />
              <div>
                <div className="text-sm font-medium">contact@collectif.fr</div>
                <div className="text-xs text-primary-foreground/70">Email</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-primary-foreground/70" />
              <div>
                <div className="text-sm font-medium">+33 1 23 45 67 89</div>
                <div className="text-xs text-primary-foreground/70">Téléphone</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section réseaux sociaux et copyright */}
      <div className="border-t border-primary-foreground/20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Réseaux sociaux */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-primary-foreground/70">Suivez-nous :</span>
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary-foreground/20 transition-colors duration-200"
                  >
                    <Icon className="h-4 w-4 text-primary-foreground" />
                    <span className="sr-only">{link.name}</span>
                  </a>
                );
              })}
            </div>

            {/* Copyright et badges */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  Journalisme indépendant
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Éthique professionnelle
                </Badge>
              </div>
              <p className="text-sm text-primary-foreground/70">
                © {currentYear} Collectif. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
