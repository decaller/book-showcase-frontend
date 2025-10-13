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


export function HeroCarousel({karyaCarousel,welcomeHero}) {
  const [api, setApi] = React.useState<CarouselApi>();
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(api);

  //karyaCarousel
//   [
//   {
//     "id": 4,
//     "documentId": "vgxniw4ygpe9tqdeh9mbdlx2",
//     "slug": "buku_contoh",
//     "Nama": "Buku Contoh",
//     "DeskripsiSingkat": "Matan Abu Syuja, yang juga dikenal dengan nama Al-Ghayah wa At-Taqrib atau Mukhtashar Abu Syuja, adalah sebuah kitab fikih ringkas yang menjadi salah satu rujukan utama bagi para penuntut ilmu dalam mazhab Syafi'i, terutama di kalangan pesantren di Indonesia.",
//     "CoverKarya": {
//       "id": 16,
//       "documentId": "ximao470bukjcy3b2ak22rw8",
//       "name": "coverمتن أبي شجاع.png",
//       "alternativeText": null,
//       "caption": null,
//       "width": 695,
//       "height": 900,
//       "formats": {
//         "small": {
//           "ext": ".png",
//           "url": "/uploads/small_covermtn_aby_shjae_578c76e96e.png",
//           "hash": "small_covermtn_aby_shjae_578c76e96e",
//           "mime": "image/png",
//           "name": "small_coverمتن أبي شجاع.png",
//           "path": null,
//           "size": 441.59,
//           "width": 386,
//           "height": 500,
//           "sizeInBytes": 441593
//         },
//         "medium": {
//           "ext": ".png",
//           "url": "/uploads/medium_covermtn_aby_shjae_578c76e96e.png",
//           "hash": "medium_covermtn_aby_shjae_578c76e96e",
//           "mime": "image/png",
//           "name": "medium_coverمتن أبي شجاع.png",
//           "path": null,
//           "size": 979.36,
//           "width": 579,
//           "height": 750,
//           "sizeInBytes": 979363
//         },
//         "thumbnail": {
//           "ext": ".png",
//           "url": "/uploads/thumbnail_covermtn_aby_shjae_578c76e96e.png",
//           "hash": "thumbnail_covermtn_aby_shjae_578c76e96e",
//           "mime": "image/png",
//           "name": "thumbnail_coverمتن أبي شجاع.png",
//           "path": null,
//           "size": 43.7,
//           "width": 120,
//           "height": 156,
//           "sizeInBytes": 43699
//         }
//       },
//       "hash": "covermtn_aby_shjae_578c76e96e",
//       "ext": ".png",
//       "mime": "image/png",
//       "size": 474.5,
//       "url": "/uploads/covermtn_aby_shjae_578c76e96e.png",
//       "previewUrl": null,
//       "provider": "local",
//       "provider_metadata": null,
//       "createdAt": "2025-10-13T02:57:37.441Z",
//       "updatedAt": "2025-10-13T02:57:37.441Z",
//       "publishedAt": "2025-10-13T02:57:37.441Z"
//     },
//     "KaryaDigital": {
//       "id": 15,
//       "documentId": "x9fsik0jm7np38qvij3rvx4z",
//       "name": "متن أبي شجاع.pdf",
//       "alternativeText": null,
//       "caption": null,
//       "width": null,
//       "height": null,
//       "formats": null,
//       "hash": "mtn_aby_shjae_558172e95e",
//       "ext": ".pdf",
//       "mime": "application/pdf",
//       "size": 2649.3,
//       "url": "/uploads/mtn_aby_shjae_558172e95e.pdf",
//       "previewUrl": null,
//       "provider": "local",
//       "provider_metadata": null,
//       "createdAt": "2025-10-13T02:57:08.125Z",
//       "updatedAt": "2025-10-13T02:57:08.125Z",
//       "publishedAt": "2025-10-13T02:57:08.126Z"
//     },
//     "GambarBackdrop": {
//       "id": 18,
//       "documentId": "yx9t1bad5mb9g3nn030s77r5",
//       "name": "لاشؤنقمتن أبي شجاعcover.jpg",
//       "alternativeText": null,
//       "caption": null,
//       "width": 1275,
//       "height": 1650,
//       "formats": {
//         "large": {
//           "ext": ".jpg",
//           "url": "/uploads/large_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//           "hash": "large_lashwnqmtn_aby_shjaecover_41af777aca",
//           "mime": "image/jpeg",
//           "name": "large_لاشؤنقمتن أبي شجاعcover.jpg",
//           "path": null,
//           "size": 85.35,
//           "width": 773,
//           "height": 1000,
//           "sizeInBytes": 85352
//         },
//         "small": {
//           "ext": ".jpg",
//           "url": "/uploads/small_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//           "hash": "small_lashwnqmtn_aby_shjaecover_41af777aca",
//           "mime": "image/jpeg",
//           "name": "small_لاشؤنقمتن أبي شجاعcover.jpg",
//           "path": null,
//           "size": 27.82,
//           "width": 386,
//           "height": 500,
//           "sizeInBytes": 27822
//         },
//         "medium": {
//           "ext": ".jpg",
//           "url": "/uploads/medium_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//           "hash": "medium_lashwnqmtn_aby_shjaecover_41af777aca",
//           "mime": "image/jpeg",
//           "name": "medium_لاشؤنقمتن أبي شجاعcover.jpg",
//           "path": null,
//           "size": 54.17,
//           "width": 580,
//           "height": 750,
//           "sizeInBytes": 54172
//         },
//         "thumbnail": {
//           "ext": ".jpg",
//           "url": "/uploads/thumbnail_lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//           "hash": "thumbnail_lashwnqmtn_aby_shjaecover_41af777aca",
//           "mime": "image/jpeg",
//           "name": "thumbnail_لاشؤنقمتن أبي شجاعcover.jpg",
//           "path": null,
//           "size": 3.31,
//           "width": 120,
//           "height": 156,
//           "sizeInBytes": 3310
//         }
//       },
//       "hash": "lashwnqmtn_aby_shjaecover_41af777aca",
//       "ext": ".jpg",
//       "mime": "image/jpeg",
//       "size": 181.77,
//       "url": "/uploads/lashwnqmtn_aby_shjaecover_41af777aca.jpg",
//       "previewUrl": null,
//       "provider": "local",
//       "provider_metadata": null,
//       "createdAt": "2025-10-13T03:00:01.576Z",
//       "updatedAt": "2025-10-13T03:01:34.877Z",
//       "publishedAt": "2025-10-13T03:00:01.576Z"
//     }
//   }
// ]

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
                          {welcomeHero.KalimatHero}
                        </h1>
                        <p className="text-lg md:text-xl mb-8">
                          {welcomeHero.DeskripsiHero}
                        </p>
                        <Button size="lg">
                          <Link href="/works">Lihat Seluruh Karya</Link></Button>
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
                                              {/* <CheckDownloadButton/> */}
                          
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