"use client";

import { Link2 } from "lucide-react";
import { useToast } from "@/components/providers/toast-provider";

export function CopyLinkButton() {
  const { toast } = useToast();

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Ready to send to someone with taste.",
        variant: "success",
      });
    } catch {
      toast({
        title: "Could not copy",
        description: "Your browser blocked clipboard access. Copy the URL from the address bar.",
        variant: "error",
      });
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 text-[0.58rem] font-semibold tracking-[0.08em] uppercase transition-colors hover:text-electric"
    >
      <Link2 size={12} />
      Copy link
    </button>
  );
}
