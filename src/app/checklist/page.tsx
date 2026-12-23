import type { Metadata } from "next";
import { ChecklistApp } from "@/components/ChecklistApp";

export const metadata: Metadata = {
  title: "5-Workflow Readiness Checklist",
  description:
    "A 5-minute diagnostic for 2–50 person B2B service firms. Score which workflows are ready for safe, human-in-the-loop automation.",
};

export default function ChecklistPage() {
  return <ChecklistApp />;
}
