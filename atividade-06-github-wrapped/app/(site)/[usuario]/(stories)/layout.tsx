import { Suspense } from "react";
import { Player } from "@/components/player";
async function Shell({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  return <Player usuario={usuario}>{children}</Player>;
}
export default function StoriesLayout(props: {
  children: React.ReactNode;
  params: Promise<{ usuario: string }>;
}) {
  return (
    <Suspense fallback={<p>Preparando o player…</p>}>
      <Shell {...props} />
    </Suspense>
  );
}
