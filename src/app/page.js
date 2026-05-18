import Banner from "@/components/Banner";
import Featured from "@/components/Featured";

export default function Home() {
  return (
    <div >
      <Banner/>

      <Featured/>
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-14 md:grid-cols-2">
        <div className="rounded border border-slate-200 p-6">
          <h2 className="text-2xl font-bold">Why renters choose us</h2>
          <p className="mt-3 leading-7 text-slate-600">Clear pricing, detailed car information, and protected bookings help drivers choose confidently.</p>
        </div>
        <div className="rounded border border-slate-200 p-6">
          <h2 className="text-2xl font-bold">List your car quickly</h2>
          <p className="mt-3 leading-7 text-slate-600">Owners can publish, update, and manage car listings from a simple private dashboard.</p>
        </div>
      </section>
    </div>
  );
}
