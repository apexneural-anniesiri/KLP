import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '../scroll-reveal';

export default function AppOnboardingSection() {
  const collageImage = PlaceHolderImages.find(
    (img) => img.id === 'kutum-app-collage'
  );

  return (
    <section className="py-8 md:py-12 bg-black text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Simple Setup, Powerful Results
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get a glimpse of how Kutum welcomes you. Our simple and intuitive
            onboarding makes it easy to set up your family's information hub in
            just a few taps.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex justify-center">
            <div className="w-full max-w-4xl mx-auto overflow-hidden">
              {collageImage && (
                <Image
                  src={collageImage.imageUrl}
                  alt={collageImage.description}
                  width={1200}
                  height={900}
                  className="rounded-2xl w-full h-auto"
                  data-ai-hint={collageImage.imageHint}
                />
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
