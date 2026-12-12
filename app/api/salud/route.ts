import { NextResponse } from "next/server";
import { probarConexion } from "@/lib/db/salud";
import { chequearSalud } from "@/lib/salud";

// Sin sesión a propósito: lo llama el cron de Vercel y no devuelve datos.
// force-dynamic para que Next no lo cachee en el build y siempre toque la base.
export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const { status, body } = await chequearSalud(probarConexion);
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
