import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export function HalloweenFooter() {
  return (
    <footer className="border-t border-orange-200 dark:border-orange-800 bg-gradient-to-r from-orange-100 to-red-100 dark:from-gray-900 dark:to-red-950 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🎃</div>
              <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-200">
                Spooky Nostr
              </h3>
            </div>
            <p className="text-sm text-orange-800 dark:text-orange-300">
              A Halloween-themed Nostr client for sharing spooky thoughts and connecting with the community.
            </p>
            <div className="flex items-center space-x-2 text-sm text-orange-700 dark:text-orange-400">
              <span>👻</span>
              <span>Halloween 2025</span>
              <span>🦇</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-orange-900 dark:text-orange-200">
              Spooky Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/nostr-protocol/nostr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-200 transition-colors"
                >
                  📖 Nostr Protocol
                </a>
              </li>
              <li>
                <a
                  href="https://nostr.how"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-200 transition-colors"
                >
                  🎓 Learn Nostr
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-200 transition-colors"
                >
                  💻 Source Code
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-orange-900 dark:text-orange-200">
              Community
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-orange-700 dark:text-orange-400">
                  🏠 Built with love for the Nostr community
                </span>
              </li>
              <li>
                <span className="text-orange-700 dark:text-orange-400">
                  🎃 Share your spooky stories!
                </span>
              </li>
              <li>
                <a
                  href="/toddlertimothy.pdf"
                  download="toddlertimothy.pdf"
                  className="text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-200 transition-colors flex items-center space-x-1"
                >
                  <span>📚</span>
                  <span>Download Toddler Timothy PDF</span>
                </a>
              </li>
              <li>
                <a
                  href="https://soapbox.pub/mkstack"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-200 transition-colors"
                >
                  ⚡ Vibed with MKStack
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-orange-200 dark:border-orange-700 mt-8 pt-6 text-center">
          <p className="text-sm text-orange-600 dark:text-orange-400">
            👻 Made with spooky love for Halloween 2025 🦇
          </p>
        </div>
      </div>
    </footer>
  );
}