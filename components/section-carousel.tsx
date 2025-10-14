"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DotButton, useDotButton } from "@/components/ui/dots";
import { Button } from "@/components/ui/button";
import { CheckDownloadButton } from "./check-download-button";

// --- TYPE DEFINITIONS ---

interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
}

interface KaryaCarouselItem {
  id: number;
  slug: string;
  Nama: string;
  DeskripsiSingkat: string;
  CoverKarya: StrapiMedia;
  KaryaDigital?: StrapiMedia;
}

interface SectionCarouselProps {
  karyaCarousel: KaryaCarouselItem[];
}

// --- COMPONENT ---

export function SectionCarousel({ karyaCarousel }: SectionCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(api);
  const STRAPI_URL =
    process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://127.0.0.1:1337";
  
  // Return null or a placeholder if there's no data to display
  if (!karyaCarousel || karyaCarousel.length === 0) {
    return null;
  }

  return (
    <div className="px-4 lg:px-6">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold">Karya-karya</h2>
        <Button variant="outline" asChild>
           <Link href="/works">Lihat Semua</Link>
        </Button>
      </div>
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {/* ✅ Map over your dynamic karyaCarousel data */}
          {karyaCarousel.map((karya) => (
            <CarouselItem
              key={karya.id}
              className="basis-full md:basis-1/2 lg:basis-1/3 pl-4"
            >
              <div className="p-2">
                <Card className="mt-12 bg-gradient-to-t from-primary/5 to-card shadow-lg">
                  <div className="flex items-start gap-4 -mt-20 p-4">
                    <Image
                      width={96}
                      height={144}
                      // ✅ Use the dynamic image URL
                      src={`${STRAPI_URL}${karya.CoverKarya.url}`}
                      // ✅ Use the dynamic title for alt text
                      alt={`Cover of ${karya.Nama}`}
                      unoptimized
                      className="w-24 h-auto rounded-md object-cover filter drop-shadow-lg flex-shrink-0"
                    />
                    <div className="pt-12">
                      {/* ✅ Use the dynamic title */}
                      <h3 className="font-bold text-2xl line-clamp-2">{karya.Nama}</h3>
                      {/* ✅ Use the short description */}
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-3">
                        {karya.DeskripsiSingkat}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    {/* ✅ Re-enable and adapt the download button */}
                    <CheckDownloadButton
                      pageUrl={`/works/${karya.slug}`}
                      fileUrl={
                        karya.KaryaDigital?.url
                          ? `${STRAPI_URL}${karya.KaryaDigital.url}`
                          : null
                      }
                    />
                  </div>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="flex justify-center gap-2 py-4">
        {scrollSnaps.map((_, index) => (
          <DotButton
            key={index}
            onClick={() => onDotButtonClick(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === selectedIndex ? "bg-primary w-4" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}