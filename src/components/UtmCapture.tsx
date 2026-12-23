"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

export function UtmCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
