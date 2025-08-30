"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type CarForm = {
  brand: string;
  model: string;
  year: string;
  color: string;
  price: string;
};

export default function AddCarPage() {
  const router = useRouter();
  const [form, setForm] = useState<CarForm>({
    brand: "",
    model: "",
    year: "",
    color: "",
    price: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetch("/api/cars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        year: +form.year,
        price: +form.price,
      }),
    });
    router.push("/cars");
  };

  return (
    <form onSubmit={handleSubmit}>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          placeholder={key}
          value={form[key as keyof CarForm]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      ))}
      <button type="submit">Add Car</button>
    </form>
  );
}
