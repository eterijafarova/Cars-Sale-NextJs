import { cars } from "../../../../../data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ carId: string }> }
) {
  const { carId } = await params;
  const car = cars.find((c) => c.id === Number(carId));
  return Response.json(car);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ carId: string }> }
) {
  const { carId } = await params;
  const body = await request.json();

  const index = cars.findIndex((c) => c.id === Number(carId));
  cars[index] = { ...cars[index], ...body };

  return Response.json(cars[index]);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ carId: string }> }
) {
  const { carId } = await params;
  const index = cars.findIndex((c) => c.id === Number(carId));
  const deleted = cars.splice(index, 1);
  return Response.json(deleted[0]);
}
