import Link from "next/link";
import { IconCategory } from "@tabler/icons-react";
import client, { STRAPI_URL } from "@/lib/strapi";
import Image from "next/image";


export async function SiteHeader() {
  const nav = await client.single('karya-nav').find({
    populate:['LogoWebsite']
  })
  console.log(nav)
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="ml-10 mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            {/* <IconCategory className="h-6 w-6" /> THIS IS BEFORE */}
            <Image
              width={500}
              height={549}
              src={`${STRAPI_URL}${nav.data.LogoWebsite?.url}`}
              alt="Logo"
              className="h-10 w-auto"
            />
            <span className="font-bold">Karya SMP IT Insan Taqwa</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/"
              className="transition-colors hover:text-foreground/80 text-foreground"
            >
              Home
            </Link>
            <Link
              href="/works"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {nav.data.JudulKarya}
            </Link>
            <Link
              href="/testimonials"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {nav.data.JudulTestimoni}
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {nav.data.JudulAbout}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}