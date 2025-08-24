"use client";

import React, { useState } from "react";
import { useClientFetch } from "@/hooks/use-client-fetch";
import Link from "next/link";

type Propiedad = {
  propiedad_id: number;
  titulo?: string;
  descripcion?: string;
  precio?: number;
  calle?: string;
  numero?: string;
  comuna?: string;
  region?: string;
  dormitorios?: number;
  banos?: number;
  estacionamientos?: number;
  bodegas?: number;
  superficie_util?: number;
  terraza?: number;
  total?: number;
  amoblado?: string;
  destino_arriendo?: string;
  naturaleza_propiedad?: string;
};

// Colores más suaves (pastel)
const colores = [
  "from-sky-300 to-sky-200",
  "from-emerald-300 to-emerald-200",
  "from-amber-300 to-amber-200",
  "from-pink-300 to-pink-200",
  "from-violet-300 to-violet-200",
];

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const { data, isLoading, error } = useClientFetch<Propiedad>(
    "propiedad-detalle",
    "propiedades",
    0,
    (query) => query.eq("propiedad_id", id)
  );

  if (isLoading) return <p className="p-6">Cargando...</p>;
  if (error) return <p className="p-6">Error: {(error as Error).message}</p>;
  if (!data || data.length === 0)
    return <p className="p-6">No se encontró la propiedad</p>;

  const propiedad = data[0];

  const prev = () =>
    setCarouselIndex((i) => (i === 0 ? colores.length - 1 : i - 1));
  const next = () =>
    setCarouselIndex((i) => (i === colores.length - 1 ? 0 : i + 1));

  return (
    <div className="p-6 space-y-8 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      {/* Carrusel */}
      {/* Carrusel */}
<div className="relative">
  <div className="absolute inset-y-0 -left-12 flex items-center pl-2">
    <button
      onClick={prev}
      className="bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full shadow-md transition-all"
    >
      ←
    </button>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
    {[0, 1].map((offset) => {
      const colorIndex = (carouselIndex + offset) % colores.length;
      return (
        <div
          key={offset}
          className={`h-72 rounded-xl shadow-md bg-gradient-to-r ${colores[colorIndex]} flex items-center justify-center text-gray-700 text-xl font-semibold`}
        >
          Foto {colorIndex + 1}
        </div>
      );
    })}
  </div>

  <div className="absolute inset-y-0 -right-12 flex items-center pr-2">
    <button
      onClick={next}
      className="bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full shadow-md transition-all"
    >
      →
    </button>
  </div>
</div>


      {/* Datos de la propiedad */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          {
            label: "Dirección",
            value: `${propiedad.calle} ${propiedad.numero}, ${propiedad.comuna}, ${propiedad.region}`,
          },
          { label: "Precio", value: `$${propiedad.precio}` },
          { label: "Dormitorios", value: propiedad.dormitorios },
          { label: "Baños", value: propiedad.banos },
          { label: "Estacionamientos", value: propiedad.estacionamientos },
          { label: "Bodegas", value: propiedad.bodegas },
          { label: "Superficie útil", value: `${propiedad.superficie_util} m²` },
          { label: "Terraza", value: `${propiedad.terraza} m²` },
          { label: "Total", value: `${propiedad.total} m²` },
          { label: "Amoblado", value: propiedad.amoblado },
          { label: "Destino arriendo", value: propiedad.destino_arriendo },
          { label: "Naturaleza", value: propiedad.naturaleza_propiedad },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white shadow-sm rounded-lg p-3 flex flex-col items-center justify-center hover:shadow-md transition-shadow"
          >
            <span className="font-semibold text-gray-600 text-xs">
              {item.label}
            </span>
            <span className="mt-1 text-sm text-gray-900">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Botones con más contraste */}
      <div className="flex justify-center gap-6 mt-8">
        <Link
          href="/dashboard"
          className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white px-6 py-2 rounded-full shadow-md font-medium transition-all"
        >
          Dashboard
        </Link>
        <Link
          href={`/contacto?id=${propiedad.propiedad_id}`}
          className="bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white px-6 py-2 rounded-full shadow-md font-medium transition-all"
        >
          Contacto
        </Link>
      </div>
    </div>
  );
}
