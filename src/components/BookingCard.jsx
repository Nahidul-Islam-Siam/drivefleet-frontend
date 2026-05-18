"use client";

import { SERVER_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Button, Card } from "@heroui/react";
import React, { useState } from "react";
import toast from "react-hot-toast";

const BookingCard = ({ destination: car }) => {
  const { data: session } = authClient.useSession();
  const [driverNeeded, setDriverNeeded] = useState("No");
  const [specialNote, setSpecialNote] = useState("");

  const rent = car.dailyRentPrice || car.price || 0;

  const handleBooking = async () => {
    if (!session?.user) {
      toast.error("Please login before booking.");
      return;
    }

    const res = await fetch(`${SERVER_URL}/bookings`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        carId: car._id,
        driverNeeded,
        specialNote,
        totalPrice: rent,
      }),
    });

    if (!res.ok) {
      toast.error("Booking failed. Please login again.");
      return;
    }

    toast.success("You booked successfully!");
  };

  return (
    <Card className="rounded border p-5">
      <p className="text-sm text-slate-500">Starting from</p>
      <h2 className="text-3xl font-bold text-cyan-500">${rent}</h2>
      <p className="text-sm text-slate-500">per day for {car.name}</p>

      <label className="mt-5 grid gap-2 text-sm font-semibold text-slate-700">
        Driver Needed
        <select
          value={driverNeeded}
          onChange={(event) => setDriverNeeded(event.target.value)}
          className="rounded border border-slate-300 px-3 py-2 font-normal"
        >
          <option>No</option>
          <option>Yes</option>
        </select>
      </label>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-700">
        Special Note
        <textarea
          value={specialNote}
          onChange={(event) => setSpecialNote(event.target.value)}
          rows={4}
          className="rounded border border-slate-300 px-3 py-2 font-normal"
          placeholder="Pickup time, route, or driver notes"
        />
      </label>

      <Button
        onClick={handleBooking}
        className={"mt-5 w-full rounded bg-cyan-500 text-white"}
      >
        Book Now
      </Button>
    </Card>
  );
};

export default BookingCard;
