"use client";

import Link from "next/link";
import { Animal } from "../models/Animal";

type ShowAnimalsProps = {
  animals: Animal[];
};

export const ShowAnimals = ({ animals }: ShowAnimalsProps) => {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5 p-5 max-w-[1000px] mx-auto list-none">
      {animals.map((animal) => (
        <li
          key={animal.id}
          className="text-center border p-4 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
        >
          <Link href={`/animals/${animal.id}`} className="block mb-2">
            <h3 className="text-lg font-semibold">{animal.name}</h3>
          </Link>
          <Link href={`/animals/${animal.id}`} className="block">
            <img
              src={animal.imageUrl}
              alt={animal.name}
              className="w-full h-auto rounded"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
};
