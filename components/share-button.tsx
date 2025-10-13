"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { IconShare, IconCheck } from "@tabler/icons-react";

export function ShareButton({ title }: { title: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = `Check out this work: "${title}"`;

    // Use the Web Share API if available
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: shareText,
          url: shareUrl,
        });
        return; // Exit after successful native share
      } catch (error) {
        console.error("Error using Web Share API:", error);
      }
    }
    
    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(shareUrl);
      setIsCopied(true);
      // Reset the "Copied!" state after 3 seconds
      setTimeout(() => setIsCopied(false), 3000);
    } catch (error) {
      console.error("Failed to copy link:", error);
      alert("Failed to copy link."); // Fallback for the fallback
    }
  };

  return (
    <Button variant="outline" size="lg" onClick={handleShare}>
      {isCopied ? (
        <>
          <IconCheck className="mr-2 h-5 w-5 text-green-500" />
          Copied!
        </>
      ) : (
        <>
          <IconShare className="mr-2 h-5 w-5" />
          Share
        </>
      )}
    </Button>
  );
}
