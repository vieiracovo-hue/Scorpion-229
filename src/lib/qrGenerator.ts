import { QRData } from '../types/qr';

export function generateQRString(data: QRData): string {
  switch (data.type) {
    case 'url':
    case 'text':
      return data.value;
    case 'email':
      if (!data.email) return '';
      return `mailto:${data.email.address}?subject=${encodeURIComponent(data.email.subject)}&body=${encodeURIComponent(data.email.body)}`;
    case 'wifi':
      if (!data.wifi) return '';
      return `WIFI:S:${data.wifi.ssid};T:${data.wifi.encryption};P:${data.wifi.password};;`;
    case 'vcard':
      if (!data.vcard) return '';
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${data.vcard.lastName};${data.vcard.firstName};;;`,
        `FN:${data.vcard.firstName} ${data.vcard.lastName}`,
        `ORG:${data.vcard.organization}`,
        `TEL;TYPE=CELL:${data.vcard.phone}`,
        `EMAIL:${data.vcard.email}`,
        'END:VCARD'
      ].join('\n');
    default:
      return data.value;
  }
}
