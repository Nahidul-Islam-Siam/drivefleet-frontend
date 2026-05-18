import { Button } from "@heroui/react";
import DestinationCard from "./DestinationCard";
import Link from "next/link";

const Featured = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/featured-cars`, { cache: "no-store" })
    const destinations = await res.json()
    return (
        <div className="mx-auto mt-14 max-w-7xl px-4">
        <div className="flex items-center justify-between">
             <div>
               <h1 className="text-3xl font-bold">Available Cars</h1>
            <p className="text-slate-600">Fresh rental options from the DriveFleet database</p>
         </div>

     <Link href={'/cars'}>    <Button variant="outline" className={'rounded border-cyan-500 border-2 text-cyan-500'}>All Cars</Button></Link>
        </div>


        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {destinations.map(destination => <DestinationCard key={destination._id} destination={destination}/>)}
        </div>
            
        </div>
    );
};

export default Featured;
