"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { captureReferral } from "@/lib/store";

export function ReferralCapture() {
  const params = useSearchParams();
  const ref = params.get("ref");

  useEffect(() => {
    if (ref) captureReferral(ref);
  }, [ref]);

  return null;
}
