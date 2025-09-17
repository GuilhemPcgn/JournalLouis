import { useState, useEffect, useCallback, useRef } from "react";
import { X, Volume2, VolumeX, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface StoryItem {
  id: string;
  type: "image" | "video";
  content: string;
  title: string;
  duration?: number;
}

interface Story {
  id: string;
  journalist: {
    name: string;
    avatar: string;
  };
  items: StoryItem[];
}

interface StoryViewerProps {
  story: Story;
  onClose: () => void;
  onStoryComplete: () => void;
}

export function StoryViewer({ story, onClose, onStoryComplete }: StoryViewerProps) {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef<number>(0);

  const currentItem = story.items[currentItemIndex];
  const itemDuration = currentItem?.duration || 5000; // 5 secondes par défaut

  // Navigation
  const goToNextItem = useCallback(() => {
    if (currentItemIndex < story.items.length - 1) {
      setCurrentItemIndex(prev => prev + 1);
      setProgress(0);
    } else {
      onStoryComplete();
      onClose();
    }
  }, [currentItemIndex, story.items.length, onClose, onStoryComplete]);

  const goToPrevItem = useCallback(() => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex(prev => prev - 1);
      setProgress(0);
    }
  }, [currentItemIndex]);

  // Gestion du timer de progression
  useEffect(() => {
    if (isPaused || !currentItem) return;

    startTimeRef.current = Date.now();
    
    const updateProgress = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min((elapsed / itemDuration) * 100, 100);
      
      setProgress(newProgress);
      
      if (newProgress >= 100) {
        goToNextItem();
      }
    };

    progressIntervalRef.current = setInterval(updateProgress, 50);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [currentItemIndex, isPaused, itemDuration, goToNextItem, currentItem]);

  // Gestion des touches clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goToPrevItem();
          break;
        case 'ArrowRight':
          goToNextItem();
          break;
        case ' ':
          e.preventDefault();
          setIsPaused(prev => !prev);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [goToNextItem, goToPrevItem, onClose]);

  // Focus trap
  useEffect(() => {
    if (viewerRef.current) {
      viewerRef.current.focus();
    }
  }, []);

  // Gestion des clics zones
  const handleLeftClick = () => {
    goToPrevItem();
  };

  const handleRightClick = () => {
    goToNextItem();
  };

  const handlePauseToggle = () => {
    setIsPaused(prev => !prev);
  };

  return (
    <div
      ref={viewerRef}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      tabIndex={-1}
    >
      {/* Header avec barres de progression */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4">
        <div className="flex gap-1 mb-4">
          {story.items.map((_, index) => (
            <div
              key={index}
              className="flex-1 h-0.5 bg-white/30 rounded overflow-hidden"
            >
              <div
                className={cn(
                  "h-full bg-white transition-all duration-100 ease-linear",
                  index < currentItemIndex && "w-full",
                  index === currentItemIndex && `w-[${progress}%]`,
                  index > currentItemIndex && "w-0"
                )}
                style={{
                  width: index < currentItemIndex ? '100%' : 
                         index === currentItemIndex ? `${progress}%` : '0%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Info journaliste et contrôles */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage 
                src={story.journalist.avatar} 
                alt={story.journalist.name}
              />
              <AvatarFallback className="text-xs">
                {story.journalist.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-white text-sm font-medium">
              {story.journalist.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 text-white/80 hover:text-white transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Contenu de la story */}
      <div 
        className="relative w-full h-full max-w-md mx-auto cursor-pointer"
        onClick={handlePauseToggle}
      >
        {currentItem?.type === 'image' ? (
          <img
            src={currentItem.content}
            alt={currentItem.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            src={currentItem?.content}
            className="w-full h-full object-cover"
            autoPlay
            muted={isMuted}
            loop={false}
          />
        )}

        {/* Zones de navigation invisibles */}
        <div
          className="absolute left-0 top-0 w-1/3 h-full z-10"
          onClick={(e) => {
            e.stopPropagation();
            handleLeftClick();
          }}
        />
        <div
          className="absolute right-0 top-0 w-1/3 h-full z-10"
          onClick={(e) => {
            e.stopPropagation();
            handleRightClick();
          }}
        />

        {/* Titre de l'article */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
          <h3 className="text-white text-lg font-semibold mb-2">
            {currentItem?.title}
          </h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Ici on pourrait naviguer vers l'article complet
            }}
            className="flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
          >
            <ExternalLink size={16} />
            Lire l'article
          </button>
        </div>

        {/* Indicateur de pause */}
        {isPaused && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}