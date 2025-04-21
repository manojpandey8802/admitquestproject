"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ClientRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const excludedPaths = ["/login", "/verification", "/completeprofile", "/editprofile"];

    const isExcluded = excludedPaths.some((excluded) =>
      pathname?.startsWith(excluded)
    );

    if (!isExcluded) {
      const url =
        pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
      localStorage.setItem("redirectAfterProfile", url);
    }
  }, [pathname, searchParams]);

  return null;
}
