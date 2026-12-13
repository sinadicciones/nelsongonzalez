/**
 * Antes: efecto magnético que desplazaba el CTA hacia el puntero.
 * Desactivado por decisión de Nelson: el puntero y los botones se comportan como el sistema,
 * sin animaciones que puedan sentirse lentas. Se mantiene el componente para no tocar cada CTA.
 */
export function Magnetic({ children }: { children: React.ReactNode; strength?: number }) {
  return <>{children}</>;
}
