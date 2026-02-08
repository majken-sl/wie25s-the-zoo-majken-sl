import { useEffect, useState } from "react";
import { ShowAnimals } from "../components/ShowAnimals";

const Animals = () => {
    const [animals, setAnimals] = useState<Animal[]>([]);
}

  useEffect(() => {
    fetch("https://animals.azurewebsites.net/api/animals")
      .then(res => res.json())
      .then(data => {
        localStorage.setItem("animals", JSON.stringify(animals));
  }, []);

  return (
    <>
    <h3>Animals</h3>
    <ShowAnimals animals = {animals} />
    
    </>
  );
};

export default Animals;
 
