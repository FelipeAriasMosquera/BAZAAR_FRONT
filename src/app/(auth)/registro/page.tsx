import type { Metadata } from "next";
import { RegistroForm } from "@/features/auth/components/RegistroForm";
import { RegistroPromoPanel } from "@/features/auth/components/RegistroPromoPanel";

export const metadata: Metadata = {
  title: "Crear cuenta | Bazaar",
};

export default function RegistroPage() {
  return (
    <div className="mx-auto grid w-full max-w-7xl flex-1 gap-12 px-6 py-8 lg:grid-cols-2 lg:items-center">
      <RegistroPromoPanel />
      <div className="flex justify-center lg:justify-start">
        <RegistroForm />
      </div>
    </div>
  );
}