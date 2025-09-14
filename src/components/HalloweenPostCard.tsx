import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { NoteContent } from '@/components/NoteContent';
import { ZapButton } from '@/components/ZapButton';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthor } from '@/hooks/useAuthor';
import { genUserName } from '@/lib/genUserName';
import type { NostrEvent } from '@nostrify/nostrify';
import { formatDistance } from 'date-fns';

interface HalloweenPostCardProps {
  post: NostrEvent;
}

export function HalloweenPostCard({ post }: HalloweenPostCardProps) {
  const author = useAuthor(post.pubkey);
  const metadata = author.data?.metadata;

  const displayName = metadata?.name || metadata?.display_name || genUserName(post.pubkey);
  const profileImage = metadata?.picture;
  const timeAgo = formatDistance(new Date(post.created_at * 1000), new Date(), { addSuffix: true });

  return (
    <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-900 dark:to-red-950 hover:shadow-lg transition-all duration-300 group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className="h-10 w-10 ring-2 ring-orange-400 dark:ring-orange-600">
                <AvatarImage src={profileImage} alt={displayName} />
                <AvatarFallback className="bg-orange-500 text-white">
                  {displayName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-orange-500 rounded-full flex items-center justify-center text-xs text-white">
                🎃
              </div>
            </div>
            <div>
              <p className="font-semibold text-orange-900 dark:text-orange-200 group-hover:text-orange-700 dark:group-hover:text-orange-300 transition-colors">
                {displayName}
              </p>
              <p className="text-xs text-muted-foreground">{timeAgo}</p>
            </div>
          </div>
          <ZapButton event={post} className="text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-300" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="whitespace-pre-wrap break-words text-orange-900 dark:text-orange-100">
          <NoteContent event={post} />
        </div>
        {post.tags.some(tag => tag[0] === 't' && ['halloween', 'spooky', 'halloween2025', 'pumpkin', 'ghost', 'witch', 'creepy'].includes(tag[1])) && (
          <div className="mt-3 flex flex-wrap gap-1">
            {post.tags
              .filter(tag => tag[0] === 't' && ['halloween', 'spooky', 'halloween2025', 'pumpkin', 'ghost', 'witch', 'creepy'].includes(tag[1]))
              .map((tag, index) => (
                <span 
                  key={index} 
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                >
                  #{tag[1]}
                </span>
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function HalloweenPostCardSkeleton() {
  return (
    <Card className="border-orange-200 dark:border-orange-800">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
          <Skeleton className="h-6 w-6" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </CardContent>
    </Card>
  );
}