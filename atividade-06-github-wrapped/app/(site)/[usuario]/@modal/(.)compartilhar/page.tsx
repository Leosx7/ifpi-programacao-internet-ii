import { Share } from "@/components/share";
export default async function Page({params}:{params:Promise<{usuario:string}>}){const {usuario}=await params;return <div className="overlay"><div role="dialog" aria-modal="true" aria-label="Compartilhar retrospectiva"><Share usuario={usuario}/></div></div>}
