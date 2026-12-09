import { describe, expect, it } from "vitest";
import { COLORES_DE_DISCO, colorDeDisciplina, normalizarDisciplina } from "./disciplinas";

describe("colorDeDisciplina", () => {
  it("funciona: la misma disciplina da siempre el mismo color", () => {
    expect(colorDeDisciplina("Yoga")).toBe(colorDeDisciplina("Yoga"));
  });

  it("funciona: ignora mayúsculas, tildes y espacios", () => {
    expect(colorDeDisciplina("  Yóga ")).toBe(colorDeDisciplina("yoga"));
    expect(normalizarDisciplina("  Yóga ")).toBe("yoga");
  });

  it("borde: siempre devuelve uno de los cuatro colores, aun con texto vacío", () => {
    for (const disciplina of ["", "Cardio", "Fuerza", "Spinning", "Funcional", "Pilates"]) {
      expect(COLORES_DE_DISCO).toContain(colorDeDisciplina(disciplina));
    }
  });

  it("funciona: disciplinas distintas se reparten entre más de un color", () => {
    const colores = new Set(["Cardio", "Fuerza", "Yoga", "Spinning", "Funcional", "Pilates"].map(colorDeDisciplina));
    expect(colores.size).toBeGreaterThan(1);
  });
});
