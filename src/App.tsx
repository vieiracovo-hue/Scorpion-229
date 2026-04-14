import { MainLayout } from './components/templates/MainLayout';
import { QRForm } from './components/organisms/QRForm';
import { QRPreview } from './components/molecules/QRPreview';
import { CustomizationTabs } from './components/molecules/CustomizationTabs';
import { FeaturesSection } from './components/organisms/FeaturesSection';
import { HistoryList } from './components/organisms/HistoryList';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { auth, onAuthStateChanged } from './lib/firebase';
import { useQRStore } from './store/useQRStore';
import { Rabbit } from 'lucide-react';

export default function App() {
  const { setUser, setAuthReady, user } = useQRStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, [setUser, setAuthReady]);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center justify-center p-4 bg-zinc-100 dark:bg-zinc-900 rounded-full mb-6 transition-colors duration-300"
            >
              <Rabbit size={48} className="text-black dark:text-white animate-bounce-subtle" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl mb-6"
            >
              BunnyQR: Fast <span className="text-zinc-400 dark:text-zinc-500">& Hop-tastic.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed"
            >
              The quickest way to generate professional QR codes. 
              Customize, save, and hop away with your results!
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Form & Customization */}
            <div className="lg:col-span-7 space-y-12">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300"
              >
                <QRForm />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300"
              >
                <div className="space-y-6">
                  <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    3. Customize Style
                  </label>
                  <CustomizationTabs />
                </div>
              </motion.div>

              {user && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <HistoryList />
                </motion.div>
              )}
            </div>

            {/* Right Column: Preview (Sticky) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <QRPreview />
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-zinc-100 dark:bg-zinc-900 rounded-full blur-3xl opacity-50 transition-colors duration-300" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-zinc-100 dark:bg-zinc-900 rounded-full blur-3xl opacity-50 transition-colors duration-300" />
        </div>
      </section>

      <FeaturesSection />
    </MainLayout>
  );
}
