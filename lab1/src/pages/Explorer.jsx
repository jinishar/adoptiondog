import { useEffect, useState } from "react";
import axios from "axios";
import BreedCard from "../components/BreedCard";

export default function Explorer() {
  const [breeds, setBreeds] = useState([]);

  useEffect(() => {
    axios.get("https://dogapi.dog/api/v2/breeds")
      .then(response => setBreeds(response.data.data))
      .catch(error => console.error("Error fetching breeds:", error));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">🐾 Explore. Discover. Find your best friend</h1>
      
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {breeds.map((breed) => (
          <BreedCard
            key={breed.id}
            name={breed.attributes.name}
            description={breed.attributes.description}
            life={`${breed.attributes.life?.min} - ${breed.attributes.life?.max} years`}
            weight={`${breed.attributes.weight?.min} - ${breed.attributes.weight?.max} kg`}
            hypoallergenic={breed.attributes.hypoallergenic ? "Yes" : "No"}
            image={`https://placedog.net/500?id=${breed.id}`} 
          />
        ))}
      </div>
    </div>
  );
}
