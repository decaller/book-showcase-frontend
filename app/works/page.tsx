import client, { STRAPI_URL } from "@/lib/strapi";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"; 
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
    fields: ['slug','Nama', 'Pembuat','TanggalPembuatan','TipePembuat','DeskripsiSingkat','TipeKarya'], // only return the 'title' and 'image' fields
  })
  const data = page.data
  console.log(data)

  const nav = await client.single('karya-nav').find()
  console.log(nav)

  return (
    <div className="container mx-auto py-12 px-4 md:py-20">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          {nav.data.JudulKarya}
        </h1>
      </div>

      {/* Works Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data && data.length > 0 ? (
          data.map((karya) => {
            // Construct the full URLs for the cover and the downloadable file
            const coverUrl = `${STRAPI_URL}${karya.CoverKarya?.url}`;
            const singlePageUrl = `/works/${karya.slug}`;
            const downloadUrl = `${STRAPI_URL}${karya.KaryaDigital?.url}`;

            return (
              <Card key={karya.id} className="overflow-hidden shadow-lg flex flex-col group">
                {/* --- ENHANCEMENT: Image container with relative positioning for the badge --- */}
                <div className="relative">
                  {karya.CoverKarya?.url && (
                    <Image
                      width={400}
                      height={600}
                      src={coverUrl}
                      alt={`Cover of ${karya.Nama}`}
                      className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105 -mt-6"
                    />
                  )}
                  
                </div>
                
                <div className="p-4 pt-0 flex flex-col flex-grow">
                  {/* --- NEW ELEMENT: TipeKarya & TipePembuat as a Badge --- */}
                  {karya.TipeKarya && (
                    <div className="-ml-1 flex flex-wrap gap-1 mb-3">
                      {karya.TipePembuat && (
                        <Badge variant="secondary">{karya.TipePembuat}</Badge>
                      )}
                      {karya.TipeKarya && (
                        <Badge variant="secondary">{karya.TipeKarya}</Badge>
                      )}
                    </div>
                  )}
                  <h3 className="font-bold text-lg mb-2">{karya.Nama}</h3>
                  
                  {/* --- NEW ELEMENT: Date and Author metadata --- */}
                  <div className="text-xs text-muted-foreground mb-3 space-x-2">
                    <span>By {karya.Pembuat}</span>
                    <span>•</span>
                    <span>{karya.TanggalPembuatan}</span>
                  </div>

                  {/* --- NEW ELEMENT: Truncated Short Description --- */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-5 flex-grow">
                    {karya.DeskripsiSingkat}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-gray-200">
                    {/* --- ENHANCEMENT: Pass required data to the download button --- */}
                    <CheckDownloadButton 
                      pageUrl={singlePageUrl}
                      fileUrl={karya.KaryaDigital?.url ? downloadUrl : null}
                      // fileName={karya.Nama}
                    />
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

