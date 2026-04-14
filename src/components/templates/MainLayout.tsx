import { ReactNode, useEffect } from 'react';
import { Navbar } from '../organisms/Navbar';
import { useQRStore } from '../../store/useQRStore';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const { theme } = useQRStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-50 antialiased transition-colors duration-300">
      <Navbar />
      <main>{children}</main>
      <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-bold text-lg">BunnyQR</span>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                The ultimate QR code generation tool for the modern web. Built with React and Vite.
              </p>
            </div>
            <div className="flex gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              <a href="#" className="hover:text-black dark:hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-black dark:hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-black dark:hover:text-white">Contact</a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-900 text-center text-xs text-zinc-400">
            © {new Date().getFullYear()} BunnyQR. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
