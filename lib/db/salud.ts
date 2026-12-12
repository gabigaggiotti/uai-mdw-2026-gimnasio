import { prisma } from "@/lib/db/client";

/**
 * Consulta mínima para saber si la base responde. No lee ninguna tabla:
 * solo confirma que hay conexión.
 */
export async function probarConexion(): Promise<void> {
  await prisma.$queryRaw`SELECT 1`;
}
