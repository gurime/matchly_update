// app/admin/layout.tsx
import AdminSidebar from "./AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const supabase = await createClient();
  // const { data: { user } } = await supabase.auth.getUser();
  // const adminName = user?.user_metadata?.full_name ?? user?.email?.split("@")[0];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <AdminSidebar adminName={undefined /* swap in adminName */} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}