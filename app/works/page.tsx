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

// Placeholder data for works
const works = [
  {
    title: "Echoes of the Past",
    writer: "Andi Pratama",
    image:
      "https://placehold.co/400x600/6366f1/FFFFFF?text=Echoes+of+the+Past",
    link: "#",
  },
  {
    title: "Cybernetic Dreams",
    writer: "Citra Kirana",
    image:
      "https://placehold.co/400x600/ec4899/FFFFFF?text=Cybernetic+Dreams",
    link: "#",
  },
  {
    title: "Jungle Whispers",
    writer: "Bayu Aji",
    image:
      "https://placehold.co/400x600/22c55e/FFFFFF?text=Jungle+Whispers",
    link: "#",
  },
  {
    title: "The Last Archipelago",
    writer: "Rina Amelia",
    image:
      "https://placehold.co/400x600/f97316/FFFFFF?text=The+Last+Archipelago",
    link: "#",
  },
  {
    title: "Secrets of the Silk Road",
    writer: "Farhan Ghifari",
    image:
      "https://placehold.co/400x600/14b8a6/FFFFFF?text=Secrets+of+the+Silk+Road",
    link: "#",
  },
  {
    title: "City of a Thousand Lights",
    writer: "Nadia Santika",
    image:
      "https://placehold.co/400x600/f59e0b/FFFFFF?text=City+of+Lights",
    link: "#",
  },
];

export default function AllWorksPage() {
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
        {works.map((work, index) => (
          <Card key={index} className="overflow-hidden shadow-lg flex flex-col">
            {/* Image is now a direct child, extending to the top */}
            <Image
              width={400}
              height={600}
              src={work.image}
              alt={`Cover of ${work.title}`}
              className="w-full h-auto object-cover -mt-10"
              unoptimized
            />
            {/* Content is wrapped in its own div with padding */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-bold text-lg">{work.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {work.writer}
              </p>
              <CheckDownloadButton/>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

