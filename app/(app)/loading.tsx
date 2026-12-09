import { Skeleton } from "@/components/ui/skeleton";

// El esqueleto de la grilla: el título, el buscador y la pizarra de siete
// días. No tiene que ser exacto, tiene que ocupar el mismo lugar.
export default function CargandoGrilla() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Cargando">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-11 w-64 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <Skeleton className="h-10 w-full max-w-md" />
      <div className="grid gap-2 lg:grid-cols-7">
        {Array.from({ length: 7 }, (_, i) => (
          <Skeleton key={i} className="h-24 w-full lg:h-64" />
        ))}
      </div>
    </div>
  );
}
