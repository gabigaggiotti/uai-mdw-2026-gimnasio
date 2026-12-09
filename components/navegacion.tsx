import Link from "next/link";
import { signOut, type Rol, type UsuarioSesion } from "@/lib/auth";
import { MarcaGimnasio } from "@/components/marca-gimnasio";
import { Button } from "@/components/ui/button";

const NOMBRE_ROL: Record<Rol, string> = {
  CLIENTE: "Cliente",
  PROFESOR: "Profesor",
  ADMINISTRADOR: "Administrador",
};

const ESTILO_LINK =
  "rounded-sm px-1 py-0.5 text-sm font-medium text-goma-foreground/80 underline-offset-4 hover:text-goma-foreground hover:underline";

/**
 * La barra de la parte con sesión. Contesta las tres preguntas de la
 * clase 10: dónde estoy (el nombre del sistema, que lleva a la home),
 * quién soy acá (nombre y rol) y cómo me voy (Salir, siempre acá).
 *
 * Los links según el rol son cortesía, no seguridad: cada página y cada
 * acción vuelve a verificar el rol en el servidor.
 */
export function Navegacion({ usuario }: { usuario: UsuarioSesion }) {
  async function salir() {
    "use server";
    await signOut({ redirectTo: "/ingresar" });
  }

  return (
    <header className="bg-goma text-goma-foreground">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/" className="rounded-sm">
            <MarcaGimnasio />
          </Link>
          <Link href="/" className={ESTILO_LINK}>
            Grilla
          </Link>
          {usuario.rol === "CLIENTE" ? (
            <Link href="/reservas" className={ESTILO_LINK}>
              Mis reservas
            </Link>
          ) : null}
          {usuario.rol === "ADMINISTRADOR" ? (
            <Link href="/admin/clases/nueva" className={ESTILO_LINK}>
              Nueva clase
            </Link>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm">
            <span className="sr-only">Sesión iniciada como </span>
            {usuario.nombre}
          </span>
          <span className="rounded-sm border border-goma-foreground/30 px-2 py-0.5 text-xs font-medium">
            {NOMBRE_ROL[usuario.rol]}
          </span>
          <form action={salir}>
            <Button
              type="submit"
              variant="outline"
              size="sm"
              className="border-goma-foreground/30 bg-transparent text-goma-foreground hover:bg-goma-foreground/10 hover:text-goma-foreground"
            >
              Salir
            </Button>
          </form>
        </div>
      </nav>
    </header>
  );
}
