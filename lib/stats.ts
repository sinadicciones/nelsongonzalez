/** Estadística del A/B: prueba z de dos proporciones (bilateral). Funciones puras. */

function erf(x: number) {
  // Abramowitz y Stegun 7.1.26
  const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}
const phi = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2));

export type AB = { nA: number; cA: number; nB: number; cB: number };

export function twoProportion({ nA, cA, nB, cB }: AB) {
  const pA = nA ? cA / nA : 0, pB = nB ? cB / nB : 0;
  const p = nA + nB ? (cA + cB) / (nA + nB) : 0;
  const se = Math.sqrt(p * (1 - p) * (1 / (nA || 1) + 1 / (nB || 1)));
  const z = se > 0 ? (pB - pA) / se : 0;
  const pValue = se > 0 ? 2 * (1 - phi(Math.abs(z))) : 1;
  const lift = pA > 0 ? (pB - pA) / pA : null;
  return { pA, pB, z, pValue, lift };
}

export type Verdict = { state: "insuficiente" | "sin-diferencia" | "ganador"; winner?: "A" | "B"; text: string };

export function verdict(ab: AB, minPerVariant: number, alpha: number): Verdict {
  const r = twoProportion(ab);
  if (ab.nA < minPerVariant || ab.nB < minPerVariant) {
    const falta = Math.max(0, minPerVariant - Math.min(ab.nA, ab.nB));
    return { state: "insuficiente", text: `Muestra insuficiente: faltan al menos ${falta} sesiones en la variante más chica para leer el resultado.` };
  }
  if (r.pValue >= alpha) return { state: "sin-diferencia", text: `Sin diferencia significativa (p = ${r.pValue.toFixed(3).replace(".", ",")}). Por ahora, ninguna variante gana.` };
  const winner = r.pB > r.pA ? "B" : "A";
  return { state: "ganador", winner, text: `La variante ${winner} convierte mejor (p = ${r.pValue.toFixed(3).replace(".", ",")}).` };
}
