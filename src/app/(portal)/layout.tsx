import { PortalSidebar } from "@/components/portal/sidebar";
import { PortalTopbar } from "@/components/portal/topbar";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div data-theme="portal" className="min-h-dvh bg-paper">
      <PortalSidebar />
      <div className="lg:pl-60">
        <PortalTopbar />
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
