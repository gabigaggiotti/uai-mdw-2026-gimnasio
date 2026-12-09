import { notFound } from "next/navigation";
import { requerirUsuario } from "@/lib/auth";
import { contarReservasConfirmadas, obtenerClase } from "@/lib/db/clases";
import { NOMBRE_DIA, proximasFechas } from "@/lib/clases";
import { hayCupoDisponible } from "@/lib/reservas";
import { colorDeDisciplina } from "@/lib/disciplinas";
import { aIsoDia, formatearDia } from "@/lib/utils";
import { MarcaDisciplina, estiloDeDisco } from "@/components/marca-disciplina";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormularioReserva, type OpcionDeFecha } from "./reservar";

type Props = { params: Promise<{ id: string }> };

/**
 * Detalle de una clase (pasos 2 y 3 del flujo). La página PREPARA: verifica
 * quién mira, trae la clase y calcula las próximas fechas con su cupo, y se
 * lo pasa al formulario. La acción (acciones.ts) es la que DECIDE.
 */
export default async function DetalleDeClase({ params }: Props) {
  const usuario = await requerirUsuario();
  const { id } = await params;

  const clase = await obtenerClase(id);
  // Una clase dada de baja no se muestra en la grilla, y tampoco acá.
  if (!clase || !clase.activa) notFound();

  let opciones: OpcionDeFecha[] = [];
  if (usuario.rol === "CLIENTE") {
    const fechas = proximasFechas(clase.diaSemana, new Date());
    // Las consultas no dependen una de la otra: en paralelo, no en serie.
    const confirmadas = await Promise.all(fechas.map((fecha) => contarReservasConfirmadas(clase.id, fecha)));

    opciones = fechas.map((fecha, i) => {
      const ocupados = confirmadas[i] ?? 0;
      const libres = Math.max(clase.cupoMaximo - ocupados, 0);
      return {
        valor: aIsoDia(fecha),
        etiqueta: `${formatearDia(fecha)} — ${libres === 1 ? "1 lugar libre" : `${libres} lugares libres`}`,
        agotada: !hayCupoDisponible(clase.cupoMaximo, ocupados),
      };
    });
  }

  const color = colorDeDisciplina(clase.disciplina);

  return (
    <article className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start">
      <section
        style={estiloDeDisco(color)}
        className="overflow-hidden rounded-md border border-t-8 border-t-[var(--disco)] bg-card"
      >
        <div className="flex flex-col gap-3 p-6">
          <MarcaDisciplina disciplina={clase.disciplina} color={color} className="text-sm font-medium" />
          <h1 className="break-words text-4xl font-bold leading-none sm:text-5xl">{clase.nombre}</h1>
          <p className="cifras text-2xl font-semibold">
            {NOMBRE_DIA[clase.diaSemana]} de {clase.horaInicio} a {clase.horaFin}
          </p>
        </div>
        <dl className="grid gap-px border-t bg-border text-sm sm:grid-cols-3">
          <div className="bg-card px-6 py-4">
            <dt className="text-muted-foreground">Profesor</dt>
            <dd className="break-words font-medium">{clase.profesor.usuario.nombre}</dd>
          </div>
          <div className="bg-card px-6 py-4">
            <dt className="text-muted-foreground">Cupo por clase</dt>
            <dd className="font-medium">{clase.cupoMaximo} personas</dd>
          </div>
          <div className="bg-card px-6 py-4">
            <dt className="text-muted-foreground">Salón</dt>
            <dd className="break-words font-medium">{clase.salon ?? "Sin asignar"}</dd>
          </div>
        </dl>
      </section>

      {usuario.rol === "CLIENTE" ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Reservar un lugar</CardTitle>
            <CardDescription>
              Necesitás una suscripción vigente. Podés cancelar hasta 2 horas antes del inicio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormularioReserva claseId={clase.id} opciones={opciones} />
          </CardContent>
        </Card>
      ) : null}
    </article>
  );
}
