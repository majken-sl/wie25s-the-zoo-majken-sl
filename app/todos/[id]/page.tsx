"use client";

import { Animal } from "@/app/models/Animal";
import { useParams } from "next/navigation";
import { useState } from "react";


const AnimalDetails = () => {
    const {id} = useParams();
    const [animals, setAnimals] = useState<Animal[]>(
JSON.parse(localStorage.getItem("animals") || "[]"),
    );


}
|
