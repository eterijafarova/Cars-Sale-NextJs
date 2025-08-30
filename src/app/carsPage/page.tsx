"use client";

import { useEffect, useState } from "react";

type Car = {
  id: number;
  brand: string;
  model: string;
  year: number;
  color: string;
  price: number;
};

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    fetch("/api/cars")
      .then((res) => res.json())
      .then(setCars);
  }, []);

  const handleDelete = async (id: number) => {
    await fetch(`/api/cars/${id}`, { method: "DELETE" });
    setCars(cars.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h1>Cars List</h1>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            {car.brand} {car.model} - ${car.price}
            <button onClick={() => handleDelete(car.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
