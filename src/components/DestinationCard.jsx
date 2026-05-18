import { Button } from "@heroui/react";
import { FiExternalLink } from "react-icons/fi";
import Image from "next/image";
import { LuMapPin } from "react-icons/lu";
import { Users } from "lucide-react";
import Link from "next/link";

const DestinationCard = ({ destination: car }) => {
  const {
    _id,
    image,
    imageUrl,
    dailyRentPrice,
    price,
    name,
    carName,
    type,
    pickupLocation,
    location,
    seatCapacity,
    availability,
  } = car;
  const carImage = image || imageUrl || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop";
  const carNameText = name || carName || "Rental Car";
  const rent = dailyRentPrice || price || 0;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
      <Image
        className="h-56 w-full object-cover"
        alt={carNameText}
        src={carImage}
        height={320}
        width={520}
      />

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-sm text-slate-500">
          <span className="font-semibold text-cyan-600">{type || "Car"}</span>
          <span>{availability || "available"}</span>
        </div>
        <h2 className="mt-2 text-xl font-bold text-slate-950">{carNameText}</h2>
        <div className="mt-3 flex items-center gap-1 text-sm text-slate-600">
          <LuMapPin /> <span>{pickupLocation || location || "Pickup location"}</span>
        </div>
        <div className="mt-2 flex items-center gap-1 text-sm text-slate-600">
          <Users size={16} /> <span>{seatCapacity || 4} seats</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-5">
          <h3 className="text-2xl font-bold text-slate-950">${rent}<span className="text-sm font-medium text-slate-500">/day</span></h3>
          <Link href={`/cars/${_id}`}>
            <Button variant="ghost" className={'text-cyan-600'}> <FiExternalLink/> View Details</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
