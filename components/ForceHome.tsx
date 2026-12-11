"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function ForceHome() {
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Only force home on the very first load of the session
    const alreadyVisited = sessionStorage.getItem("bb-visited");
    if (!alreadyVisited && path !== "/") {
      sessionStorage.setItem("bb-visited", "1");
      router.replace("/");
    } else {
      sessionStorage.setItem("bb-visited", "1");
    }
  }, [path, router]);

  return null;
}