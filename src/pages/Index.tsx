import { useSeoMeta } from '@unhead/react';
import { HalloweenHeader } from '@/components/HalloweenHeader';
import { HalloweenComposer } from '@/components/HalloweenComposer';
import { HalloweenFeed } from '@/components/HalloweenFeed';
import { HalloweenFooter } from '@/components/HalloweenFooter';
import { container } from '@/lib/utils';

const Index = () => {
  useSeoMeta({
    title: 'Spooky Nostr - Halloween Community',
    description: 'A Halloween-themed Nostr client for sharing spooky thoughts and connecting with the community.',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-purple-50 dark:from-gray-900 dark:via-red-950 dark:to-purple-950">
      <HalloweenHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-6 py-8">
            <div className="text-6xl animate-pulse">🎃</div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Spooky Nostr
            </h1>
            <p className="text-xl text-orange-800 dark:text-orange-300 max-w-2xl mx-auto">
              Share your Halloween thoughts, spooky stories, and connect with the Nostr community this Halloween season! 👻🦇
            </p>

            {/* Toddler Timothy PDF Download */}
            <div className="bg-gradient-to-r from-purple-600 to-orange-600 p-6 rounded-lg max-w-md mx-auto glow">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <span className="text-3xl">📚</span>
                <h3 className="text-xl font-bold text-white">Special Halloween Story!</h3>
              </div>
              <p className="text-white/90 mb-4 text-sm">
                Download "Toddler Timothy" - a spooky Halloween tale for the community!
              </p>
              <a
                href="/toddlertimothy.pdf"
                download="toddlertimothy.pdf"
                className="inline-flex items-center space-x-2 bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold hover:bg-orange-100 transition-all duration-300 transform hover:scale-105"
              >
                <span>🎃</span>
                <span>Download PDF</span>
                <span>📄</span>
              </a>
            </div>

            <div className="flex justify-center space-x-4 text-3xl">
              <span className="animate-bounce">👻</span>
              <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🎃</span>
              <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🦇</span>
              <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>🧛</span>
              <span className="animate-bounce" style={{ animationDelay: '0.8s' }}>🧙</span>
            </div>
          </div>

          {/* Composer */}
          <HalloweenComposer />

          {/* Feed */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-orange-900 dark:text-orange-200 flex items-center space-x-2">
              <span>👻</span>
              <span>Spooky Community Posts</span>
            </h2>
            <HalloweenFeed />
          </div>
        </div>
      </main>

      <HalloweenFooter />
    </div>
  );
};

export default Index;
