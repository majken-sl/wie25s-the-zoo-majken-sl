"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Animal } from "@/app/models/Animal";
import { getAnimals, saveAnimals } from "@/app/services/animalService";

const FEED_INTERVAL_HOURS = 4;

export default function AnimalDetails() {
  const params = useParams();
  const id = params.id as string;

  const [animal, setAnimal] = useState<Animal | null>(null);
  const [animals, setAnimals] = useState<Animal[]>([]);

  // Hämta djuret
  useEffect(() => {
    if (!id) return;

    const animalId = Number(id);

    getAnimals().then((data) => {
      setAnimals(data);
      const found = data.find((a) => a.id === animalId);
      if (found) setAnimal(found);
    });
  }, [id]);

  // Mata djuret
  const feedAnimal = () => {
    if (!animal) return;

    const now = new Date();
    const updated = animals.map((a) =>
      a.id === animal.id
        ? { ...a, isFed: true, lastFed: now.toISOString() }
        : a
    );

    saveAnimals(updated);
    setAnimals(updated);
    setAnimal(updated.find((a) => a.id === animal.id)!);
  };

  // Automatisk återställning till hungrig efter FEED_INTERVAL_HOURS
  useEffect(() => {
    if (!animal || !animal.isFed || !animal.lastFed) return;

    const checkHungry = () => {
      // TypeScript-säker eftersom vi redan vet att lastFed finns
      const lastFedDate = new Date(animal.lastFed!);
      const now = new Date();
      const hoursPassed = (now.getTime() - lastFedDate.getTime()) / (1000 * 60 * 60);

      if (hoursPassed >= FEED_INTERVAL_HOURS) {
        const updated = animals.map((a) =>
          a.id === animal.id ? { ...a, isFed: false } : a
        );
        saveAnimals(updated);
        setAnimals(updated);
        setAnimal(updated.find((a) => a.id === animal.id)!);
      }
    };

    const interval = setInterval(checkHungry, 60 * 1000); // varje minut
    return () => clearInterval(interval);
  }, [animal, animals]);

  if (!animal) return <p>Laddar...</p>;

  // Dynamisk bakgrundsfärg
  const bgColor = animal.isFed ? "bg-green-100" : "bg-orange-100";

  // Dynamisk knappfärg
  const buttonColor = animal.isFed
    ? "bg-green-500 text-white cursor-not-allowed"
    : "bg-blue-500 hover:bg-blue-600 text-white";

  return (
    <div
      className={`${bgColor} p-6 rounded-lg max-w-md mx-auto mt-8 shadow-md transition-colors duration-1000`}
    >
      <h1 className="text-2xl font-bold mb-4">{animal.name}</h1>
      <img
        src={animal.imageUrl}
        width={300}
        alt={animal.name}
        className="rounded mb-4 transition-transform duration-500 hover:scale-105"
      />
      <p className="mb-4">{animal.longDescription}</p>

      <p className="mb-2 font-semibold">
        Status:{" "}
        <span
          className={`${
            animal.isFed ? "text-green-700" : "text-orange-700"
          } transition-colors duration-1000`}
        >
          {animal.isFed ? "Matad" : "Hungrig"}
        </span>
      </p>

      {animal.lastFed && (
        <p className="mb-4">{`Senast matad: ${new Date(
          animal.lastFed
        ).toLocaleString()}`}</p>
      )}

      <button
        onClick={feedAnimal}
        disabled={animal.isFed}
        className={`px-4 py-2 rounded ${buttonColor} transition-colors duration-500`}
      >
        Mata djur
      </button>
    </div>
  );
}
