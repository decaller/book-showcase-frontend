import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { CheckDownloadButton } from "./check-download-button";

// --- TYPE DEFINITIONS ---

interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
}

interface TestimonialKarya {
  id: number;
  Nama: string;
  slug: string;
  CoverKarya: StrapiMedia;
  KaryaDigital?: StrapiMedia;
}

interface TestimonialItem {
  id: number;
  NamaPemberiTestimoni: string;
  PosisiPemberiTestimoni: string;
  KalimatTestimoni: string;
  karya: TestimonialKarya;
}

interface SectionCardsProps {
  testimoni: TestimonialItem[];
}

// --- COMPONENT ---

export function SectionCards({ testimoni }: SectionCardsProps) {
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://127.0.0.1:1337";

  // Guard clause to prevent errors if data is not yet available
  if (!testimoni || testimoni.length === 0) {
    return null;
  }

  return (
    <section className="py-12 px-4 lg:px-6">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold">Testimonials</h2>
        {/* Make the button a link to a relevant page */}
        <Button variant="outline" asChild>
          <Link href="/testimonials">Lihat Semua</Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* ✅ Map over the dynamic "testimoni" prop */}
        {testimoni.map((item) => (
          <Card
            key={item.id}
            className="flex flex-col bg-gradient-to-t from-primary/5 to-card shadow-lg"
          >
            <CardContent className="p-6">
              <p className="italic text-lg md:text-2lg font-semibold">
                {/* ✅ Use the dynamic testimony text */}
                &quot;{item.KalimatTestimoni}&quot;
              </p>
              <div className="flex w-full items-center gap-4 pt-4">
                <div>
                  {/* ✅ Use the dynamic testifier's name */}
                  <p className="font-semibold">{item.NamaPemberiTestimoni}</p>
                  {/* ✅ Use the dynamic testifier's position */}
                  <p className="text-sm text-muted-foreground">
                    {item.PosisiPemberiTestimoni}
                  </p>
                </div>
              </div>
            </CardContent>

            <CardFooter className="mt-auto flex flex-col items-start gap-4 p-6 border-t">
              <div className="flex w-full items-start gap-4">
                <Image
                  width={60}
                  height={90}
                  // ✅ Use the dynamic work image URL
                  src={`${STRAPI_URL}${item.karya.CoverKarya.url}`}
                  // ✅ Use the dynamic work title for alt text
                  alt={`Cover of ${item.karya.Nama}`}
                  className="rounded-md object-cover"
                  unoptimized
                />
                <div className="flex flex-col items-start gap-2">
                  {/* ✅ Use the dynamic work title */}
                  <h3 className="font-bold text-lg">{item.karya.Nama}</h3>
                  {/* ✅ Use dynamic data for the download button */}
                  <CheckDownloadButton
                    pageUrl={`/works/${item.karya.slug}`}
                    fileUrl={
                      item.karya.KaryaDigital?.url
                        ? `${STRAPI_URL}${item.karya.KaryaDigital.url}`
                        : null
                    }
                  />
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}