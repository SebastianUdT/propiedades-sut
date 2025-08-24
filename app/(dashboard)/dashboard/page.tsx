"use client";

import { useState, useEffect } from "react";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { createClient } from "@/supabase/client";

type Property = {
  propiedad_id: number;
  dormitorios: number;
  banos: number;
  estacionamientos: number;
  superficie_util: number;
  total: number;
  direccion: string;
};

export default function DashboardPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 9;

  const supabase = createClient();

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("propiedades")
        .select("*")
        .order("propiedad_id", { ascending: true });

      if (error) {
        console.error(error);
      } else {
        setProperties(
          data.map((p: any) => ({
            propiedad_id: p.propiedad_id,
            dormitorios: p.dormitorios,
            banos: p.banos,
            estacionamientos: p.estacionamientos,
            superficie_util: Number(p.superficie_util),
            total: Number(p.total),
            direccion: `${p.region}, ${p.comuna}, ${p.calle} ${p.numero}`,
          }))
        );
      }
      setLoading(false);
    };

    fetchProperties();
  }, [supabase]);

  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProperties = properties.slice(startIndex, endIndex);

  const totalPages = Math.ceil(properties.length / itemsPerPage);

  if (loading) return <p>Cargando propiedades...</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Propiedades</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProperties.map((property) => (
          <PropertyCard key={property.propiedad_id} property={property} />
        ))}
      </div>

      <div className="flex justify-center items-center gap-4 mt-8">
        <Button
          variant="outline"
          size="sm"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ← Anterior
        </Button>
        <span className="text-gray-700">
          Página {page} de {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Siguiente →
        </Button>
      </div>
    </div>
  );
}
