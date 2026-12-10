import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminDesk } from "@/components/admin/AdminDesk";

export const metadata: Metadata = { title: "Admin desk" };

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="bg-navy-950 px-5 py-16 text-white/70">Opening the Exploza desk…</p>}>
      <AdminDesk />
    </Suspense>
  );
}
