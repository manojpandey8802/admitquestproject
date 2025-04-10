"use client";

import React, { useEffect, useState } from "react";
import { getSession } from "next-auth/react";

export default function Profile() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUserName = async () => {
      const session = await getSession();
      if (session?.user?.name) {
        setUserName(session.user.name);
      }
    };

    fetchUserName();
  }, []);

  return (
    <>
      <p>Hi, {userName || "User"}</p>
      <p>Let’s Get You Admitted!</p>
    </>
  );
}