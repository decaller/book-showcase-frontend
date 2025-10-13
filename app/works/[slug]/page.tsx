// page.tsx

import client, { STRAPI_URL } from "@/lib/strapi";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { IconDownload } from "@tabler/icons-react";
import { ShareButton } from "@/components/share-button";

// Type definition for a single photo in the gallery
type Photo = {
  id: number;
  url: string;
  alternativeText: string | null;
};

// Type definition for a media file (like the cover image or digital file)
type MediaFile = {
  url: string;
};

// Type definition for the main 'karya' object
type Karya = {
  Nama: string;
  Pembuat: string;
  DeskripsiLengkap: string;
  DeskripsiSingkat: string;
  CoverKarya: MediaFile | null;
  KaryaDigital: MediaFile | null;
  Foto: Photo[];
};


// This is a Server Component, so it can be async.
export default async function WorkDetailPage({ params }: { params: { slug: string } }) {
  // Destructure slug from params, awaiting it as required by the error
  const { slug } = await params;

  // 1. Fetch the data from your collection using the slug variable
  const response = await client.collection('karya-karya').find({
    populate: ['CoverKarya', 'KaryaDigital', 'Foto'],
    filters: { slug: { $eq: slug } }
  });

  // 2. Add a check in case no work is found for the given slug
  if (!response.data || response.data.length === 0) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-2xl font-bold">Karya Tidak Ditemukan</h1>
        <p>Maaf, kami tidak dapat menemukan karya yang Anda cari.</p>
      </div>
    );
  }

  // 3. Extract and cast the single work object to the correct type
  const karya = response.data[0] as unknown as Karya;

  // 4. Create the full URL for the cover image
  const coverImageUrl = karya.CoverKarya?.url
    ? `${STRAPI_URL}${karya.CoverKarya.url}`
    : "https://placehold.co/600x900/6366f1/FFFFFF?text=No+Image"; // Fallback

  // 5. Create the full URL for the downloadable file
  const downloadUrl = karya.KaryaDigital?.url
    ? `${STRAPI_URL}${karya.KaryaDigital.url}`
    : null;

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* Left Column: Work Cover */}
        <div className="md:col-span-1 flex justify-center">
          <Image
            width={600}
            height={900}
            src={coverImageUrl}
            alt={`Cover of ${karya.Nama}`}
            className="rounded-lg shadow-2xl w-full max-w-xs md:max-w-full h-auto object-cover"
          />
        </div>

        {/* Right Column: Work Details */}
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            {karya.Nama}
          </h1>
          <p className="mt-2 text-xl text-muted-foreground">
            Oleh {karya.Pembuat}
          </p>

          <Separator className="my-8" />

          {/* Action Buttons Section */}
          <div className="flex items-center gap-4">
            {downloadUrl ? (
                <Button asChild size="lg">
                    <a href={downloadUrl} download>
                    <IconDownload className="mr-2 h-5 w-5" />
                    Unduh Karya
                    </a>
                </Button>
            ) : (
                <Button size="lg" disabled>
                    <IconDownload className="mr-2 h-5 w-5" />
                    Unduh Tidak Tersedia
                </Button>
            )}
            <ShareButton title={karya.Nama}/>
          </div>

          {/* Synopsis */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold">Deskripsi</h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed whitespace-pre-line">
              {karya.DeskripsiLengkap}
            </p>
          </div>
        </div>
      </div>

      {/* Author Information Card */}
      <Card className="mt-16">
        <CardHeader>
          <CardTitle>Tentang Pembuat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            <div>
              <h3 className="text-lg font-semibold">{karya.Pembuat}</h3>
              <p className="text-muted-foreground">
                {karya.DeskripsiSingkat}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bonus: Displaying the Photo Gallery */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Galeri Foto</h2>
        {karya.Foto && karya.Foto.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {karya.Foto.map((photo) => (
              <div key={photo.id} className="relative aspect-square">
                <Image
                  src={`${STRAPI_URL}${photo.url}`}
                  alt={photo.alternativeText || `Gallery image for ${karya.Nama}`}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Tidak ada foto tersedia.</p>
        )}
      </div>

    </div>
  );
}

