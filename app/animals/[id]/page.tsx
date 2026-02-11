"use client";

import { Animal } from "@/app/models/Animal";
import { useParams } from "next/navigation";
import { useState } from "react";

const AnimalDetails = () => {
    const {id} = useParams();
    const [animals, setAnimals] = useState<Animal[]>(
JSON.parse(localStorage.getItem("animals") || "[]"),
    );

if(id) {
    const found = animals.find((t) => t.id === +id);

if(found) {
    return(
        <>
        <h3>{found.text}</h3>
        <p>{found.id}</p>
        <input type="checkbox" checked={found.done} readOnly/>      
        </>
    );
}
}

return <>AnimalDetails: {id}</>;
};

export default AnimalDetails;
