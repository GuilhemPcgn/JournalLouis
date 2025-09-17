import { useState, useEffect } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Award, Users, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { StoryViewer } from "./StoryViewer";
import louiswitter from "@/assets/louiswitter.png";
import paulmartin from "@/assets/paul.png";
import sophiechen from "@/assets/sophie.png";

interface Story {
  id: string;
  journalist: {
    name: string;
    avatar: string;
    location?: string;
    experience?: string;
    speciality?: string;
    followers?: number;
    articles?: number;
    awards?: string[];
  };
  items: StoryItem[];
}

interface StoryItem {
  id: string;
  type: "image" | "video";
  content: string;
  title: string;
  duration?: number; // en millisecondes
}

interface StoriesBarProps {
  className?: string;
}

// Données mockées des stories
const mockStories: Story[] = [
  {
    id: "1",
    journalist: {
      name: "Louis Witter",
      avatar: louiswitter,
      location: "Paris, France",
      experience: "8 ans",
      speciality: "Politique & Société",
      followers: 12500,
      articles: 156,
      awards: ["Prix Albert Londres", "Journaliste de l'année 2023"]
    },
    items: [
      {
        id: "1-1",
        type: "image",
        content: "/api/placeholder/600/800",
        title: "Manifestation étudiante à Paris"
      },
      {
        id: "1-2",
        type: "image",
        content: "/api/placeholder/600/800",
        title: "Témoignages des manifestants"
      }
    ]
  },
  {
    id: "2",
    journalist: {
      name: "Paul Martin",
      avatar: paulmartin,
      location: "Lyon, France",
      experience: "12 ans",
      speciality: "Culture & Patrimoine",
      followers: 8900,
      articles: 203,
      awards: ["Prix du reportage culturel"]
    },
    items: [
      {
        id: "2-1",
        type: "image",
        content: "/api/placeholder/600/800",
        title: "Découverte d'un bistrot centenaire"
      }
    ]
  },
  {
    id: "3",
    journalist: {
      name: "Sophie Chen",
      avatar: sophiechen,
      location: "Montréal, Canada",
      experience: "6 ans",
      speciality: "Environnement & Climat",
      followers: 15200,
      articles: 98,
      awards: ["Prix environnement", "Meilleur reportage 2024"]
    },
    items: [
      {
        id: "3-1",
        type: "image",
        content: "/api/placeholder/600/800",
        title: "Urgence climatique en Arctique"
      },
      {
        id: "3-2",
        type: "image",
        content: "/api/placeholder/600/800",
        title: "Impact sur la faune locale"
      },
      {
        id: "3-3",
        type: "image",
        content: "/api/placeholder/600/800",
        title: "Solutions proposées par les experts"
      }
    ]
  }
];

export function StoriesBar({ className }: StoriesBarProps) {
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set());
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  // Charger les stories vues depuis localStorage
  useEffect(() => {
    const viewed = localStorage.getItem("viewed-stories");
    if (viewed) {
      setViewedStories(new Set(JSON.parse(viewed)));
    }
  }, []);

  // Marquer une story comme vue
  const markStoryAsViewed = (storyId: string) => {
    const newViewedStories = new Set(viewedStories);
    newViewedStories.add(storyId);
    setViewedStories(newViewedStories);
    localStorage.setItem("viewed-stories", JSON.stringify([...newViewedStories]));
  };

  const openStory = (story: Story) => {
    setSelectedStory(story);
  };

  const closeStory = () => {
    setSelectedStory(null);
  };

  return (
    <>
      <div className={cn("w-full overflow-x-auto", className)}>
        <div className="flex gap-4 p-4 min-w-max">
          {mockStories.map((story) => {
            const isViewed = viewedStories.has(story.id);
            
            return (
              <button
                key={story.id}
                onClick={() => openStory(story)}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="relative">
                  {/* Anneau de story (dégradé si non vue) */}
                  <div
                    className={cn(
                      "w-16 h-16 rounded-full p-0.5 transition-transform group-hover:scale-105",
                      isViewed
                        ? "bg-sidebar-border"
                        : "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600"
                    )}
                  >
                    <div className="w-full h-full rounded-full bg-sidebar-background p-0.5">
                      <Avatar className="w-full h-full">
                        <AvatarImage 
                          src={story.journalist.avatar} 
                          alt={story.journalist.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="text-xs bg-sidebar-accent text-sidebar-accent-foreground">
                          {story.journalist.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-sidebar-foreground text-center max-w-16 truncate">
                  {story.journalist.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Story Viewer Modal */}
      {selectedStory && (
        <StoryViewer
          story={selectedStory}
          onClose={closeStory}
          onStoryComplete={() => markStoryAsViewed(selectedStory.id)}
        />
      )}
    </>
  );
}