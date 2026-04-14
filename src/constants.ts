import { QRType } from './types/qr';

export interface QRPreset {
  name: string;
  fgColor: string;
  bgColor: string;
  level: 'L' | 'M' | 'Q' | 'H';
}

export const QR_PRESETS: Record<QRType, QRPreset[]> = {
  url: [
    { name: 'Classic Link', fgColor: '#2563eb', bgColor: '#FFFFFF', level: 'M' },
    { name: 'Modern Dark', fgColor: '#FFFFFF', bgColor: '#09090b', level: 'H' },
    { name: 'Vibrant Sky', fgColor: '#0ea5e9', bgColor: '#f0f9ff', level: 'Q' },
  ],
  text: [
    { name: 'Brutalist', fgColor: '#000000', bgColor: '#facc15', level: 'H' },
    { name: 'Minimalist', fgColor: '#27272a', bgColor: '#fafafa', level: 'L' },
    { name: 'Deep Forest', fgColor: '#14532d', bgColor: '#f0fdf4', level: 'M' },
  ],
  email: [
    { name: 'Urgent Red', fgColor: '#dc2626', bgColor: '#fef2f2', level: 'Q' },
    { name: 'Business Blue', fgColor: '#1e3a8a', bgColor: '#eff6ff', level: 'H' },
    { name: 'Soft Slate', fgColor: '#475569', bgColor: '#f8fafc', level: 'M' },
  ],
  wifi: [
    { name: 'Eco Connect', fgColor: '#16a34a', bgColor: '#f0fdf4', level: 'Q' },
    { name: 'Tech Signal', fgColor: '#7c3aed', bgColor: '#f5f3ff', level: 'H' },
    { name: 'Amber Alert', fgColor: '#d97706', bgColor: '#fffbeb', level: 'M' },
  ],
  vcard: [
    { name: 'Executive', fgColor: '#0f172a', bgColor: '#f8fafc', level: 'H' },
    { name: 'Luxury Gold', fgColor: '#854d0e', bgColor: '#fefce8', level: 'Q' },
    { name: 'Creative Pink', fgColor: '#db2777', bgColor: '#fdf2f8', level: 'M' },
  ],
};
