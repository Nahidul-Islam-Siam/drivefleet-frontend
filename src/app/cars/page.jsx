"use client";

import DestinationCard from "@/components/DestinationCard";
import { SERVER_URL } from "@/lib/api";
import { useEffect, useState } from "react";

const carTypes = ["All", "SUV", "Sedan", "Hatchback", "Luxury"];

const CarsPage = () => {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    queueMicrotask(async () => {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (type !== "All") params.set("type", type);

      setLoading(true);
      const res = await fetch(`${SERVER_URL}/cars?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();

      if (!ignore) {
        setCars(data);
        setLoading(false);
      }
    });

    return () => {
      ignore = true;
    };
  }, [search, type]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-950">Explore Cars</h1>
          <p className="mt-2 text-slate-600">Search and filter the full DriveFleet rental inventory.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by car name"
            className="rounded border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500"
          />
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="rounded border border-slate-300 px-4 py-2 outline-none focus:border-cyan-500"
          >
            {carTypes.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-600">Loading cars...</div>
      ) : cars.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car) => <DestinationCard key={car._id} destination={car} />)}
        </div>
      ) : (
        <div className="rounded border border-slate-200 p-10 text-center text-slate-600">
          No cars matched your search.
        </div>
      )}
    </main>
  );
};

export default CarsPage;
