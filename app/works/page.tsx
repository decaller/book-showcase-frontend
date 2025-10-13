import client, { STRAPI_URL } from "@/lib/strapi";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { CheckDownloadButton } from "@/components/check-download-button";

const realData = [
  {
    "Nama": "Buku Contoh",
    "TanggalPembuatan": "2025-09-01",
    "TipePembuat": "Siswa",
    "DeskripsiSingkat": "Matan Abu Syuja, yang juga dikenal dengan nama Al-Ghayah wa At-Taqrib atau Mukhtashar Abu Syuja, adalah sebuah kitab fikih ringkas yang menjadi salah satu rujukan utama bagi para penuntut ilmu dalam mazhab Syafi'i, terutama di kalangan pesantren di Indonesia.",
    "TipeKarya": "Buku",
    "CoverKarya": {
      "url": "/uploads/covermtn_aby_shjae_6899c9eaeb.png",
    }
  }
]

export default async function AllWorksPage() {

  const page = await client.collection('karya-karya').find({
    sort: 'TanggalPembuatan',
    populate: ['CoverKarya','KaryaDigital'], // populate media fields if needed
    fields: ['Nama', 'TanggalPembuatan','TipePembuat','DeskripsiSingkat','TipeKarya'], // only return the 'title' and 'image' fields
  })
  const data = page.data
  console.log(data)

  return (
    <div className="container mx-auto py-12 px-4 md:py-20">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          All Student Works
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Browse the complete collection of stories and projects from our
          talented students.
        </p>
      </div>

      {/* Works Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data && data.length > 0 ? (
          data.map((karya) => {
            // Construct the full URLs for the cover and the downloadable file
            const coverUrl = `${STRAPI_URL}${karya.CoverKarya?.url}`;
            console.log(coverUrl)

            return (
              <Card key={karya.id} className="overflow-hidden shadow-lg flex flex-col">
                {/* Image now uses data from Strapi */}
                {karya.CoverKarya?.url && (
                  <Image
                    width={400}
                    height={600}
                    src={coverUrl}
                    alt={`Cover of ${karya.Nama}`}
                    className="w-full h-auto object-cover -mt-7" // Removed the negative margin for better alignment
                  />
                )}
                {/* Content is wrapped in its own div with padding */}
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg">{karya.Nama}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    By: {karya.TipePembuat}
                  </p>
                  {/* Pass the download URL and file name to the button component */}
                  <div className="mt-auto">
                    <CheckDownloadButton/>
                  </div>
                </div>
              </Card>
            );
          })
        ) : (
          <p className="col-span-full text-center text-muted-foreground">
            No works found.
          </p>
        )}
      </div>
    </div>
  );
}

