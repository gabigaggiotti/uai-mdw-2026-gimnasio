import Link from "next/link";
import { notFound } from "next/navigation";
import { requerirUsuario } from "@/lib/auth";
import { listarReservasDeCliente } from "@/lib/db/reservas";
import { formatearDia } from "@/lib/utils";
import { EstadoDeReserva } from "@/components/estado-reserva";
import { SinDatos } from "@/components/sin-datos";
import { Almanaque } from "@/components/almanaque";

export const metadata = { title: "Mis reservas — Gimnasio" };

/**
 * Mis reservas (paso 6 del flujo). La consulta lleva el id de la sesión
 * adentro, igual que GET /api/reservas: un cliente nunca ve las de otro.
 */
export default async function MisReservas() {
  const usuario = await requerirUsuario();
  // Solo un CLIENTE tiene reservas propias. Para otro rol la pantalla no
  // existe: mismo 404 que cualquier dirección que no le corresponde.
  if (usuario.rol !== "CLIENTE") notFound();

  const reservas = await listarReservasDeCliente(usuario.id);

  return (
    <section className="flex max-w-3xl flex-col gap-6">
      <h1 className="text-4xl font-bold leading-none sm:text-5xl">Mis reservas</h1>

      {reservas.length === 0 ? (
        <SinDatos
          titulo="Todavía no reservaste ninguna clase"
          descripcion="Cuando reserves un lugar en una clase, lo vas a ver acá y lo vas a poder cancelar."
          accion={{ href: "/", texto: "Ver la grilla" }}
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {reservas.map((reserva) => (
            <li key={reserva.id}>
              <Link
                href={`/reservas/${reserva.id}`}
                className="group flex items-center gap-4 rounded-md border bg-card p-3 transition-colors hover:border-foreground/40 hover:bg-accent"
              >
                <Almanaque fecha={reserva.fecha} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="break-words font-display text-xl font-bold leading-tight group-hover:underline">
                    {reserva.clase.nombre}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {formatearDia(reserva.fecha)}, de {reserva.clase.horaInicio} a {reserva.clase.horaFin}
                  </span>
                </span>
                <EstadoDeReserva estado={reserva.estado} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
