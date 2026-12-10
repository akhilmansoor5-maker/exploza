"use client";

import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { fieldClass, navyButtonClass } from "@/components/ui";
import { referralLink } from "@/lib/store";

export function CopyLink({ code }: { code: string }) {
  const [link, setLink] = useState(() => referralLink(code));
  const [message, setMessage] = useState("");

  useEffect(() => {
    setLink(referralLink(code));
  }, [code]);

  async function copy() {
    const field = document.getElementById(`ref-${code}`) as HTMLInputElement | null;
    field?.focus();
    field?.select();
    let copied = false;
    try {
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
    }
    setMessage(copied ? "Copied" : "Link selected");
    window.setTimeout(() => setMessage(""), 2000);
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <input
        id={`ref-${code}`}
        readOnly
        value={link}
        aria-label={`Referral link for ${code}`}
        className={`${fieldClass} mt-0 font-mono text-sm`}
        onFocus={(event) => event.currentTarget.select()}
      />
      <button type="button" className={navyButtonClass} onClick={copy}>
        <Copy className="h-4 w-4" aria-hidden="true" />
        {message || "Copy link"}
      </button>
      <span className="sr-only" aria-live="polite">
        {message ? `${message}. Referral link for ${code}` : ""}
      </span>
    </div>
  );
}
