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
            {/* This link will always be visible */}
            <Link
              href="/"
              className="hidden transition-colors hover:text-foreground/80 text-foreground lg:inline"
            >
              Home
            </Link>
            
            {/* This link will also always be visible */}
            <Link
              href="/works"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {nav.data.JudulKarya}
            </Link>

            {/* --- These links will be hidden on medium screens and below --- */}
            
            {/* Hidden by default, then displayed as an inline element on 'lg' screens and larger */}
            <Link
              href="/testimonials"
              className="hidden transition-colors hover:text-foreground/80 text-foreground/60 lg:inline"
            >
              {nav.data.JudulTestimoni}
            </Link>

            {/* Also hidden by default, and shown on 'lg' and up */}
            <Link
              href="/about"
              className="hidden transition-colors hover:text-foreground/80 text-foreground/60 lg:inline"
            >
              {nav.data.JudulAbout}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}