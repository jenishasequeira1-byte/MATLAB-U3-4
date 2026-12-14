// High-precision Lanczos approximation for Gamma(z) supporting positive and negative real numbers
const LANCZOS_COEFFS = [
  0.99999999999980993,
  676.5203681218851,
  -1259.1392167224028,
  771.32342877765313,
  -176.61502916214059,
  12.507343278686905,
  -0.13857109526572012,
  9.9843695780195716e-6,
  1.5056327351493116e-7,
];

export function gammaFn(z: number): number {
  if (Number.isNaN(z)) return NaN;
  // Poles at 0 and negative integers
  if (z <= 0 && Math.abs(z - Math.round(z)) < 1e-9) {
    return Infinity;
  }
  if (z < 0.5) {
    // Euler reflection formula: Gamma(z) * Gamma(1 - z) = pi / sin(pi * z)
    return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z));
  }
  const tZ = z - 1;
  let x = LANCZOS_COEFFS[0];
  for (let i = 1; i < LANCZOS_COEFFS.length; i++) {
    x += LANCZOS_COEFFS[i] / (tZ + i);
  }
  const t = tZ + 7.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, tZ + 0.5) * Math.exp(-t) * x;
}

export function betaFn(m: number, n: number): number {
  if (m <= 0 || n <= 0) return Infinity;
  return (gammaFn(m) * gammaFn(n)) / gammaFn(m + n);
}

export function factorialInt(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Exact J_{1/2}(x) = sqrt(2 / (pi * x)) * sin(x)
export function besselHalfExact(x: number): number {
  if (x <= 1e-8) return 0;
  return Math.sqrt(2 / (Math.PI * x)) * Math.sin(x);
}

// Truncated series for J_{1/2}(x) up to k = N (so N+1 terms)
export function besselHalfSeries(x: number, N: number): number {
  if (x <= 1e-8) return 0;
  const n = 0.5;
  let sum = 0;
  for (let k = 0; k <= N; k++) {
    const sign = k % 2 === 0 ? 1 : -1;
    const term =
      (sign * Math.pow(x / 2, 2 * k + n)) /
      (factorialInt(k) * gammaFn(k + n + 1));
    sum += term;
  }
  return sum;
}

// Power series for cos(x) up to degree N (even N)
export function powerSeriesCos(x: number, maxN: number): number {
  let sum = 0;
  for (let k = 0; k <= maxN; k += 2) {
    const sign = (k / 2) % 2 === 0 ? 1 : -1;
    sum += (sign * Math.pow(x, k)) / factorialInt(k);
  }
  return sum;
}
