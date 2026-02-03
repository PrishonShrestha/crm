import Sidebar from "@/components/layouts/Sidebar";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <div>
        <main>{children}</main>
      </div>
    </div>
  );
}
