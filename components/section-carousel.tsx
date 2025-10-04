"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DotButton, useDotButton } from "@/components/ui/dots";
import { Button } from "@/components/ui/button";
import { CheckDownloadButton } from "./check-download-button";

const books = [
  {
    title: "The Shadow of the Wind",
    writer: "Carlos Ruiz Zafón",
    image: "https://placehold.co/300x450/333/EFEFEF?text=Book+1",
    link: "#",
  },
  {
    title: "Circe",
    writer: "Madeline Miller",
    image: "https://placehold.co/300x450/333/EFEFEF?text=Book+2",
    link: "#",
  },
  {
    title: "Project Hail Mary",
    writer: "Andy Weir",
    image: "https://placehold.co/300x450/333/EFEFEF?text=Book+3",
    link: "#",
  },
  {
    title: "The Midnight Library",
    writer: "Matt Haig",
    image: "https://placehold.co/300x450/333/EFEFEF?text=Book+4",
    link: "#",
  },
  {
    title: "Klara and the Sun",
    writer: "Kazuo Ishiguro",
    image: "https://placehold.co/300x450/333/EFEFEF?text=Book+5",
    link: "#",
  },
  {
    title: "Anxious People",
    writer: "Fredrik Backman",
    image: "https://placehold.co/300x450/333/EFEFEF?text=Book+6",
    link: "#",
  },
];

export function SectionCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(api);

  return (
    <div className="px-4 lg:px-6">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-bold">Karya-karya</h2>
        <Button variant="outline">View All</Button>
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
        <CarouselContent>
          {books.map((book, index) => (
            <CarouselItem
              key={index}
              className="basis-full md:basis-1/2 lg:basis-1/3"
            >
              {/* The padding here provides horizontal spacing between cards */}
              <div className="p-2">
                {/*
          1. mt-12: Creates space above the card for the image to pop into.
          2. Gradient: bg-gradient-to-t from-primary/5 to-card adds the background.
          3. Shadow: shadow-lg gives the card itself a subtle shadow.
          NOTE: The "overflow-hidden" class has been removed to allow the image to display outside the card's bounds.
        */}
                <Card className="mt-12 bg-gradient-to-t from-primary/5 to-card shadow-lg">
                  {/*
            This container holds the image and text.
            1. -mt-12: This negative margin pulls the container UP, making it "pop out" of the top.
            2. p-4: Replaces the need for CardContent padding here.
          */}
                  <div className="flex items-start gap-4 -mt-20 p-4">
                    <Image
                      width={96}
                      height={144}
                      src={book.image}
                      alt={`Cover of ${book.title}`}
                      unoptimized
                      // 1. w-24: Sets a fixed width.
                      // 2. filter drop-shadow-lg: Adds the realistic shadow directly to the book image.
                      className="w-24 h-auto rounded-md object-cover filter drop-shadow-lg flex-shrink-0"
                    />
                    <div className="pt-12 mt-5">
                      {" "}
                      {/* Adds padding to align text nicely within the card */}
                      <h3 className="font-bold text-md">{book.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {book.writer}
                      </p>
                    </div>
                  </div>

                  {/* This container holds the button, with its own padding */}
                  <div className="p-4 pt-0">
                    <CheckDownloadButton/>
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
            className={`h-2 w-2 rounded-full ${
              index === selectedIndex ? "bg-primary" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
