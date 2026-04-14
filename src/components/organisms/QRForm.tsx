import { useQRStore } from '../../store/useQRStore';
import { Input } from '../atoms/Input';
import { QRTypeTabs } from '../molecules/QRTypeTabs';

export const QRForm = () => {
  const { data, setData } = useQRStore();

  const renderFields = () => {
    switch (data.type) {
      case 'url':
        return (
          <Input
            label="Website URL"
            placeholder="https://example.com"
            value={data.value}
            onChange={(e) => setData({ value: e.target.value })}
          />
        );
      case 'text':
        return (
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Text Content</label>
            <textarea
              className="flex min-h-[120px] w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm ring-offset-white dark:ring-offset-zinc-950 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Enter your text here..."
              value={data.value}
              onChange={(e) => setData({ value: e.target.value })}
            />
          </div>
        );
      case 'email':
        return (
          <div className="space-y-4">
            <Input
              label="Email Address"
              placeholder="hello@example.com"
              value={data.email?.address || ''}
              onChange={(e) => setData({ email: { ...data.email!, address: e.target.value, subject: data.email?.subject || '', body: data.email?.body || '' } })}
            />
            <Input
              label="Subject"
              placeholder="Inquiry"
              value={data.email?.subject || ''}
              onChange={(e) => setData({ email: { ...data.email!, subject: e.target.value, address: data.email?.address || '', body: data.email?.body || '' } })}
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Message Body</label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm ring-offset-white dark:ring-offset-zinc-950 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 focus-visible:ring-offset-2"
                placeholder="Enter email body..."
                value={data.email?.body || ''}
                onChange={(e) => setData({ email: { ...data.email!, body: e.target.value, address: data.email?.address || '', subject: data.email?.subject || '' } })}
              />
            </div>
          </div>
        );
      case 'wifi':
        return (
          <div className="space-y-4">
            <Input
              label="Network Name (SSID)"
              placeholder="My Home Wi-Fi"
              value={data.wifi?.ssid || ''}
              onChange={(e) => setData({ wifi: { ...data.wifi!, ssid: e.target.value, password: data.wifi?.password || '', encryption: data.wifi?.encryption || 'WPA' } })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={data.wifi?.password || ''}
              onChange={(e) => setData({ wifi: { ...data.wifi!, password: e.target.value, ssid: data.wifi?.ssid || '', encryption: data.wifi?.encryption || 'WPA' } })}
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Encryption</label>
              <select
                className="flex h-10 w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300"
                value={data.wifi?.encryption || 'WPA'}
                onChange={(e) => setData({ wifi: { ...data.wifi!, encryption: e.target.value as any, ssid: data.wifi?.ssid || '', password: data.wifi?.password || '' } })}
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="none">None</option>
              </select>
            </div>
          </div>
        );
      case 'vcard':
        return (
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              placeholder="John"
              value={data.vcard?.firstName || ''}
              onChange={(e) => setData({ vcard: { ...data.vcard!, firstName: e.target.value, lastName: data.vcard?.lastName || '', phone: data.vcard?.phone || '', email: data.vcard?.email || '', organization: data.vcard?.organization || '' } })}
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              value={data.vcard?.lastName || ''}
              onChange={(e) => setData({ vcard: { ...data.vcard!, lastName: e.target.value, firstName: data.vcard?.firstName || '', phone: data.vcard?.phone || '', email: data.vcard?.email || '', organization: data.vcard?.organization || '' } })}
            />
            <Input
              label="Phone"
              placeholder="+1 234 567 890"
              value={data.vcard?.phone || ''}
              onChange={(e) => setData({ vcard: { ...data.vcard!, phone: e.target.value, firstName: data.vcard?.firstName || '', lastName: data.vcard?.lastName || '', email: data.vcard?.email || '', organization: data.vcard?.organization || '' } })}
            />
            <Input
              label="Email"
              placeholder="john@example.com"
              value={data.vcard?.email || ''}
              onChange={(e) => setData({ vcard: { ...data.vcard!, email: e.target.value, firstName: data.vcard?.firstName || '', lastName: data.vcard?.lastName || '', phone: data.vcard?.phone || '', organization: data.vcard?.organization || '' } })}
            />
            <div className="col-span-2">
              <Input
                label="Organization"
                placeholder="Acme Inc."
                value={data.vcard?.organization || ''}
                onChange={(e) => setData({ vcard: { ...data.vcard!, organization: e.target.value, firstName: data.vcard?.firstName || '', lastName: data.vcard?.lastName || '', phone: data.vcard?.phone || '', email: data.vcard?.email || '' } })}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            1. Select QR Type
          </label>
          <span className="text-[10px] font-medium text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/30 px-2 py-0.5 rounded-full animate-pulse">
            New: Aesthetic Presets Available
          </span>
        </div>
        <QRTypeTabs />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          2. Enter Content
        </label>
        <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl">
          {renderFields()}
        </div>
      </div>
    </div>
  );
};
