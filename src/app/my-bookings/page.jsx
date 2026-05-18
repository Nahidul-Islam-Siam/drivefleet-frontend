"use client";

import { BookingCancelAlert } from "@/components/BookingCancelAlert";
import { SERVER_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const MyBookingPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const userEmail = session?.user?.email;

  const loadBookings = useCallback(async () => {
    if (!userEmail) return;

    setLoading(true);
    const res = await fetch(`${SERVER_URL}/bookings/${userEmail}`, {
      credentials: "include",
      cache: "no-store",
    });

    if (res.ok) {
      setBookings(await res.json());
    }

    setLoading(false);
  }, [userEmail]);

  useEffect(() => {
    queueMicrotask(loadBookings);
  }, [loadBookings]);

  if (isPending) {
    return <div className="min-h-screen py-20 text-center">Checking session...</div>;
  }

  if (!session?.user) {
    return <div className="min-h-screen py-20 text-center">Please login to view bookings.</div>;
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <h1 className="mb-5 text-3xl font-bold">My Bookings</h1>

      {loading ? (
        <div className="py-10 text-center">Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="rounded border border-slate-200 p-10 text-center text-slate-600">
          No bookings found.
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <div key={booking._id} className="flex flex-col gap-5 border p-5 md:flex-row">
              <Image
                className="h-44 w-full rounded object-cover md:w-56"
                src={
                  booking.carImage ||
                  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
                }
                alt={booking.carName}
                height={200}
                width={240}
              />
              <div>
                <h2 className="text-2xl font-bold">{booking.carName}</h2>
                <p>
                  {new Date(booking.bookingDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p>Booking Id: {booking._id}</p>
                <p>Driver Needed: {booking.driverNeeded}</p>
                {booking.specialNote && <p>Note: {booking.specialNote}</p>}
                <p className="text-3xl font-bold text-cyan-500">${booking.totalPrice}</p>

                <BookingCancelAlert bookingId={booking._id} onDone={loadBookings} />
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default MyBookingPage;
