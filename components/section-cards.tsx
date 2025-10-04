import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  // CardHeader,
  // CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { CheckDownloadButton } from "./check-download-button";
const testimonials = [
  {
    name: "John Doe",
    position: "CEO, Bookworms Inc.",
    testimony:
      "An absolute masterpiece! This book kept me on the edge of my seat from beginning to end.",
    image: "https://placehold.co/100x100/EFEFEF/333?text=JD",
    bookLink: "#",
    bookTitle: "The Midnight Star",
    bookImage: "https://placehold.co/300x450/333/EFEFEF?text=Book+Cover",
  },
  {
    name: "Jane Smith",
    position: "Literary Critic, The Daily Review",
    testimony:
      "A beautifully written story with compelling characters and a plot that will leave you breathless.",
    image: "https://placehold.co/100x100/EFEFEF/333?text=JS",
    bookLink: "#",
    bookTitle: "Echoes of Eternity",
    bookImage: "https://placehold.co/300x450/333/EFEFEF?text=Book+Cover",
  },
  {
    name: "Peter Jones",
    position: "Best-selling Author",
    testimony:
      "The author has a true gift for storytelling. This book is a testament to their talent.",
    image: "https://placehold.co/100x100/EFEFEF/333?text=PJ",
    bookLink: "#",
    bookTitle: "Whispers in the Wind",
    bookImage: "https://placehold.co/300x450/333/EFEFEF?text=Book+Cover",
  },
  {
    name: "Mary Williams",
    position: "Avid Reader",
    testimony:
      "I laughed, I cried, and I couldn't put it down. This is one of those books that will stay with you.",
    image: "https://placehold.co/100x100/EFEFEF/333?text=MW",
    bookLink: "#",
    bookTitle: "The Last Horizon",
    bookImage: "https://placehold.co/300x450/333/EFEFEF?text=Book+Cover",
  },
];

export function SectionCards() {
  return (
    <section className="py-12 px-4 lg:px-6">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-bold">Testimonials</h2>
        <Button variant="outline">View All</Button>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          // The main card container is now a standard flex column
          <Card
            key={index}
            className="flex flex-col bg-gradient-to-t from-primary/5 to-card shadow-lg"
          >
            {/* 1. Testimonial is now the first item, inside CardContent */}
            <CardContent className="p-6">
              <p className="italic text-2xl font-semibold">
                &quot;{testimonial.testimony}&quot;
              </p>
              {/* Testimoner Info */}
              <div className="flex w-full items-center gap-4 pt-4">
                {" "}
                {/* Added top padding */}
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </CardContent>

            {/* 2. The rest of the content is grouped in the CardFooter */}
            {/* "mt-auto" pushes this entire block to the bottom of the card */}
            <CardFooter className="mt-auto flex flex-col items-start gap-4 p-6 border-t">
              {/* Book Details (Image + Title) */}
              <div className="flex w-full items-start gap-4">
                <Image
                  width={60}
                  height={90}
                  src={testimonial.bookImage}
                  alt={`Cover of ${testimonial.bookTitle}`}
                  className="rounded-md object-cover"
                  unoptimized
                />
                {/* This new div stacks the title and button vertically */}
                <div className="flex flex-col items-start gap-2">
                  <h3 className="font-bold text-lg">{testimonial.bookTitle}</h3>
                  {/* Download Button is now under the title */}
                  <CheckDownloadButton />
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
