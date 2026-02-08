"use client";

import Link from "next/link";
import { Animal } from "../models/Animal";

type ShowAnimalsProps = {
  animals: Animal[];
};

export const ShowAnimals = ({ animals }: ShowAnimalsProps) => {
  return (
    <ul>
      {animals.map((animal) => (
        <li key={animal.id}>
          <Link href={`/animals/${animal.id}`}>
          </Link>
        </li>
      ))}
    </ul>
  );
};
