import type { Metadata } from "next";
import IfemaLanding from "@/features/ifema/IfemaLanding";

export const metadata: Metadata = {
  title: "Ulpiano en IFEMA",
  description: "Deja tus datos y prueba Ulpiano.",
  robots: { index: false, follow: false },
};

export default function IfemaPage() {
  return <IfemaLanding />;
}
