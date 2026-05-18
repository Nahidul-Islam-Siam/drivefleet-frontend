"use client";

import BookingCard from "@/components/BookingCard";
import { SERVER_URL } from "@/lib/api";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { LuMapPin } from "react-icons/lu";
import { Users } from "lucide-react";

const CarDetailsPage = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${SERVER_URL}/cars/${id}`, { cache: "no-store" })
      .then((res) => res.json())
      .then(setCar)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="min-h-screen py-20 text-center">Loading car details...</div>;
  }

  if (!car?._id) {
    return <div className="min-h-screen py-20 text-center">Car not found.</div>;
  }

  const image = car.image || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop";

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <Image className="h-[460px] w-full rounded object-cover" alt={car.name} src={image} height={600} width={1100} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="rounded bg-cyan-50 px-3 py-1 font-semibold text-cyan-700">{car.type}</span>
            <span>{car.availability}</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-slate-950">{car.name}</h1>
          <div className="mt-4 flex flex-wrap gap-5 text-slate-600">
            <span className="flex items-center gap-2"><LuMapPin /> {car.pickupLocation}</span>
            <span className="flex items-center gap-2"><Users size={18} /> {car.seatCapacity} seats</span>
          </div>
          <h2 className="mt-10 text-2xl font-bold">Overview</h2>
          <p className="mt-3 max-w-3xl leading-8 text-slate-700">{car.description}</p>
          <p className="mt-8 text-3xl font-bold text-cyan-600">${car.dailyRentPrice}<span className="text-base text-slate-500"> / day</span></p>
        </section>
        <BookingCard destination={car} />
      </div>
    </main>
  );
};

export default CarDetailsPage;
