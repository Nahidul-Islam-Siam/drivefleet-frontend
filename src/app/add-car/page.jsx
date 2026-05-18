"use client";

import { SERVER_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const fields = [
  ["name", "Car Name", "Toyota Corolla"],
  ["dailyRentPrice", "Daily Rent Price", "75"],
  ["image", "Image URL", "https://example.com/car.jpg"],
  ["seatCapacity", "Seat Capacity", "4"],
  ["pickupLocation", "Pickup Location", "Dhaka Airport"],
];

const AddCarPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const car = Object.fromEntries(formData.entries());

    const response = await fetch(`${SERVER_URL}/cars`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "include",
      body: JSON.stringify(car),
    });

    if (!response.ok) {
      toast.error("Please login again before adding a car.");
      return;
    }

    toast.success("Car added successfully.");
    router.push("/my-added-cars");
  };

  if (isPending) return <div className="min-h-screen py-20 text-center">Checking session...</div>;
  if (!session?.user) return <div className="min-h-screen py-20 text-center">Please login to add a car.</div>;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-4xl font-bold text-slate-950">Add Car</h1>
      <p className="mt-2 text-slate-600">List your vehicle for DriveFleet customers.</p>
      <form onSubmit={onSubmit} className="mt-8 grid gap-5 rounded border border-slate-200 bg-white p-6 md:grid-cols-2">
        {fields.map(([name, label, placeholder]) => (
          <label key={name} className="grid gap-2 text-sm font-semibold text-slate-700">
            {label}
            <input required name={name} placeholder={placeholder} className="rounded border border-slate-300 px-4 py-3 font-normal outline-none focus:border-cyan-500" />
          </label>
        ))}
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Car Type
          <select required name="type" className="rounded border border-slate-300 px-4 py-3 font-normal outline-none focus:border-cyan-500">
            <option>SUV</option>
            <option>Sedan</option>
            <option>Hatchback</option>
            <option>Luxury</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Availability Status
          <select required name="availability" className="rounded border border-slate-300 px-4 py-3 font-normal outline-none focus:border-cyan-500">
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
          Description
          <textarea required name="description" rows={5} placeholder="Describe features, condition, rental notes, and comfort details." className="rounded border border-slate-300 px-4 py-3 font-normal outline-none focus:border-cyan-500" />
        </label>
        <Button type="submit" className="bg-cyan-500 text-white md:col-span-2">Add Car</Button>
      </form>
    </main>
  );
};

export default AddCarPage;
