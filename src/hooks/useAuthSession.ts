"use client";

import { useState, useEffect } from "react";
import { getSession } from "next-auth/react";

export default function useAuthSession() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      setLoading(true);
      const session = await getSession(); 
      setIsLoggedIn(!!session); 
      setLoading(false);
    };

    fetchSession();
  }, []);

  return { isLoggedIn, loading };
}
