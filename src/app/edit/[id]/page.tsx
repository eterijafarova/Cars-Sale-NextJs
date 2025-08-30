"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Car = {
  id: string;
  brand: string;
  model: string;
  year: string;
};

export default function EditCarPage() {
  const { id } = useParams();
  const router = useRouter();
  const [car, setCar] = useState<Car | null>(null);

  useEffect(() => {
    fetch("/api/cars")
      .then((res) => res.json())
      .then((data) => {
        setCar(data.find((c: Car) => c.id == id));
      });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetch(`/api/cars/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(car),
    });
    router.push("/cars");
  };

  if (!car) return <p>Loading...</p>;

  return (
    <form onSubmit={handleSubmit}>
      {Object.keys(car)
        .filter((k) => k !== "id")
        .map((key) => (
          <input
            key={key}
            value={car[key as keyof Car]}
            onChange={(e) => setCar({ ...car, [key]: e.target.value })}
          />
        ))}
      <button type="submit">Save</button>
    </form>
  );
}
