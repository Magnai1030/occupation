import type { Metadata } from "next";
import Story from "@/components/Story";

export const metadata: Metadata = {
  title: "Batmagnai · Software Engineer — Presentation",
};

export default function PresentPage() {
  return <Story mode="present" />;
}
