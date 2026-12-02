"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ClientDocumentDownloadBtn({ docId }: { docId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/client/document-url?id=${encodeURIComponent(docId)}`
      );
      const data = await res.json();
      if (!res.ok || !data.signedUrl) {
        toast.error(data.error || "Could not download file.");
        return;
      }
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } catch {
      toast.error("Error generating download link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button size="sm" variant="outline" isLoading={loading} onClick={handleDownload}>
      <Download className="h-3.5 w-3.5" />
      Download
    </Button>
  );
}
