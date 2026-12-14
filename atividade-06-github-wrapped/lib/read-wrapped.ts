import "server-only";
import { notFound } from "next/navigation";
import { normalizeUsername } from "./config";
import { getWrapped } from "./wrapped";
export async function requireWrapped(input: string) {
  const username = normalizeUsername(input);
  if (!username) notFound();
  const wrapped = await getWrapped(username);
  if (!wrapped) notFound();
  return wrapped;
}
