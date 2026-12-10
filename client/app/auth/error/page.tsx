"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthErrorPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login?error=oauth");
  }, [router]);

  return null;
}
