"use client";

import { authClient } from "@/lib/auth-client";
import { clearServerSession } from "@/lib/api";
import { Avatar, Button } from "@heroui/react";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { CarFront } from "lucide-react";

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const syncedEmailRef = useRef("");

  useEffect(() => {
    if (!user?.email || syncedEmailRef.current === user.email) {
      return;
    }

    syncedEmailRef.current = user.email;
    createServerSession(user).catch(() => {
      syncedEmailRef.current = "";
    });
  }, [user]);

  const handleSignOut = async () => {
    await clearServerSession();
    await authClient.signOut();
    window.location.href = "/";
  };

  return (
  <div className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-950">
        <span className="grid h-10 w-10 place-items-center rounded bg-cyan-500 text-white">
          <CarFront size={22} />
        </span>
        DriveFleet
      </Link>

      <ul className="flex flex-wrap gap-3 text-sm font-medium text-slate-700">
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/cars"}>Explore Cars</Link>
        </li>
        <li>
          <Link href={"/my-bookings"}>My Bookings</Link>
        </li>
        <li>
          <Link href={"/add-car"}>Add Car</Link>
        </li>
      </ul>

      <ul className="flex flex-wrap items-center gap-3 text-sm font-medium">
        {user ? (
          <>
            <li>
              <Link href={"/my-added-cars"}>My Added Cars</Link>
            </li>
            <li>
              <Avatar>
                <Avatar.Image referrerPolicy="no-referrer" alt={user.name} src={user?.image} />
                <Avatar.Fallback>{user.name?.charAt(0) || "U"}</Avatar.Fallback>
              </Avatar>
            </li>
            <li>
              <Button size="sm" onClick={handleSignOut} variant="danger" className={"rounded"}>
                Logout
              </Button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href={"/login"}>Login</Link>
            </li>
            <li>
              <Link href={"/signup"}>Register</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  </div>
  );
};

export default Navbar;
