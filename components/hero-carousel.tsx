"use client";
import Link from "next/link";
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
import { CheckDownloadButton } from "@/components/check-download-button";

// --- TYPE DEFINITIONS ---

interface ImageFormat {
  url: string;
  width: number;
  height: number;
}

interface ImageFormats {
  large: ImageFormat;
  small: ImageFormat;
  medium: ImageFormat;
  thumbnail: ImageFormat;
}

interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
  formats?: ImageFormats;
}

interface KaryaCarouselItem {
  id: number;
  slug: string;
  Nama: string;
  DeskripsiSingkat: string;
  CoverKarya: StrapiMedia;
  GambarBackdrop: StrapiMedia;
  KaryaDigital?: StrapiMedia; 
}

interface WelcomeHero {
  id: number;
  KalimatHero: string;
  DeskripsiHero: string;
}

interface HeroCarouselProps {
  karyaCarousel: KaryaCarouselItem[];
  welcomeHero: WelcomeHero;
}

// --- COMPONENT ---

export function HeroCarousel({ karyaCarousel, welcomeHero }: HeroCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(api);
  const STRAPI_URL =
    process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://127.0.0.1:1337";

  if (!karyaCarousel || !welcomeHero) {
    return null;
  }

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
          {Array.from({ length: 1 + karyaCarousel.length }).map((_, index) => {
            const karyaItem = index > 0 ? karyaCarousel[index - 1] : null;

            return (
              <CarouselItem key={index}>
                <div
                  className="relative w-full h-[60vh] md:h-[70vh] bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${
                      index === 0
                        ? "https://placehold.co/1600x900/000000/FFFFFF?text=Selamat+Datang"
                        // Add a check to ensure karyaItem and its properties exist before accessing them
                        : karyaItem?.GambarBackdrop?.formats?.large?.url
                        ? `${STRAPI_URL}${karyaItem.GambarBackdrop.formats.large.url}`
                        : "https://placehold.co/1600x900/CCCCCC/FFFFFF?text=Image+Not+Found"
                    }')`,
                  }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-60" />
                  <div className="relative z-10 flex items-center justify-center h-full text-white">
                    <div className="container mx-auto px-4">
                      {index === 0 ? (
                        <div className="text-center">
                          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                            {welcomeHero.KalimatHero}
                          </h1>
                          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
                            {welcomeHero.DeskripsiHero}
                          </p>
                          <Button size="lg" asChild>
                            <Link href="/karya">Lihat Seluruh Karya</Link>
                          </Button>
                        </div>
                      ) : (
                        karyaItem && (
                          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
                            <div className="md:col-span-2 flex justify-center">
                              <Image
                                width={300}
                                height={450}
                                src={`${STRAPI_URL}${karyaItem.CoverKarya.url}`}
                                alt={`Cover for ${karyaItem.Nama}`}
                                className="rounded-lg shadow-2xl w-auto max-h-[45vh]"
                                unoptimized
                              />
                            </div>
                            <div className="md:col-span-3 text-center md:text-left">
                              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                                {karyaItem.Nama}
                              </h1>
                              <p className="text-md md:text-lg mb-8 line-clamp-3">
                                {karyaItem.DeskripsiSingkat}
                              </p>
                              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <CheckDownloadButton
                                  pageUrl={`/works/${karyaItem.slug}`}
                                  fileUrl={
                                    karyaItem.KaryaDigital?.url
                                      ? `${STRAPI_URL}${karyaItem.KaryaDigital.url}`
                                      : null
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-2 py-4">
        {scrollSnaps.map((_, index) => (
          <DotButton
            key={index}
            onClick={() => onDotButtonClick(index)}
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              index === selectedIndex ? "bg-white scale-125" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}