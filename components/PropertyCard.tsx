"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";

type Property = {
  id: number;
  image?: string;
  dormitorios: number;
  banos: number;
  estacionamientos: number;
  superficieUtil: number;
  superficieTotal: number;
  direccion: string;
};


const colores = [
  "from-sky-300 to-sky-200",
  "from-emerald-300 to-emerald-200",
  "from-amber-300 to-amber-200",
  "from-pink-300 to-pink-200",
  "from-violet-300 to-violet-200",
];

export default function PropertyCard({ property }: { property: Property }) {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const next = () => setCarouselIndex((i) => (i + 1) % colores.length);

  return (
    <Card className="rounded-2xl shadow-md hover:shadow-lg transition p-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          {property.direccion}
        </CardTitle>
      </CardHeader>

      <CardContent>
        {/* Mini carrusel */}
        <div
          onClick={next}
          className={`w-full h-32 rounded-md mb-3 flex items-center justify-center text-gray-700 text-sm font-semibold cursor-pointer bg-gradient-to-r ${colores[carouselIndex]}`}
        >
          Foto {carouselIndex + 1}
        </div>

        {/* Info principal */}
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-700 mb-3">
          <p>🛏 {property.dormitorios} dorm</p>
          <p>🛁 {property.banos} baños</p>
          <p>🚗 {property.estacionamientos} estac.</p>
          <p>📐 {property.superficieUtil} m² útiles</p>
          <p>🏡 {property.superficieTotal} m² totales</p>
        </div>

        <Button asChild className="w-full">
          <Link href={`/propiedades/${property.propiedad_id}`}>
            Ver Detalles
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
