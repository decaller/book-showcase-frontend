import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} Karya SMP IT Insan Taqwa. All
          Rights Reserved.
        </p>
        <nav className="relative flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:gap-6">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link
            href="/books"
            className="transition-colors hover:text-foreground"
          >
            All Books
          </Link>
          <Link
            href="/testimonials"
            className="transition-colors hover:text-foreground"
          >
            All Testimonials
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-foreground"
          >
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}