import { IconDownload } from "@tabler/icons-react";
import Link from "next/link"; // Or your router's Link component

import { Button } from "@/components/ui/button";

// Define the types for the component's props
interface CheckDownloadButtonProps {
  pageUrl: string;
  fileUrl: string | null;
}

export function CheckDownloadButton({ pageUrl, fileUrl }: CheckDownloadButtonProps) {
  return (
    <div className="flex w-full items-center space-x-2">
      {/* This button now links to the pageUrl */}
      <Button variant="secondary" className="flex-grow" asChild>
        <Link href={pageUrl}>Detail Karya</Link>
      </Button>

      {/* Conditionally render the download button */}
      {fileUrl ? (
        // If fileUrl exists, render a download link
        <Button size="icon" variant="secondary" aria-label="Download" asChild>
          <a href={fileUrl} download>
            <IconDownload className="h-4 w-4" />
          </a>
        </Button>
      ) : (
        // If fileUrl is null, render a disabled button
        <Button size="icon" variant="secondary" aria-label="Download" disabled>
          <IconDownload className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}