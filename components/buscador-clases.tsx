"use client";

/**
 * El único componente de la grilla que corre en el navegador. Es de
 * cliente porque tiene que acordarse de lo que se escribió entre una
 * tecla y la otra (estado). Filtra sin pedirle nada al servidor: las
 * clases ya llegaron con el HTML, y son pocas (lib/db/ trae como mucho 100).
 *
 * Resuelve el estado SIN RESULTADOS, que el servidor no puede saber porque
 * no sabe qué se escribió. El estado VACÍO lo resuelve la página.
 *
 * La grilla se dibuja como la pizarra de horarios del gimnasio: una
 * columna por día en pantallas anchas y una fila por día en el teléfono.
 */
import Link from "next/link";
import { useState } from "react";
import type { ColorDeDisco } from "@/lib/disciplinas";
import { MarcaDisciplina, estiloDeDisco } from "@/components/marca-disciplina";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Texto ya formateado en el servidor: al navegador no le queda ninguna
// cuenta que rehacer y no puede dar distinto (clase 8).
export type FilaClase = {
  id: string;
  nombre: string;
  disciplina: string;
  color: ColorDeDisco;
  profesor: string;
  dia: string;
  horaInicio: string;
  horaFin: string;
  cupo: string;
};

export type DiaDeLaGrilla = { nombre: string };

export function BuscadorClases({ clases, dias }: { clases: FilaClase[]; dias: DiaDeLaGrilla[] }) {
  const [texto, setTexto] = useState("");

  const termino = texto.trim().toLowerCase();
  const visibles = termino
    ? clases.filter((c) =>
        [c.nombre, c.disciplina, c.profesor, c.dia].some((campo) => campo.toLowerCase().includes(termino)),
      )
    : clases;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex max-w-md flex-col gap-1.5">
        <Label htmlFor="buscar-clase">Buscar clase</Label>
        <Input
          id="buscar-clase"
          type="search"
          placeholder="Nombre, disciplina, profesor o día"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
      </div>

      {visibles.length === 0 ? (
        <p role="status" className="rounded-md border border-dashed bg-card p-5 text-sm text-muted-foreground">
          Ninguna clase coincide con &ldquo;{texto.trim()}&rdquo;. Probá con otra palabra o borrá la búsqueda para ver
          la grilla completa.
        </p>
      ) : (
        <ol className="grid gap-px overflow-hidden rounded-md border bg-border lg:grid-cols-7">
          {dias.map((dia) => {
            const delDia = visibles
              .filter((clase) => clase.dia === dia.nombre)
              .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
            // Buscando, los días sin coincidencias no suman nada: se ocultan.
            if (termino && delDia.length === 0) return null;

            return (
              <li key={dia.nombre} className="flex flex-col bg-card lg:min-h-64">
                <h2 className="border-b bg-secondary px-3 py-2 text-base font-bold">{dia.nombre}</h2>
                {delDia.length === 0 ? (
                  <p className="px-3 py-3 text-sm text-muted-foreground">Sin clases</p>
                ) : (
                  <ul className="grid gap-2 p-2 sm:grid-cols-2 lg:grid-cols-1">
                    {delDia.map((clase) => (
                      <li key={clase.id}>
                        <Link
                          href={`/clases/${clase.id}`}
                          style={estiloDeDisco(clase.color)}
                          className="group flex h-full flex-col gap-1 rounded-sm border border-l-4 border-l-[var(--disco)] bg-background px-3 py-2.5 transition-colors hover:border-foreground/40 hover:border-l-[var(--disco)] hover:bg-accent"
                        >
                          <span className="cifras text-lg font-semibold leading-none">
                            {clase.horaInicio}
                            <span className="text-muted-foreground"> a {clase.horaFin}</span>
                          </span>
                          <h3 className="break-words text-xl font-bold leading-tight group-hover:underline">
                            {clase.nombre}
                          </h3>
                          <MarcaDisciplina disciplina={clase.disciplina} color={clase.color} className="text-sm" />
                          <span className="text-sm text-muted-foreground">{clase.profesor}</span>
                          <span className="text-xs text-muted-foreground">{clase.cupo}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
