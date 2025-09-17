import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, User, Eye, Bookmark, Share2 } from "lucide-react";

interface ArticleCardProps {
  title: string;
  image: string;
  variant?: "main" | "secondary";
  className?: string;
  category?: string;
  author?: string;
  readTime?: string;
  publishedAt?: string;
  views?: number;
}

export function ArticleCard({ 
  title, 
  image, 
  variant = "secondary", 
  className,
  category = "Actualité",
  author = "Rédaction",
  readTime = "5 min",
  publishedAt = "Il y a 2h",
  views = 1250
}: ArticleCardProps) {
  return (
    <article
      className={cn(
        "relative group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-hover rounded-lg hover-lift animate-fade-in",
        variant === "main" ? "h-full" : "h-full",
        className
      )}
    >
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      
      {/* Badge catégorie */}
      <div className="absolute top-4 left-4 z-10">
        <Badge 
          variant="secondary" 
          className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30 transition-colors"
        >
          {category}
        </Badge>
      </div>

      {/* Actions en haut à droite */}
      <div className="absolute top-4 right-4 z-10 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button 
          variant="ghost" 
          size="icon" 
          className="w-8 h-8 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border-white/30"
        >
          <Bookmark className="h-4 w-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="w-8 h-8 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border-white/30"
        >
          <Share2 className="h-4 w-4" />
        </Button>
      </div>
      
      {/* Contenu principal */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
        {/* Métadonnées */}
        <div className="flex items-center space-x-4 text-white/80 text-sm mb-3">
          <div className="flex items-center space-x-1">
            <User className="h-3 w-3" />
            <span>{author}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{readTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Eye className="h-3 w-3" />
            <span>{views.toLocaleString()}</span>
          </div>
        </div>

        {/* Titre */}
        <h2 
          className={cn(
            "text-white font-bold leading-tight transition-colors duration-200 group-hover:text-white/90 mb-2",
            variant === "main" ? "text-2xl md:text-3xl lg:text-4xl" : "text-base md:text-lg"
          )}
        >
          {title}
        </h2>

        {/* Date de publication */}
        <p className="text-white/70 text-sm">
          {publishedAt}
        </p>
      </div>
      
      {/* Effet hover */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
    </article>
  );
}