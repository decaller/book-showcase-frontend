import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { CheckDownloadButton } from "@/components/check-download-button";
import client, { STRAPI_URL } from "@/lib/strapi";

export default async function AllTestimonialsPage() {
  const page = await client.collection("testimoni-testimoni").find({
    populate: {
      karya: {
        populate: ["CoverKarya", "KaryaDigital"],
      },
    },
  });
  const data = page.data;
  const nav = await client.single("karya-nav").find();

  return (
    <div className="container mx-auto py-12 px-4 md:py-20">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          {nav.data.JudulTestimoni}
        </h1>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((testimonial, index) => {
          const singlePageUrl = `/works/${testimonial.karya.slug}`;
          const downloadUrl = `${STRAPI_URL}${testimonial.karya.KaryaDigital?.url}`;
          return (
            <Card
              key={index}
              className="flex flex-col bg-gradient-to-t from-primary/5 to-card shadow-lg"
            >
              <CardHeader className="p-6">
                <p className="italic text-lg font-medium">
                  &quot;{testimonial.KalimatTestimoni}&quot;
                </p>
              </CardHeader>
              <CardContent className="flex-grow p-6 pt-0">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold">
                      {testimonial.NamaPemberiTestimoni}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.PosisiPemberiTestimoni}
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-4 border-t bg-background/50">
                <div className="flex w-full items-center gap-4">
                  <Image
                    width={50}
                    height={75}
                    src={`${STRAPI_URL}${testimonial.karya.CoverKarya.url}`}
                    alt={`Cover of ${testimonial.karya.Nama}`}
                    className="rounded-md object-cover"
                    unoptimized
                  />
                  <div className="flex flex-col items-start gap-1">
                    <h3 className="font-bold text-base">
                      {testimonial.karya.Nama}
                    </h3>
                    <CheckDownloadButton
                      pageUrl={singlePageUrl}
                      fileUrl={testimonial.karya.KaryaDigital?.url ? downloadUrl : null}
                      // fileName={karya.Nama}
                    />
                  </div>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
