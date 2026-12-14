import { notFound } from "next/navigation";
import { slides } from "@/lib/slides";
import { requireWrapped } from "@/lib/read-wrapped";
import { StoryContent } from "@/components/story";
export default async function Story({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  const { usuario, tela } = await params;
  if (!slides.some((s) => s === tela)) notFound();
  const wrapped = await requireWrapped(usuario);
  return <StoryContent wrapped={wrapped} tela={tela} />;
}
