import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useNostrPublish } from '@/hooks/useNostrPublish';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthor } from '@/hooks/useAuthor';
import { genUserName } from '@/lib/genUserName';

export function HalloweenComposer() {
  const [content, setContent] = useState('');
  const { user } = useCurrentUser();
  const { mutate: createEvent, isPending } = useNostrPublish();
  const author = useAuthor(user?.pubkey || '');
  const metadata = author.data?.metadata;

  const displayName = metadata?.name || metadata?.display_name || genUserName(user?.pubkey || '');
  const profileImage = metadata?.picture;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !user) return;

    const halloweenTags = [
      ['t', 'halloween'],
      ['t', 'halloween2025'],
      ['alt', 'Spooky Halloween post on Nostr']
    ];

    createEvent(
      { 
        kind: 1, 
        content: content.trim(),
        tags: halloweenTags
      },
      {
        onSuccess: () => {
          setContent('');
        }
      }
    );
  };

  if (!user) {
    return (
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-900 dark:to-red-950">
        <CardContent className="py-8 text-center">
          <div className="text-4xl mb-4">👻</div>
          <p className="text-orange-900 dark:text-orange-200 mb-4">
            Log in to share your spooky thoughts!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-900 dark:to-red-950">
      <CardHeader className="pb-3">
        <CardTitle className="text-orange-900 dark:text-orange-200 flex items-center space-x-2">
          <span>🎃</span>
          <span>Share something spooky...</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex space-x-3">
            <Avatar className="h-10 w-10 ring-2 ring-orange-400 dark:ring-orange-600">
              <AvatarImage src={profileImage} alt={displayName} />
              <AvatarFallback className="bg-orange-500 text-white">
                {displayName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder="What's haunting you this Halloween? 👻🎃🦇"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[100px] resize-none border-orange-300 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-500 bg-white dark:bg-gray-800 text-orange-900 dark:text-orange-100 placeholder-orange-500 dark:placeholder-orange-400"
                maxLength={280}
              />
              <div className="flex justify-between items-center mt-2">
                <span className={`text-xs ${content.length > 250 ? 'text-red-500' : 'text-muted-foreground'}`}>
                  {content.length}/280
                </span>
                <Button 
                  type="submit" 
                  disabled={!content.trim() || isPending || content.length > 280}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  {isPending ? '👻 Posting...' : '🎃 Post'}
                </Button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Popular tags:</span>
            {['#halloween', '#spooky', '#pumpkin', '#ghost', '#witch', '#creepy'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setContent(prev => `${prev} ${tag}`.trim())}
                className="text-xs px-2 py-1 rounded-full bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}