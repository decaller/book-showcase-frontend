import client from "@/lib/strapi";
import ReactMarkdown from "react-markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AboutPage() {
  // Use the .single() method for a cleaner fetch
  const page = await client.single('karya-about-page').find()
  const data = page.data
  console.log(data)

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:py-20">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight lg:text-4xl">
            {data?.Judul ?? "About Us"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose dark:prose-invert max-w-none text-muted-foreground text-base">
            <ReactMarkdown>{data?.Isi ?? "Content not available."}</ReactMarkdown>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}