import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '../scroll-reveal';

export default function AiNudgesSection() {
  const familyImage = PlaceHolderImages.find((img) => img.id === 'kutum-family');

  return (
    <section className="py-8 md:py-12 bg-background text-foreground overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            AI nudges that care for everyone
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Kutum sends gentle, timely reminders for everything that matters—from
            passport expiry and Aadhaar updates to medicine follow-ups and
            birthdays—without being spammy.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative max-w-4xl mx-auto">
            {familyImage && (
              <Image
                src={familyImage.imageUrl}
                alt={familyImage.description}
                width={1024}
                height={683}
                className="rounded-2xl"
                data-ai-hint={familyImage.imageHint}
              />
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
