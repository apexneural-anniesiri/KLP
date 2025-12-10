import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '../scroll-reveal';

const features = [
  'Store birthdays, anniversaries, dress sizes, and preferences.',
  'Keep passports, Aadhaar and important IDs together.',
  'Save medical reports and health notes, securely.',
  'Get reminders for renewals, follow-ups, and life events.',
];

export default function WhatItDoesSection() {
  const mockupImage = PlaceHolderImages.find((img) => img.id === 'kutum-mockup');

  return (
    <section id="features" className="py-8 md:py-12 bg-black text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal>
            <div className="max-w-md">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Everything your family needs, in one place
              </h2>
              <ul className="mt-8 space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-lg text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="flex justify-center">
              <Card className="bg-card/50 backdrop-blur-sm rounded-3xl shadow-2xl p-4 w-full max-w-lg mx-auto overflow-hidden">
                <CardContent className="p-0">
                  {mockupImage && (
                    <Image
                      src={mockupImage.imageUrl}
                      alt={mockupImage.description}
                      width={600}
                      height={1200}
                      className="rounded-2xl w-full h-auto"
                      data-ai-hint={mockupImage.imageHint}
                    />
                  )}
                </CardContent>
              </Card>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
