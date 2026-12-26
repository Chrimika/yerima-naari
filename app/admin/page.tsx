import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/admin-app";
import { SubHeader } from "@/components/sub-header";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <SubHeader />
      <main className="shell flex-1 py-8">
        <h1 className="display-md mb-6 font-bold">Administration</h1>
        <AdminApp />
      </main>
    </>
  );
}
