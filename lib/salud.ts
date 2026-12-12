/**
 * Estado de salud del sistema, para /api/salud.
 *
 * Supabase pausa el proyecto gratuito después de 7 días sin uso, y con la base
 * pausada la grilla muestra "No pudimos cargar esta pantalla". El cron de
 * Vercel (vercel.json) llama a /api/salud una vez por día: esa consulta cuenta
 * como uso y la base no se pausa.
 */

export type EstadoDeSalud =
  | { status: 200; body: { estado: "ok" } }
  | { status: 503; body: { estado: "sin base" } };

export const TIEMPO_MAXIMO_MS = 5000;

export async function chequearSalud(
  probarBase: () => Promise<unknown>,
  tiempoMaximoMs: number = TIEMPO_MAXIMO_MS,
): Promise<EstadoDeSalud> {
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  const vencimiento = new Promise<never>((_, rechazar) => {
    temporizador = setTimeout(
      () => rechazar(new Error(`La base no respondió en ${tiempoMaximoMs} ms`)),
      tiempoMaximoMs,
    );
  });

  try {
    await Promise.race([probarBase(), vencimiento]);
    return { status: 200, body: { estado: "ok" } };
  } catch (error) {
    console.error("GET /api/salud", error);
    return { status: 503, body: { estado: "sin base" } };
  } finally {
    clearTimeout(temporizador);
  }
}
