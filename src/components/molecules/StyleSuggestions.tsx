import { useQRStore } from '../../store/useQRStore';
import { QR_PRESETS } from '../../constants';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export const StyleSuggestions = () => {
  const { data, setStyle, style } = useQRStore();
  const presets = QR_PRESETS[data.type] || [];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
        <Sparkles size={16} className="text-amber-500" />
        <span className="text-xs font-semibold uppercase tracking-wider">Aesthetic Suggestions</span>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {presets.map((preset) => (
          <motion.button
            key={preset.name}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setStyle({ 
              fgColor: preset.fgColor, 
              bgColor: preset.bgColor, 
              level: preset.level 
            })}
            className={cn(
              "group relative flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-300",
              style.fgColor === preset.fgColor && style.bgColor === preset.bgColor
                ? "border-black dark:border-white bg-zinc-50 dark:bg-zinc-800 shadow-sm"
                : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700"
            )}
          >
            <div 
              className="w-12 h-12 rounded-lg border border-zinc-100 dark:border-zinc-800 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: preset.bgColor }}
            >
              <div 
                className="w-6 h-6 rounded-sm"
                style={{ backgroundColor: preset.fgColor }}
              />
            </div>
            <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white">
              {preset.name}
            </span>
            
            {style.fgColor === preset.fgColor && style.bgColor === preset.bgColor && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-black dark:bg-white rounded-full border-2 border-white dark:border-zinc-900" />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
