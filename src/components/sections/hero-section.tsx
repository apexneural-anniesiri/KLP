'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { HeroAnimation } from '@/components/hero-animation';
import { ScrollReveal } from '../scroll-reveal';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full pt-20 md:pt-24 pb-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-black z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative z-10 text-center md:text-left p-8 rounded-3xl bg-gradient-to-br from-black via-black to-primary/10">
            <ScrollReveal>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white">
                Kutum
                <br />
                <span className="text-gradient">
                  Your Family Information OS
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="mt-4 max-w-md mx-auto md:mx-0 text-lg text-muted-foreground">
                A secure, intelligent companion that remembers what matters and
                nudges your family at the right time.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" variant="outline" asChild>
                  <Link href="#how-it-works">Watch how it works</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>

          <div className="relative">
            <HeroAnimation scrollY={scrollY} />
          </div>
        </div>
      </div>
    </section>
  );
}
