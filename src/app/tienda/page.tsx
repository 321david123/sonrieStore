"use client";

import { Suspense } from "react";
import TiendaContent from "./TiendaContent";

export default function TiendaPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-24 pb-20 flex items-center justify-center min-h-[50vh]">
          <div className="w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      }
    >
      <TiendaContent />
    </Suspense>
  );
}
