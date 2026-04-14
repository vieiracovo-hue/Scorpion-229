import { Rabbit } from 'lucide-react';

export const Logo = () => {
  return (
    <div className="flex items-center gap-2 font-bold text-xl tracking-tight group cursor-pointer">
      <div className="bg-black dark:bg-white text-white dark:text-black p-1.5 rounded-lg group-hover:bg-zinc-800 dark:group-hover:bg-zinc-200 transition-colors">
        <Rabbit size={24} strokeWidth={2.5} className="animate-bounce-subtle" />
      </div>
      <span className="dark:text-white">Bunny<span className="text-zinc-500 dark:text-zinc-400">QR</span></span>
    </div>
  );
};
