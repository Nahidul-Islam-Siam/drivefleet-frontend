"use client";

import { SERVER_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

const MyAddedCarsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCar, setEditingCar] = useState(null);
  const userEmail = session?.user?.email;

  const loadCars = useCallback(async () => {
    if (!userEmail) return;

    setLoading(true);
    const response = await fetch(`${SERVER_URL}/cars/owner/${userEmail}`, {
      credentials: "include",
      cache: "no-store",
    });
    if (response.ok) {
      setCars(await response.json());
    }
    setLoading(false);
  }, [userEmail]);

  useEffect(() => {
    queueMicrotask(loadCars);
  }, [loadCars]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this car listing permanently?");
    if (!confirmed) return;

    const response = await fetch(`${SERVER_URL}/cars/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (response.ok) {
      toast.success("Car deleted.");
      loadCars();
    } else {
      toast.error("Delete failed.");
    }
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch(`${SERVER_URL}/cars/${editingCar._id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      toast.success("Car updated.");
      setEditingCar(null);
      loadCars();
    } else {
      toast.error("Update failed.");
    }
  };

  if (isPending) return <div className="min-h-screen py-20 text-center">Checking session...</div>;
  if (!session?.user) return <div className="min-h-screen py-20 text-center">Please login to view your cars.</div>;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-bold text-slate-950">My Added Cars</h1>
      <p className="mt-2 text-slate-600">Update or remove your own DriveFleet listings.</p>

      {loading ? (
        <div className="py-20 text-center">Loading your cars...</div>
      ) : cars.length === 0 ? (
        <div className="mt-8 rounded border border-slate-200 p-10 text-center">You have not added any cars yet.</div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {cars.map((car) => (
            <article key={car._id} className="grid gap-4 rounded border border-slate-200 bg-white p-4 sm:grid-cols-[180px_1fr]">
              <Image className="h-40 w-full rounded object-cover" src={car.image} alt={car.name} width={280} height={180} />
              <div>
                <h2 className="text-xl font-bold">{car.name}</h2>
                <p className="text-sm text-slate-600">{car.type} | {car.pickupLocation}</p>
                <p className="mt-2 text-2xl font-bold text-cyan-600">${car.dailyRentPrice}/day</p>
                <p className="mt-2 text-sm text-slate-600">{car.availability}</p>
                <div className="mt-4 flex gap-3">
                  <button onClick={() => setEditingCar(car)} className="rounded bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Update</button>
                  <button onClick={() => handleDelete(car._id)} className="rounded border border-red-300 px-4 py-2 text-sm font-semibold text-red-600">Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editingCar && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
          <form onSubmit={handleUpdate} className="grid w-full max-w-2xl gap-4 rounded bg-white p-6">
            <h2 className="text-2xl font-bold">Update {editingCar.name}</h2>
            <input name="dailyRentPrice" defaultValue={editingCar.dailyRentPrice} className="rounded border px-4 py-3" placeholder="Price" />
            <input name="image" defaultValue={editingCar.image} className="rounded border px-4 py-3" placeholder="Image URL" />
            <input name="type" defaultValue={editingCar.type} className="rounded border px-4 py-3" placeholder="Type" />
            <input name="pickupLocation" defaultValue={editingCar.pickupLocation} className="rounded border px-4 py-3" placeholder="Location" />
            <select name="availability" defaultValue={editingCar.availability} className="rounded border px-4 py-3">
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
            <textarea name="description" defaultValue={editingCar.description} rows={4} className="rounded border px-4 py-3" />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setEditingCar(null)} className="rounded border px-4 py-2">Cancel</button>
              <button type="submit" className="rounded bg-cyan-500 px-4 py-2 font-semibold text-white">Save</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};

export default MyAddedCarsPage;
