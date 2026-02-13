import { Animal } from "../models/Animal";

const API_URL = "https://animals.azurewebsites.net/api/animals";
const STORAGE_KEY = "animals";

export const getAnimals = async (): Promise<Animal[]> => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    const parsed = JSON.parse(stored);
    return parsed.map(
      (a: any) =>
        new Animal(
          a.id,
          a.name,
          a.shortDescription,
          a.longDescription,
          a.imageUrl,
          a.isFed,
          a.lastFed
        )
    );
  }

  const res = await fetch(API_URL);
  const data = await res.json();

  const animals: Animal[] = data.map(
    (a: any) =>
      new Animal(
        a.id,
        a.name,
        a.shortDescription,
        a.longDescription,
        a.imageUrl
      )
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
  return animals;
};

export const saveAnimals = (animals: Animal[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
};
