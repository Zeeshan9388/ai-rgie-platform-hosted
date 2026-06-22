"use client";

import { useEffect } from "react";
import { saveVisitorLog } from "@/services/api/visitors.service";

export default function VisitorTracker() {
  useEffect(() => {
    console.log("VisitorTracker mounted");

    saveVisitorLog()
      .then((res) => console.log("Visitor log result:", res))
      .catch((err) => console.error("Visitor log failed:", err));
  }, []);

  return null;
}