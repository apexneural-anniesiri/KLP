'use client';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function HeroAnimation({ scrollY }: { scrollY: number }) {
  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.2}px)`,
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className="relative aspect-video w-full max-w-2xl md:max-w-3xl mx-auto"
            style={parallaxStyle}
          >
            <video
              src="https://emigsvdnczwnwdivhpia.supabase.co/storage/v1/object/public/family/veo%20vid%20mark%20remove.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain"
            />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>This video is AI-generated, but the content shown is fully real and accurate.</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
