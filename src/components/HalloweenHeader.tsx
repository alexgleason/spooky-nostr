import { Button } from '@/components/ui/button';
import { LoginArea } from '@/components/auth/LoginArea';
import { useTheme } from '@/hooks/useTheme';
import { Moon, Sun } from 'lucide-react';

export function HalloweenHeader() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-200 dark:border-orange-800 bg-gradient-to-r from-orange-500 to-red-600 dark:from-orange-900 dark:to-red-900 backdrop-blur supports-[backdrop-filter]:bg-orange-500/80 dark:supports-[backdrop-filter]:bg-orange-900/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="text-3xl">🎃</div>
            <h1 className="text-2xl font-bold text-white drop-shadow-lg">
              Spooky Nostr
            </h1>
          </div>
          <div className="hidden md:flex items-center space-x-2 text-white/80 text-sm">
            <span>👻</span>
            <span>Halloween 2025</span>
            <span>🦇</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="text-white hover:bg-white/20 hover:text-white"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>
          
          <LoginArea className="bg-white/20 hover:bg-white/30 text-white hover:text-white border-white/30" />
        </div>
      </div>
    </header>
  );
}