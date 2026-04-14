import { Shield, Zap, Palette, Download } from 'lucide-react';

const features = [
  {
    title: 'Secure & Private',
    description: 'Your data never leaves your browser. QR codes are generated locally.',
    icon: Shield,
  },
  {
    title: 'Instant Generation',
    description: 'See changes in real-time as you type. No waiting for server responses.',
    icon: Zap,
  },
  {
    title: 'Full Customization',
    description: 'Change colors, sizes, and error correction levels to fit your brand.',
    icon: Palette,
  },
  {
    title: 'High Quality Export',
    description: 'Download your QR codes in high-resolution PNG format ready for print.',
    icon: Download,
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Everything you need for QR codes
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Professional tools for developers, designers, and business owners.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-black dark:bg-white text-white dark:text-black mb-6">
                <feature.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{feature.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
