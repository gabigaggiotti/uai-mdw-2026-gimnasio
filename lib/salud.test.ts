import { afterEach, describe, expect, it, vi } from "vitest";
import { chequearSalud } from "./salud";

describe("chequearSalud", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("responde 200 cuando la base contesta", async () => {
    const resultado = await chequearSalud(async () => undefined);
    expect(resultado).toEqual({ status: 200, body: { estado: "ok" } });
  });

  it("responde 503 cuando la consulta falla", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const resultado = await chequearSalud(async () => {
      throw new Error("Can't reach database server");
    });
    expect(resultado).toEqual({ status: 503, body: { estado: "sin base" } });
  });

  it("responde 503 cuando la base tarda más que el tiempo máximo", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const nuncaContesta = () => new Promise<never>(() => {});
    const resultado = await chequearSalud(nuncaContesta, 10);
    expect(resultado).toEqual({ status: 503, body: { estado: "sin base" } });
  });

  it("no expone el detalle del error en la respuesta", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const resultado = await chequearSalud(async () => {
      throw new Error("password authentication failed for user postgres");
    });
    expect(JSON.stringify(resultado.body)).not.toContain("password");
  });
});
