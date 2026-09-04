import Sidebar from "@/app/admin/_components/Sidebar";

/**
 * Admin panel həmişə bazadan təzə məlumat göstərməlidir —
 * build zamanı "dondurulmuş" siyahılar olmasın deyə dinamik render edilir.
 */
export const dynamic = "force-dynamic";

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-[#050505]">
      <Sidebar />
      <main className="flex-1 p-8 overflow-x-auto">{children}</main>
    </div>
  );
}
