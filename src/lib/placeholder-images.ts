import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// It seems there are no placeholder images in the new design.
export const PlaceHolderImages: ImagePlaceholder[] = (data as any).placeholderImages || [];
