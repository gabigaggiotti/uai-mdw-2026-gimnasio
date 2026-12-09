/**
 * El color de disco de cada disciplina, para distinguirlas de un vistazo en
 * la grilla. Sin Prisma y sin Next: una función pura.
 *
 * La disciplina es texto libre (la carga el administrador), así que el
 * color sale del propio nombre: la misma disciplina siempre da el mismo
 * color, sin mayúsculas, tildes ni espacios de por medio, y no hace falta
 * guardar nada en la base.
 */
export const COLORES_DE_DISCO = ["rojo", "azul", "amarillo", "verde"] as const;

export type ColorDeDisco = (typeof COLORES_DE_DISCO)[number];

/** "  Yóga " y "yoga" son la misma disciplina. */
export function normalizarDisciplina(disciplina: string): string {
  return disciplina
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase();
}

export function colorDeDisciplina(disciplina: string): ColorDeDisco {
  let suma = 0;
  for (const letra of normalizarDisciplina(disciplina)) {
    suma = (suma * 31 + letra.charCodeAt(0)) >>> 0;
  }
  return COLORES_DE_DISCO[suma % COLORES_DE_DISCO.length] ?? "azul";
}
