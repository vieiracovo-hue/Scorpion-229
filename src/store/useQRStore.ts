import { create } from 'zustand';
import { QRData, QRStyle, QRType } from '../types/qr';
import { User } from '../lib/firebase';

interface QRHistoryItem {
  id: string;
  type: QRType;
  value: string;
  data: QRData;
  createdAt: any;
}

interface QRState {
  data: QRData;
  style: QRStyle;
  user: User | null;
  history: QRHistoryItem[];
  isAuthReady: boolean;
  theme: 'light' | 'dark';
  setType: (type: QRType) => void;
  setData: (data: Partial<QRData>) => void;
  setStyle: (style: Partial<QRStyle>) => void;
  setUser: (user: User | null) => void;
  setHistory: (history: QRHistoryItem[]) => void;
  setAuthReady: (ready: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  reset: () => void;
}

const initialData: QRData = {
  type: 'url',
  value: 'https://google.com',
  email: { address: '', subject: '', body: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA' },
  vcard: { firstName: '', lastName: '', phone: '', email: '', organization: '' },
};

const initialStyle: QRStyle = {
  fgColor: '#000000',
  bgColor: '#FFFFFF',
  level: 'M',
  size: 256,
  includeMargin: true,
};

export const useQRStore = create<QRState>((set) => ({
  data: initialData,
  style: initialStyle,
  user: null,
  history: [],
  isAuthReady: false,
  theme: 'light',
  setType: (type) => set((state) => ({ 
    data: { ...state.data, type, value: '' } 
  })),
  setData: (newData) => set((state) => ({ 
    data: { ...state.data, ...newData } 
  })),
  setStyle: (newStyle) => set((state) => ({ 
    style: { ...state.style, ...newStyle } 
  })),
  setUser: (user) => set({ user }),
  setHistory: (history) => set({ history }),
  setAuthReady: (isAuthReady) => set({ isAuthReady }),
  setTheme: (theme) => set({ theme }),
  reset: () => set({ data: initialData, style: initialStyle }),
}));
