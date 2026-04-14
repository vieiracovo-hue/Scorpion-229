export type QRType = 'url' | 'text' | 'email' | 'wifi' | 'vcard';

export interface QRData {
  type: QRType;
  value: string;
  // Specific fields for complex types
  email?: {
    address: string;
    subject: string;
    body: string;
  };
  wifi?: {
    ssid: string;
    password: string;
    encryption: 'WPA' | 'WEP' | 'none';
  };
  vcard?: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    organization: string;
  };
}

export interface QRStyle {
  fgColor: string;
  bgColor: string;
  level: 'L' | 'M' | 'Q' | 'H';
  size: number;
  includeMargin: boolean;
  imageSettings?: {
    src: string;
    x?: number;
    y?: number;
    height: number;
    width: number;
    excavate: boolean;
  };
}
