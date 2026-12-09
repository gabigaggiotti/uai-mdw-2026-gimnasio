import type { CSSProperties } from "react";
import type { ColorDeDisco } from "@/lib/disciplinas";
import { cn } from "@/lib/utils";

/** La variable CSS con el color de disco, para pasarla por style. */
export function estiloDeDisco(color: ColorDeDisco): CSSProperties {
  return { "--disco": `var(--disco-${color})` } as CSSProperties;
}

/**
 * La disciplina con su color de disco al lado. El color ayuda a reconocerla
 * de un vistazo, pero el nombre siempre está escrito: nunca se comunica
 * solo con color (spec, sección 7).
 */
export function MarcaDisciplina({
  disciplina,
  color,
  className,
}: {
  disciplina: string;
  color: ColorDeDisco;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)} style={estiloDeDisco(color)}>
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-[var(--disco)]" />
      <span className="break-words">{disciplina}</span>
    </span>
  );
}
