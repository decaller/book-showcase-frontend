import React, { useCallback, useEffect, useState } from 'react';
// ✅ IMPORT the correct type suggested by the error message
import type { UseEmblaCarouselType } from 'embla-carousel-react';

// Define the API type from the hook's return tuple
type EmblaApiType = UseEmblaCarouselType[1];

// ✅ USE the correct type for the 'emblaApi' parameter
export const useDotButton = (emblaApi: EmblaApiType) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onDotButtonClick = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  // The API will not be undefined inside these callbacks
  const onInit = useCallback((emblaApi: NonNullable<EmblaApiType>) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: NonNullable<EmblaApiType>) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit).on('reInit', onSelect).on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  return {
    selectedIndex,
    scrollSnaps,
    onDotButtonClick,
  };
};

// Add types for the button's props
type PropType = React.ComponentProps<'button'>;

export const DotButton: React.FC<PropType> = (props) => {
  const { children, ...restProps } = props;

  return (
    <button type="button" {...restProps}>
      {children}
    </button>
  );
};