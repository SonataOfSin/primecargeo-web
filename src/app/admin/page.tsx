import type { Metadata } from "next";
import { AdminClient } from "@/components/AdminClient";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PrimeCarGeo Operations | Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  return <AdminClient initialAuthenticated={Boolean(session)} />;
}
