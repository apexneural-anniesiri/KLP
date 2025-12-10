import {
  Users,
  ShieldCheck,
  HeartPulse,
  BellRing,
  Share2,
  BellOff,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollReveal } from '../scroll-reveal';

const features = [
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Family Profiles',
    description: 'Key details and important dates per member, all in one view.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: 'Documents Vault',
    description: 'Passports, IDs, and insurance stored with bank-grade security.',
  },
  {
    icon: <HeartPulse className="h-8 w-8" />,
    title: 'Health Timeline',
    description: 'Track tests, reports, and follow-ups for the entire family.',
  },
  {
    icon: <BellRing className="h-8 w-8" />,
    title: 'Smart Reminders',
    description: 'AI-driven nudges for renewals, appointments, and events.',
  },
  {
    icon: <Share2 className="h-8 w-8" />,
    title: 'Shared Access',
    description: 'Provide controlled access to your spouse, parents, or partner.',
  },
  {
    icon: <BellOff className="h-8 w-8" />,
    title: 'Calm Notifications',
    description: 'Prioritised, low-noise alerts that respect your focus.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Designed for the modern family
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Kutum is more than an app—it's a system for calm, organized family life.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 100}>
              <Card className="h-full bg-card/50 border-border/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:shadow-2xl hover:-translate-y-2">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
