import Image from "next/image";
export function Avatar({
  src,
  name,
  size = 80,
}: {
  src: string;
  name: string;
  size?: number;
}) {
  return (
    <Image
      className="avatar"
      src={src}
      alt={`Avatar de ${name}`}
      width={size}
      height={size}
    />
  );
}
