import { Share } from "@/components/share";
export default async function Page({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  return <Share usuario={usuario} />;
}
