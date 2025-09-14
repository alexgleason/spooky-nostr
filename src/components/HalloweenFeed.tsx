import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { HalloweenPostCard, HalloweenPostCardSkeleton } from './HalloweenPostCard';
import { useHalloweenPosts } from '@/hooks/useHalloweenPosts';
import { Card, CardContent } from '@/components/ui/card';
import { RelaySelector } from '@/components/RelaySelector';

export function HalloweenFeed() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } = useHalloweenPosts();
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const posts = data?.pages.flat() || [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <HalloweenPostCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Card className="border-dashed border-orange-300 dark:border-orange-700">
        <CardContent className="py-12 px-8 text-center">
          <div className="max-w-sm mx-auto space-y-6">
            <div className="text-6xl">👻</div>
            <h3 className="text-xl font-semibold text-orange-900 dark:text-orange-200">
              Something spooky happened!
            </h3>
            <p className="text-muted-foreground">
              We couldn't fetch the Halloween posts. Try switching relays?
            </p>
            <RelaySelector className="w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (posts.length === 0) {
    return (
      <Card className="border-dashed border-orange-300 dark:border-orange-700">
        <CardContent className="py-12 px-8 text-center">
          <div className="max-w-sm mx-auto space-y-6">
            <div className="text-6xl">🎃</div>
            <h3 className="text-xl font-semibold text-orange-900 dark:text-orange-200">
              No Halloween posts yet
            </h3>
            <p className="text-muted-foreground">
              Be the first to share your spooky thoughts! Use hashtags like #halloween, #spooky, or #pumpkin
            </p>
            <RelaySelector className="w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <HalloweenPostCard key={post.id} post={post} />
      ))}
      {hasNextPage && (
        <div ref={ref} className="py-4">
          {isFetchingNextPage && (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <HalloweenPostCardSkeleton key={i} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}