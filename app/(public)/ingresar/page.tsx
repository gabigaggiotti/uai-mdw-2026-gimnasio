import { redirect } from "next/navigation";
import { obtenerUsuario, signIn } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Ingresar — Gimnasio" };

// Una barra cargada con un disco de cada color: los mismos colores que
// distinguen las disciplinas en la grilla. Pura ilustración.
function BarraCargada() {
  const discos = [
    { color: "var(--disco-rojo)", alto: 150 },
    { color: "var(--disco-azul)", alto: 132 },
    { color: "var(--disco-amarillo)", alto: 114 },
    { color: "var(--disco-verde)", alto: 96 },
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 400 170" className="w-full max-w-md">
      <rect x="4" y="80" width="392" height="10" rx="2" fill="var(--input)" />
      <rect x="104" y="68" width="14" height="34" rx="2" fill="var(--foreground)" />
      <rect x="282" y="68" width="14" height="34" rx="2" fill="var(--foreground)" />
      {discos.map(({ color, alto }, i) => (
        <g key={color} fill={color}>
          <rect x={88 - i * 16} y={85 - alto / 2} width="14" height={alto} rx="3" />
          <rect x={298 + i * 16} y={85 - alto / 2} width="14" height={alto} rx="3" />
        </g>
      ))}
    </svg>
  );
}

export default async function Ingresar() {
  // Quien ya tiene sesión no tiene nada que hacer acá.
  if (await obtenerUsuario()) redirect("/");

  async function ingresarConGoogle() {
    "use server";
    await signIn("google", { redirectTo: "/" });
  }

  return (
    <div className="grid items-center gap-10 lg:min-h-[60vh] lg:grid-cols-2">
      <div className="flex max-w-lg flex-col gap-5">
        <h1 className="text-5xl font-bold leading-[0.95] sm:text-6xl">Reservá tu lugar en las clases</h1>
        <p className="text-lg text-muted-foreground">
          Consultá la grilla semanal, reservá un lugar en la clase que quieras y cancelalo si no podés ir.
        </p>
        <form action={ingresarConGoogle}>
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Ingresar con Google
          </Button>
        </form>
      </div>
      <div className="flex justify-center">
        <BarraCargada />
      </div>
    </div>
  );
}
