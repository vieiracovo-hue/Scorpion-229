import { Link, Type, Mail, Wifi, User } from 'lucide-react';
import { useQRStore } from '../../store/useQRStore';
import { QRType } from '../../types/qr';
import { cn } from '../../lib/utils';

const types: { id: QRType; label: string; icon: any }[] = [
  { id: 'url', label: 'URL', icon: Link },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  { id: 'vcard', label: 'vCard', icon: User },
];

export const QRTypeTabs = () => {
  const { data, setType } = useQRStore();

  return (
    <div className="flex flex-wrap gap-2 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg w-fit">
      {types.map((type) => {
        const Icon = type.icon;
        const isActive = data.type === type.id;
        
        return (
          <button
            key={type.id}
            onClick={() => setType(type.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
              isActive 
                ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            )}
          >
            <Icon size={16} />
            {type.label}
          </button>
        );
      })}
    </div>
  );
};
