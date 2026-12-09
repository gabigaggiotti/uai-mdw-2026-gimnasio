/**
 * El nombre del sistema con su marca: un disco visto de frente. Es la
 * misma pieza en la barra con sesión y en la pantalla de ingreso.
 */
export function MarcaGimnasio() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0">
        <circle cx="12" cy="12" r="11" fill="var(--disco-azul)" />
        <circle cx="12" cy="12" r="7" fill="none" stroke="var(--goma)" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="2.6" fill="var(--goma-foreground)" />
      </svg>
      <span className="font-display text-xl font-bold tracking-wide">Gimnasio</span>
    </span>
  );
}
