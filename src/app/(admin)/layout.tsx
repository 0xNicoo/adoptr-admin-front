import Header from "@/app/components/header";
import { requireModerator } from "@/lib/auth/moderator";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const moderator = await requireModerator();
  return (
    <>
      <Header moderator={moderator} />
      <main className="mx-auto max-w-[1240px] px-5 pt-8 pb-20 md:px-6 md:pt-9">{children}</main>
    </>
  );
}
