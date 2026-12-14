import { ViewRecorder } from "@/components/player";
import { normalizeUsername } from "@/lib/config";
export default async function UserLayout({
  children,
  modal,
  params,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  const username = normalizeUsername(usuario);
  return (
    <>
      {username && <ViewRecorder key={username} username={username} />}{" "}
      {children}
      {modal}
    </>
  );
}
