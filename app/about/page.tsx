import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:py-20">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          About Karya SMP IT Insan Taqwa
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Celebrating the creativity, innovation, and hard work of our talented
          students.
        </p>
      </div>

      {/* Main Content Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Our Vision</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-base text-muted-foreground">
          <p>
            Welcome to the official showcase of student works from SMP IT Insan
            Taqwa. This platform is more than just a gallery; it is a living
            testament to our commitment to fostering a holistic educational
            environment where creativity, critical thinking, and character
            development go hand in hand.
          </p>
          
          <p>
            At SMP IT Insan Taqwa, we believe that education extends beyond the
            confines of the classroom. Our mission is to nurture well-rounded
            individuals who are not only academically proficient but also
            imbued with strong moral values (Akhlaq), a deep sense of faith
            (Iman), and a lifelong passion for knowledge (Ilmu). This digital
            portfolio is a reflection of that philosophy in action.
          </p>
          <h3 className="text-xl font-semibold text-foreground pt-4">
            The &quot;Karya&quot; Initiative
          </h3>
          <p>
            The &quot;Karya&quot; (works) showcased here represent countless hours of
            dedication, research, and imagination from our students. From
            compelling short stories and insightful essays to innovative
            projects, each piece is a milestone in a student&apos;s journey of
            learning and self-discovery.
          </p>
          <p>
            We invite you to explore the diverse collection of works, celebrate
            the achievements of our young authors and creators, and witness the
            bright future they are building, one project at a time.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

