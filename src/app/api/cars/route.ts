import { cars } from "../../../../data";

export async function GET() {
  return Response.json(cars);
}

export async function POST(request: Request) {
  const carInfo = await request.json();

  const newCar = {
    ...carInfo,
    id: Date.now(),
  };

  cars.push(newCar);

  return new Response(JSON.stringify(newCar), {
    headers: {
      "Content-Type": "application/json",
    },
    status: 201,
  });
}
