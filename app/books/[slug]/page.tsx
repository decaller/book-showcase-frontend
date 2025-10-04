"use client";

import { useEffect, useState } from "react";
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

// Placeholder data for a single book - in a real app, you'd fetch this based on the [slug]
const book = {
  title: "Echoes of the Past",
  writer: "Andi Pratama",
  image: "https://placehold.co/600x900/6366f1/FFFFFF?text=Echoes+of+the+Past",
  synopsis:
    "In a world where memories can be relived, a young historian stumbles upon a forgotten echo that threatens to unravel the fabric of reality. He must navigate a labyrinth of phantom timelines and confront the ghosts of his own past to prevent a catastrophic future. 'Echoes of the Past' is a thrilling journey through time, identity, and the choices that define us.",
  downloads: 1254,
  shares: 312,
  views: 8430,
  writerImage: "https://github.com/shadcn.png",
  writerBio:
    "Andi Pratama is a talented young author from Class IX at SMP IT Insan Taqwa. With a passion for science fiction and history, Andi crafts stories that are both thought-provoking and deeply human.",
};

export default function BookDetailPage({ params }: { params: { slug: string } }) {
  // State for counters to make them interactive
  const [downloads, setDownloads] = useState(book.downloads);
  const [shares, setShares] = useState(book.shares);

  // State to hold the formatted numbers, preventing hydration mismatch
  const [formattedDownloads, setFormattedDownloads] = useState(
    book.downloads.toString()
  );
  const [formattedShares, setFormattedShares] = useState(book.shares.toString());
  const [formattedViews, setFormattedViews] = useState(book.views.toString());

  // Format numbers on the client side after mounting to avoid hydration errors
  useEffect(() => {
    setFormattedDownloads(downloads.toLocaleString());
    setFormattedShares(shares.toLocaleString());
    setFormattedViews(book.views.toLocaleString());
  }, [downloads, shares, book.views]);

  const handleDownload = () => {
    // In a real app, you would also trigger the file download here
    setDownloads(downloads + 1);
  };

  const handleShare = () => {
    // In a real app, you would open a share dialog here
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!"); // Replace with a toast notification for better UX
    setShares(shares + 1);
  };

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* Left Column: Book Cover */}
        <div className="md:col-span-1 flex justify-center">
          <Image
            width={600}
            height={900}
            src={book.image}
            alt={`Cover of ${book.title}`}
            className="rounded-lg shadow-2xl w-full max-w-xs md:max-w-full h-auto object-cover"
            unoptimized
          />
        </div>

        {/* Right Column: Book Details */}
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            {book.title}
          </h1>
          <p className="mt-2 text-xl text-muted-foreground">
            by {book.writer}
          </p>

          {/* Stats Counters */}
          <div className="flex items-center gap-6 mt-6 text-sm text-muted-foreground">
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
          </div>

          <Separator className="my-8" />

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Button size="lg" onClick={handleDownload}>
              <IconDownload className="mr-2 h-5 w-5" />
              Download
            </Button>
            <Button size="lg" variant="outline" onClick={handleShare}>
              <IconShare className="mr-2 h-5 w-5" />
              Share
            </Button>
          </div>

          {/* Synopsis */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold">Synopsis</h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              {book.synopsis}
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
              <h3 className="text-lg font-semibold">{book.writer}</h3>
              <p className="text-muted-foreground">{book.writerBio}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

