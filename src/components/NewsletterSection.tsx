import { useState } from "react";
import { Mail, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NewsletterSectionProps {
  className?: string;
}

export function NewsletterSection({ className }: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation d'un appel API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubscribed(true);
    setIsLoading(false);
    setEmail("");
    
    // Reset après 3 secondes
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const benefits = [
    "Articles exclusifs",
    "Analyses approfondies", 
    "Accès prioritaire",
    "Newsletter hebdomadaire"
  ];

  return (
    <Card className={cn("relative overflow-hidden border-0 bg-gradient-to-br from-primary to-primary/80 animate-slide-up", className)}>
      <CardContent className="p-8 md:p-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge 
            variant="secondary" 
            className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30"
          >
            <Mail className="h-3 w-3 mr-2" />
            Newsletter
          </Badge>

          {/* Titre principal */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 editorial-title">
            Restez informé
          </h2>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto editorial-body">
            Recevez nos analyses exclusives et nos reportages en avant-première. 
            Une newsletter qui va au-delà de l'actualité.
          </p>

          {/* Avantages */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm"
              >
                <Check className="h-4 w-4" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Formulaire d'inscription */}
          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Votre adresse email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/10 border-white/30 text-white placeholder:text-white/70 focus:bg-white/20"
                />
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                      <span>Inscription...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span>S'abonner</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </Button>
              </div>
              
              <p className="text-white/70 text-sm mt-4">
                Rejoignez plus de 15 000 lecteurs qui nous font confiance
              </p>
            </form>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 text-white">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Check className="h-6 w-6 text-green-300" />
                  <span className="text-lg font-semibold">Inscription réussie !</span>
                </div>
                <p className="text-white/90">
                  Merci de nous faire confiance. Vous recevrez bientôt notre première newsletter.
                </p>
              </div>
            </div>
          )}

          {/* Statistiques */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">15K+</div>
              <div className="text-white/70 text-sm">Abonnés</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">98%</div>
              <div className="text-white/70 text-sm">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">3x</div>
              <div className="text-white/70 text-sm">Par semaine</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">24h</div>
              <div className="text-white/70 text-sm">Délai moyen</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
