import { Logo } from '../atoms/Logo';
import { Button } from '../atoms/Button';
import { Github, LogIn, LogOut, User, Sun, Moon } from 'lucide-react';
import { auth, googleProvider, signInWithPopup, signOut } from '../../lib/firebase';
import { useQRStore } from '../../store/useQRStore';

export const Navbar = () => {
  const { user, theme, setTheme } = useQRStore();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleTheme} 
              className="w-9 h-9 p-0 rounded-full"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </Button>

            {user ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-full">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                  ) : (
                    <User size={16} />
                  )}
                  <span className="text-sm font-medium hidden lg:block">{user.displayName}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <Button variant="primary" size="sm" onClick={handleLogin} className="gap-2">
                <LogIn size={16} />
                <span className="hidden sm:inline">Login</span>
              </Button>
            )}
            <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 mx-1 hidden sm:block" />
            <Button variant="outline" size="sm" className="gap-2 hidden sm:flex">
              <Github size={16} />
              <span className="hidden md:inline">Star on GitHub</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
