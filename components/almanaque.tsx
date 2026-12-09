import { partesDeFecha } from "@/lib/utils";

/**
 * Una fecha dibujada como hoja de almanaque: día de la semana, número y
 * mes. Es decorativa para quien ve la pantalla; el lector de pantalla
 * recibe la fecha completa en el texto que la acompaña.
 */
export function Almanaque({ fecha }: { fecha: Date }) {
  const { semana, dia, mes } = partesDeFecha(fecha);
  return (
    <span
      aria-hidden="true"
      className="flex w-14 shrink-0 flex-col items-center overflow-hidden rounded-sm border bg-card text-center"
    >
      <span className="w-full bg-goma py-0.5 text-xs font-medium text-goma-foreground">{semana}</span>
      <span className="cifras pt-0.5 text-2xl font-bold leading-none">{dia}</span>
      <span className="pb-1 text-xs text-muted-foreground">{mes}</span>
    </span>
  );
}
