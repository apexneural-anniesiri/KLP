import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Footer() {
  const logo = PlaceHolderImages.find((img) => img.id === 'kutum-logo');

  return (
    <footer id="contact" className="border-t border-border">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Center section: Logo, Copyright, Tagline */}
        <div className="flex flex-col items-center justify-center mb-6">
          {logo && (
            <Image
              src={logo.imageUrl}
              alt={logo.description}
              width={80}
              height={80}
              className="rounded-md mb-4"
              data-ai-hint={logo.imageHint}
            />
          )}
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Kutum. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-1 text-center">
            Your Family Information OS. Built for Indian families.
          </p>
        </div>
        
        {/* Horizontal section: Contact, Terms, and Privacy */}
        <div className="flex flex-row items-center justify-center gap-6 flex-wrap">
          <div className="text-center">
            <h3 className="text-sm font-semibold text-foreground mb-1">Contact Us</h3>
            <a 
              href="mailto:kutum@apexneural.com" 
              className="text-sm text-primary hover:underline transition-colors"
            >
              kutum@apexneural.com
            </a>
          </div>
          <Link 
            href="/terms" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Terms
          </Link>
          <Link 
            href="/privacy" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
