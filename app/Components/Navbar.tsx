'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { navMenuItems } from "./NavigationData";

import { getSupabaseBrowserClient, hasSupabaseConfig } from "../utils/supabase/client";
export default function Navbar() {
const router = useRouter();
const [user, setUser] = useState(null);
  return (
    <>
    Navbar
    </>
  )
}
