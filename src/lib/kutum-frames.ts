export const getKutumFrameUrl = (frame: number): string => {
  const frameString = frame.toString().padStart(2, '0');
  return `https://emigsvdnczwnwdivhpia.supabase.co/storage/v1/object/public/kutum/frame_${frameString}_delay-0.1s.png`;
};

export const KUTUM_FRAME_COUNT = 80;
