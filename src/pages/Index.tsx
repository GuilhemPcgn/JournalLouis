import { JournalistSidebar } from "@/components/JournalistSidebar";
import { ArticleCard } from "@/components/ArticleCard";
import { ModernHeader } from "@/components/ModernHeader";
import { NewsletterSection } from "@/components/NewsletterSection";
import { TrendingTopics } from "@/components/TrendingTopics";
import { ReadingProgress } from "@/components/ReadingProgress";
import { ModernFooter } from "@/components/ModernFooter";
import articleMain from "@/assets/article-main.jpg";
import article1 from "@/assets/article-1.jpg";
import article2 from "@/assets/article-2.jpg";
import article3 from "@/assets/article-3.jpg";

const Index = () => {
  const articles = [
    {
      id: 1,
      title: "Les migrants et leurs voyages périlleux vers l'Europe",
      image: articleMain,
      variant: "main" as const,
      category: "International",
      author: "Louis Witter",
      readTime: "8 min",
      publishedAt: "Il y a 1h",
      views: 15420,
    },
    {
      id: 2,
      title: "Découverte des bistrot traditionnels de la capitale",
      image: article1,
      category: "Culture",
      author: "Paul Martin",
      readTime: "5 min",
      publishedAt: "Il y a 3h",
      views: 8750,
    },
    {
      id: 3,
      title: "Manifestations étudiantes : un mouvement en marche",
      image: article2,
      category: "Société",
      author: "Louis Witter",
      readTime: "6 min",
      publishedAt: "Il y a 5h",
      views: 12300,
    },
    {
      id: 4,
      title: "Changements climatiques : l'urgence environnementale",
      image: article3,
      category: "Environnement",
      author: "Sophie Chen",
      readTime: "7 min",
      publishedAt: "Il y a 8h",
      views: 18900,
    },
    {
      id: 5,
      title: "Innovation technologique : l'avenir de l'information",
      image: article1,
      category: "Technologie",
      author: "Paul Martin",
      readTime: "6 min",
      publishedAt: "Il y a 12h",
      views: 11200,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Barre de progression de lecture */}
      <ReadingProgress />
      
      {/* Header moderne */}
      <ModernHeader />
      
      {/* Sidebar */}
      <JournalistSidebar />
      
      {/* Contenu principal */}
      <main className="md:ml-72 pt-32 lg:pt-40">
        {/* Section principale des articles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 min-h-screen">
          {/* Article principal - colonne gauche (2/3) */}
          <div className="lg:col-span-2 p-4 lg:p-6 space-y-4 lg:space-y-6">
            <ArticleCard
              title={articles[0].title}
              image={articles[0].image}
              variant="main"
              category={articles[0].category}
              author={articles[0].author}
              readTime={articles[0].readTime}
              publishedAt={articles[0].publishedAt}
              views={articles[0].views}
              className="h-[80vh] lg:h-[80vh] rounded-xl"
            />
            
            {/* Article supplémentaire sous l'article principal */}
            <ArticleCard
              title={articles[4].title}
              image={articles[4].image}
              variant="secondary"
              category={articles[4].category}
              author={articles[4].author}
              readTime={articles[4].readTime}
              publishedAt={articles[4].publishedAt}
              views={articles[4].views}
              className="h-60 lg:h-[80vh] rounded-lg"
            />
          </div>
          
          {/* Colonne droite avec articles secondaires et sujets tendances */}
          <div className="flex flex-col space-y-4 lg:space-y-6 p-4 lg:p-6">
            {/* Articles secondaires */}
            <div className="space-y-3 lg:space-y-4">
              {articles.slice(1, 4).map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  image={article.image}
                  variant="secondary"
                  category={article.category}
                  author={article.author}
                  readTime={article.readTime}
                  publishedAt={article.publishedAt}
                  views={article.views}
                  className="h-40 lg:h-48 rounded-lg"
                />
              ))}
            </div>
            
            {/* Sujets tendances */}
            <TrendingTopics className="mt-4 lg:mt-8" />
          </div>
        </div>

        {/* Section Newsletter */}
        <div className="px-4 lg:px-6 py-12 lg:py-16">
          <NewsletterSection />
        </div>

        {/* Section supplémentaire pour plus de contenu */}
        <div className="px-4 lg:px-6 py-12 lg:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 editorial-title">
              Dernières publications
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {articles.map((article) => (
                <ArticleCard
                  key={`latest-${article.id}`}
                  title={article.title}
                  image={article.image}
                  variant="secondary"
                  category={article.category}
                  author={article.author}
                  readTime={article.readTime}
                  publishedAt={article.publishedAt}
                  views={article.views}
                  className="h-56 lg:h-64 rounded-lg"
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer moderne */}
      <ModernFooter />
    </div>
  );
};

export default Index;
