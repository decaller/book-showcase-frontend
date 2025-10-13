// "use client";

import client, { STRAPI_URL } from "@/lib/strapi";
// import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IconDownload, IconShare, IconEye } from "@tabler/icons-react";
import { Separator } from "@/components/ui/separator";
import { CheckDownloadButton } from "@/components/check-download-button";

export default async function WorkDetailPage({ params }: { params: { slug: string } }) {

  const page = await client.collection('karya-karya').find({
    populate: ['CoverKarya','KaryaDigital','Foto'],
    filters: { slug: { $eq: params.slug } }
})
  console.log(page.data)

  // // State for counters to make them interactive
  // const [downloads, setDownloads] = useState(work.downloads);
  // const [shares, setShares] = useState(work.shares);

  // // State to hold the formatted numbers, preventing hydration mismatch
  // const [formattedDownloads, setFormattedDownloads] = useState(
  //   work.downloads.toString()
  // );
  // const [formattedShares, setFormattedShares] = useState(work.shares.toString());
  // const [formattedViews, setFormattedViews] = useState(work.views.toString());

  // // Format numbers on the client side after mounting to avoid hydration errors
  // useEffect(() => {
  //   setFormattedDownloads(downloads.toLocaleString());
  //   setFormattedShares(shares.toLocaleString());
  //   setFormattedViews(work.views.toLocaleString());
  // }, [downloads, shares, work.views]);

  // const handleDownload = () => {
  //   // In a real app, you would also trigger the file download here
  //   setDownloads(downloads + 1);
  // };

  // const handleShare = () => {
  //   // In a real app, you would open a share dialog here
  //   navigator.clipboard.writeText(window.location.href);
  //   alert("Link copied to clipboard!"); // Replace with a toast notification for better UX
  //   setShares(shares + 1);
  // };

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* Left Column: Work Cover */}
        <div className="md:col-span-1 flex justify-center">
          <Image
            width={600}
            height={900}
            src={work.image}
            alt={`Cover of ${work.title}`}
            className="rounded-lg shadow-2xl w-full max-w-xs md:max-w-full h-auto object-cover"
            unoptimized
          />
        </div>

        {/* Right Column: Work Details */}
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            {work.title}
          </h1>
          <p className="mt-2 text-xl text-muted-foreground">
            by {work.writer}
          </p>

          {/* Stats Counters */}
          {/* <div className="flex items-center gap-6 mt-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <IconDownload className="h-5 w-5" />
              <span>{formattedDownloads} Downloads</span>
            </div>
            <div className="flex items-center gap-2">
              <IconShare className="h-5 w-5" />
              <span>{formattedShares} Shares</span>
            </div>
            <div className="flex items-center gap-2">
              <IconEye className="h-5 w-5" />
              <span>{formattedViews} Views</span>
            </div>
          </div> */}

          <Separator className="my-8" />

          {/* Action Buttons */}
          {/* <CheckDownloadButton 
                                pageUrl={singlePageUrl}
                                fileUrl={karya.KaryaDigital?.url ? downloadUrl : null}
                                // fileName={karya.Nama}
                              /> */}

          {/* Synopsis */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold">Synopsis</h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              {work.synopsis}
            </p>
          </div>
        </div>
      </div>

      {/* Author Information Card */}
      <Card className="mt-16">
        <CardHeader>
          <CardTitle>About the Author</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            <div>
              <h3 className="text-lg font-semibold">{work.writer}</h3>
              <p className="text-muted-foreground">{work.writerBio}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

