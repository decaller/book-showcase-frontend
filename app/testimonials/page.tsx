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

// Placeholder data for testimonials
const testimonials = [
  {
    name: "Andi Pratama",
    position: "Class IX Student",
    testimony:
      "This project taught me so much about storytelling. I'm proud of what our team accomplished.",
    workTitle: "Echoes of the Past",
    workImage:
      "https://placehold.co/400x600/6366f1/FFFFFF?text=Echoes+of+the+Past",
    image: "https://github.com/shadcn.png",
    workLink: "#",
  },
  {
    name: "Citra Kirana",
    position: "Class VIII Student",
    testimony:
      "Working on 'Cybernetic Dreams' was a challenging yet incredibly rewarding experience. It pushed my creative limits.",
    workTitle: "Cybernetic Dreams",
    workImage:
      "https://placehold.co/400x600/ec4899/FFFFFF?text=Cybernetic+Dreams",
    image: "https://github.com/shadcn.png",
    workLink: "#",
  },
  {
    name: "Bayu Aji",
    position: "Class IX Student",
    testimony:
      "I never thought I could write a story like this. The guidance from our teachers was invaluable.",
    workTitle: "Jungle Whispers",
    workImage:
      "https://placehold.co/400x600/22c55e/FFFFFF?text=Jungle+Whispers",
    image: "https://github.com/shadcn.png",
    workLink: "#",
  },
  {
    name: "Rina Amelia",
    position: "Class VII Student",
    testimony:
      "Collaborating with my friends on 'The Last Archipelago' was the best part. We learned to combine our ideas.",
    workTitle: "The Last Archipelago",
    workImage:
      "https://placehold.co/400x600/f97316/FFFFFF?text=The+Last+Archipelago",
    image: "https://github.com/shadcn.png",
    workLink: "#",
  },
  {
    name: "Farhan Ghifari",
    position: "Class VIII Student",
    testimony:
      "Researching for 'Secrets of the Silk Road' felt like a real adventure into history. It was fascinating.",
    workTitle: "Secrets of the Silk Road",
    workImage:
      "https://placehold.co/400x600/14b8a6/FFFFFF?text=Secrets+of+the+Silk+Road",
    image: "https://github.com/shadcn.png",
    workLink: "#",
  },
  {
    name: "Nadia Santika",
    position: "Class IX Student",
    testimony:
      "This platform gives our hard work a real voice. It's amazing to see our stories published and shared.",
    workTitle: "City of a Thousand Lights",
    workImage:
      "https://placehold.co/400x600/f59e0b/FFFFFF?text=City+of+Lights",
    image: "https://github.com/shadcn.png",
    workLink: "#",
  },
];

export default function AllTestimonialsPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:py-20">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Student Testimonials
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Hear what our students have to say about their creative journey.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card
            key={index}
            className="flex flex-col bg-gradient-to-t from-primary/5 to-card shadow-lg"
          >
            <CardHeader className="p-6">
              <p className="italic text-lg font-medium">
                &quot;{testimonial.testimony}&quot;
              </p>
            </CardHeader>
            <CardContent className="flex-grow p-6 pt-0">
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-4 border-t bg-background/50">
              <div className="flex w-full items-center gap-4">
                <Image
                  width={50}
                  height={75}
                  src={testimonial.workImage}
                  alt={`Cover of ${testimonial.workTitle}`}
                  className="rounded-md object-cover"
                  unoptimized
                />
                <div className="flex flex-col items-start gap-1">
                  <h3 className="font-bold text-base">
                    {testimonial.workTitle}
                  </h3>
                  <CheckDownloadButton/>
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

