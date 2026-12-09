import { requerirUsuario } from "@/lib/auth";
import { listarClases } from "@/lib/db/clases";
import { NOMBRE_DIA, type DiaSemana } from "@/lib/clases";
import { colorDeDisciplina } from "@/lib/disciplinas";
import { BuscadorClases, type DiaDeLaGrilla, type FilaClase } from "@/components/buscador-clases";
import { SinDatos } from "@/components/sin-datos";

export const metadata = { title: "Grilla semanal — Gimnasio" };

/**
 * La home: la grilla semanal (paso 2 del flujo, docs/spec.md sección 5).
 *
 * Server Component: lee la base directo por lib/db/, sin fetch a la API
 * propia. Si la consulta falla, el error sube hasta app/(app)/error.tsx;
 * mientras carga, se ve app/(app)/loading.tsx.
 */
export default async function Grilla() {
  const usuario = await requerirUsuario();
  const clases = await listarClases();

  const encabezado = (
    <div className="flex flex-col gap-1">
      <h1 className="text-4xl font-bold leading-none sm:text-5xl">Grilla semanal</h1>
      <p className="max-w-prose text-muted-foreground">
        {usuario.rol === "CLIENTE"
          ? "Elegí una clase para ver sus próximas fechas y reservar tu lugar."
          : "Las clases activas de la semana."}
      </p>
    </div>
  );

  if (clases.length === 0) {
    return (
      <section className="flex flex-col gap-6">
        {encabezado}
        <SinDatos
          titulo="Todavía no hay clases en la grilla"
          descripcion={
            usuario.rol === "ADMINISTRADOR"
              ? "Cargá la primera clase para que los clientes puedan reservar."
              : "El gimnasio todavía no publicó clases. Volvé a mirar en unos días."
          }
          accion={
            usuario.rol === "ADMINISTRADOR" ? { href: "/admin/clases/nueva", texto: "Cargar una clase" } : undefined
          }
        />
      </section>
    );
  }

  // El orden de la semana es el del enum: de lunes a domingo.
  const dias: DiaDeLaGrilla[] = (Object.keys(NOMBRE_DIA) as DiaSemana[]).map((dia) => ({
    nombre: NOMBRE_DIA[dia],
  }));

  const filas: FilaClase[] = clases.map((clase) => ({
    id: clase.id,
    nombre: clase.nombre,
    disciplina: clase.disciplina,
    color: colorDeDisciplina(clase.disciplina),
    profesor: clase.profesor.usuario.nombre,
    dia: NOMBRE_DIA[clase.diaSemana],
    horaInicio: clase.horaInicio,
    horaFin: clase.horaFin,
    cupo: `Cupo de ${clase.cupoMaximo} personas`,
  }));

  return (
    <section className="flex flex-col gap-6">
      {encabezado}
      <BuscadorClases clases={filas} dias={dias} />
    </section>
  );
}
