import { Share } from "@/components/share";
import { ShareDialog } from "@/components/player";
export default async function Page({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  return (
    <ShareDialog>
      <Share usuario={usuario} />
    </ShareDialog>
  );
}
