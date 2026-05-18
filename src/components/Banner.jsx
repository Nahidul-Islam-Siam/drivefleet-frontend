import Link from "next/link";

const Banner = () => {
  return (
    <section className="bg-slate-950 text-white">
      <div className="mx-auto grid min-h-[560px] max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col items-start gap-6">
        <p className="rounded-full border border-cyan-400/40 px-4 py-1 text-sm text-cyan-200">
          Premium rentals for everyday journeys
        </p>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
          Rent the right car for every road.
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-300">
          Browse available cars, compare rent prices, and book your ride with a clean, secure rental experience.
        </p>

        <div className="flex gap-5">
          <Link href="/cars" className="bg-cyan-500 px-5 py-3 font-semibold text-white">
            Explore Cars
          </Link>
          <Link href="/add-car" className="border border-white/30 px-5 py-3 font-semibold text-white">
            Add Your Car
          </Link>
        </div>
      </div>

      <div className="grid gap-4 rounded border border-white/10 bg-white/10 p-5">
        {["SUV for family trips", "Sedan for city rides", "Luxury cars for special days"].map((item) => (
          <div key={item} className="rounded bg-white p-5 text-slate-950">
            <h3 className="text-xl font-bold">{item}</h3>
            <p className="mt-2 text-sm text-slate-600">Flexible pickup, transparent pricing, and secure booking.</p>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Banner;
