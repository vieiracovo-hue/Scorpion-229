import { useQRStore } from '../../store/useQRStore';
import { Input } from '../atoms/Input';
import { StyleSuggestions } from './StyleSuggestions';

export const CustomizationTabs = () => {
  const { style, setStyle } = useQRStore();

  return (
    <div className="space-y-8">
      <StyleSuggestions />

      <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Foreground Color</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={style.fgColor}
              onChange={(e) => setStyle({ fgColor: e.target.value })}
              className="h-10 w-12 rounded border border-zinc-200 dark:border-zinc-800 p-1 cursor-pointer bg-white dark:bg-zinc-950"
            />
            <Input
              value={style.fgColor}
              onChange={(e) => setStyle({ fgColor: e.target.value })}
              className="font-mono"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Background Color</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={style.bgColor}
              onChange={(e) => setStyle({ bgColor: e.target.value })}
              className="h-10 w-12 rounded border border-zinc-200 dark:border-zinc-800 p-1 cursor-pointer bg-white dark:bg-zinc-950"
            />
            <Input
              value={style.bgColor}
              onChange={(e) => setStyle({ bgColor: e.target.value })}
              className="font-mono"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Size ({style.size}px)</label>
          <span className="text-xs text-zinc-500">Max 1024px</span>
        </div>
        <input
          type="range"
          min="128"
          max="1024"
          step="64"
          value={style.size}
          onChange={(e) => setStyle({ size: parseInt(e.target.value) })}
          className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-black dark:accent-white"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="margin"
            checked={style.includeMargin}
            onChange={(e) => setStyle({ includeMargin: e.target.checked })}
            className="w-4 h-4 rounded border-zinc-300 text-black focus:ring-black"
          />
          <label htmlFor="margin" className="text-sm font-medium">Include Margin</label>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Error Level</label>
          <select
            value={style.level}
            onChange={(e) => setStyle({ level: e.target.value as any })}
            className="h-9 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus-visible:ring-zinc-300"
          >
            <option value="L">Low (7%)</option>
            <option value="M">Medium (15%)</option>
            <option value="Q">Quartile (25%)</option>
            <option value="H">High (30%)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
