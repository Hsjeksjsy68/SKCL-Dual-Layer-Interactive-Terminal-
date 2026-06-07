import { useState, useEffect } from 'react';
import { Translator } from './components/Translator';
import { Shield, Moon, Sun } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-200 p-6 md:p-12 font-sans selection:bg-emerald-500/30 transition-colors duration-200">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex flex-col items-center justify-center space-y-5 text-center mt-4 relative">
          
          <div className="absolute right-0 top-0 mb-4 sm:mb-0 sm:right-4 sm:top-2">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800"
              title="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          <div className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl dark:shadow-2xl transition-colors">
            <Shield className="w-10 h-10 text-emerald-500 dark:text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl tracking-tight font-semibold text-gray-900 dark:text-gray-100">Secret Keypad Code Language</h1>
            <p className="text-gray-500 font-mono text-sm tracking-wide">SKCL Dual-Layer Interactive Terminal</p>
          </div>
        </header>

        <main>
          <Translator />
        </main>
        
        <footer className="text-center text-xs text-gray-500 dark:text-gray-600 font-mono pt-12 pb-8 transition-colors">
          <p>Layer 1: Keypad Encoding • Layer 2: Position Mapping • Layer 3: Symbol Decoding</p>
        </footer>
      </div>
    </div>
  );
}
