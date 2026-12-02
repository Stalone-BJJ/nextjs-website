import type { ReactNode } from "react";
import Image from "next/image";

export interface CardProps {
  name: string;
  belt: string;
  description: ReactNode;
  src: string;
}

export default function Card({ name, belt, description, src }: CardProps) {
  return (
    <>
      <Image
        className="rounded-full border-2 border-white my-4"
        alt={`Image of ${name}`}
        height={120}
        src={src}
        width={120}
      />
      <h3 className="text-lg text-center text-red-600 font-bold">{name}</h3>
      <h4>{belt}</h4>
      <p className="text-sm my-2 text-center">{description}</p>
    </>
  );
}
