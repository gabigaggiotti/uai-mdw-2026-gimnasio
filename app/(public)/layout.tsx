import { MarcaGimnasio } from "@/components/marca-gimnasio";

// Layout de las pantallas sin sesión: un encabezado y nada más. No hay
// barra ni "Salir" porque acá no hay nadie logueado.
export default function LayoutPublico({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="bg-goma text-goma-foreground">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <MarcaGimnasio />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-16">{children}</main>
    </>
  );
}
