"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DotButton, useDotButton } from "@/components/ui/dots";
import { Button } from "@/components/ui/button";

export function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(api);

  return (
    <div className="relative w-full">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {Array.from({ length: 3 }).map((_, index) => (
            <CarouselItem key={index}>
              <div
                className="relative w-full h-[50vh] bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://placehold.co/1600x900/${
                    index === 0 ? "333333" : "000000"
                  }/FFFFFF?text=SMP+IT+Insan+Taqwa')`,
                }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-60" />
                <div className="relative z-10 flex items-center justify-center h-full text-white">
                  <div className="container mx-auto px-4">
                    {/* --- Conditional Slide Content --- */}
                    {index === 0 ? (
                      // First slide: Welcome Message
                      <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                          Welcome to the new showcase site of Karya-karya SMP IT Insan Taqwa
                        </h1>
                        <p className="text-lg md:text-xl mb-8">
                          Explore the creative and innovative works of our students.
                        </p>
                        <Button size="lg">Explore Works</Button>
                      </div>
                    ) : (
                      // Other slides: Work Showcase
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
                        <div className="md:col-span-2 flex justify-center">
                          <Image
                            width={60}
                            height={90}
                            src="https://placehold.co/600x900"
                            alt="Work Cover"
                            className="rounded-lg shadow-2xl w-auto max-h-[40vh]"
                            unoptimized
                          />
                        </div>
                        <div className="md:col-span-3 text-center md:text-left">
                          <h1 className="text-3xl md:text-5xl font-bold mb-4">
                            The new work you have been waiting for
                          </h1>
                          <p className="text-md md:text-lg mb-8">
                            Discover the most exciting work of the year. A story
                            of adventure, mystery, and romance.
                          </p>
                          <Button size="lg">Buy Now</Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-2 py-4">
        {scrollSnaps.map((_, index) => (
          <DotButton
            key={index}
            onClick={() => onDotButtonClick(index)}
            className={`h-2 w-2 rounded-full ${
              index === selectedIndex ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}