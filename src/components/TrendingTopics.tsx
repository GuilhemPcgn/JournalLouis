import { useState } from "react";
import { TrendingUp, Hash, ArrowUpRight, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TrendingTopic {
  id: string;
  title: string;
  category: string;
  trend: "up" | "down" | "stable";
  change: number;
  articles: number;
  engagement: number;
  color: string;
}

interface TrendingTopicsProps {
  className?: string;
}

const mockTrendingTopics: TrendingTopic[] = [
  {
    id: "1",
    title: "Élections européennes 2024",
    category: "Politique",
    trend: "up",
    change: 45,
    articles: 23,
    engagement: 12500,
    color: "bg-red-500"
  },
  {
    id: "2", 
    title: "Crise climatique arctique",
    category: "Environnement",
    trend: "up",
    change: 32,
    articles: 18,
    engagement: 8900,
    color: "bg-blue-500"
  },
  {
    id: "3",
    title: "Innovation IA française",
    category: "Technologie",
    trend: "up",
    change: 28,
    articles: 15,
    engagement: 6700,
    color: "bg-purple-500"
  },
  {
    id: "4",
    title: "Économie mondiale",
    category: "Économie",
    trend: "stable",
    change: 5,
    articles: 31,
    engagement: 15200,
    color: "bg-green-500"
  },
  {
    id: "5",
    title: "Mouvements sociaux",
    category: "Société",
    trend: "up",
    change: 38,
    articles: 12,
    engagement: 9800,
    color: "bg-orange-500"
  },
  {
    id: "6",
    title: "Santé publique",
    category: "Santé",
    trend: "down",
    change: -12,
    articles: 8,
    engagement: 4200,
    color: "bg-pink-500"
  }
];

export function TrendingTopics({ className }: TrendingTopicsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const categories = Array.from(new Set(mockTrendingTopics.map(topic => topic.category)));

  const filteredTopics = selectedCategory 
    ? mockTrendingTopics.filter(topic => topic.category === selectedCategory)
    : mockTrendingTopics;

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUpRight className="h-3 w-3 text-green-500" />;
      case "down":
        return <ArrowUpRight className="h-3 w-3 text-red-500 rotate-180" />;
      default:
        return <div className="h-3 w-3 bg-gray-400 rounded-full" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600 bg-green-50";
      case "down":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <Card className={cn("w-full animate-scale-in", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>Sujets tendances</span>
          </CardTitle>
          <Badge variant="outline" className="text-xs">
            En temps réel
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Filtres par catégorie */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            className="text-xs"
          >
            Tous
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="text-xs"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Liste des sujets tendances */}
        <div className="space-y-3">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className={cn(
                "group p-4 rounded-lg border transition-all duration-200 cursor-pointer",
                "hover:shadow-md hover:border-primary/20",
                selectedTopic === topic.id 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:bg-muted/50"
              )}
              onClick={() => setSelectedTopic(topic.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={cn("w-2 h-2 rounded-full", topic.color)} />
                    <Badge variant="secondary" className="text-xs">
                      {topic.category}
                    </Badge>
                    <div className={cn(
                      "flex items-center space-x-1 px-2 py-1 rounded-full text-xs",
                      getTrendColor(topic.trend)
                    )}>
                      {getTrendIcon(topic.trend)}
                      <span>{Math.abs(topic.change)}%</span>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Hash className="h-3 w-3" />
                      <span>{topic.articles} articles</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{topic.engagement.toLocaleString()} vues</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>Il y a 2h</span>
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Action CTA */}
        <div className="pt-4 border-t">
          <Button variant="outline" className="w-full">
            Voir tous les sujets tendances
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
