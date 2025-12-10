import { ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '../scroll-reveal';

const securityFeatures = [
  {
    title: 'Device-Level Lock',
    description: 'Your data is protected by your device\'s biometrics and passcode.',
  },
  {
    title: 'End-to-End Encrypted Storage',
    description: 'All documents and personal data are encrypted at rest and in transit.',
  },
  {
    title: 'Family-Controlled Sharing',
    description: 'You decide who sees what. Your privacy is our top priority.',
  },
];

export default function SecuritySection() {
  return (
    <section
      id="security"
      className="py-8 md:py-12 bg-background"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <ScrollReveal>
            <div className="flex justify-center mb-8">
              <div className="relative">
                <ShieldCheck className="h-20 w-20 text-primary relative z-10" />
                <div className="absolute inset-0 animate-glow-ring rounded-full z-0"></div>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Secure by default. Private by design.
            </h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
              We believe your family's information is yours and yours alone. Kutum is
              built on a foundation of privacy and security.
            </p>
          </ScrollReveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {securityFeatures.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 150}>
                <div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
