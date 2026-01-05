'use client';

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useEffect, useState } from 'react';

export default function Header({ scrollY: initialScrollY }: { scrollY: number }) {
  const [scrollY, setScrollY] = useState(initialScrollY);
  const logo = PlaceHolderImages.find((img) => img.id === 'kutum-logo');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const isScrolled = scrollY > 10;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-border'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              {logo && (
                <Image
                  src={logo.imageUrl}
                  alt={logo.description}
                  width={100}
                  height={100}
                  className="rounded-lg"
                  data-ai-hint={logo.imageHint}
                />
              )}
            </Link>
          </div>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-8">
              <li><Link href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#security" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Security</Link></li>
              <li><Link href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="#contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
