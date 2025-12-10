import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Footer() {
  const logo = PlaceHolderImages.find((img) => img.id === 'kutum-logo');

  return (
    <footer className="border-t border-border">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <div className="flex justify-center items-center gap-2 mb-4">
          {logo && (
            <Image
              src={logo.imageUrl}
              alt={logo.description}
              width={80}
              height={80}
              className="rounded-md"
              data-ai-hint={logo.imageHint}
            />
          )}
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Kutum. All rights reserved.
        </p>
        <p className="text-xs mt-2">Your Family Information OS. Built for Indian families.</p>
      </div>
    </footer>
  );
}
