'use client';

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  // Use resolvedTheme instead of theme to guarantee we know the current visual state
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      // Toggle based on the resolved visual state
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-md border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/5 transition-all"
      aria-label="Toggle Dark Mode"
    >
      <Sun className="hidden dark:block w-5 h-5 text-orange-500" /><Moon className="dark:hidden w-5 h-5 text-cyan-600" />
    </button>
  );
}