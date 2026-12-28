export interface Cost {
  name: string
  steps: string
  fits: boolean
}

const STEPS_PER_SECOND = 1e8

const words = new Intl.NumberFormat("en", { notation: "compact", compactDisplay: "long", maximumSignificantDigits: 2 })
const plain = new Intl.NumberFormat("en")

const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1))

export function budgetOf(body: string, seconds: number) {
  const limit = body.split("## Limits")[1]?.match(/\bn ≤ ([\d,]+)/)
  if (!limit) return
  const n = Number(limit[1].replaceAll(",", ""))
  const log = Math.log2(n)
  const costs: [string, number][] =
    n <= 25
      ? [["n²", n ** 2], ["2ⁿ × n", 2 ** n * n], ["n!", factorial(n)]]
      : n <= 40
        ? [["n⁴", n ** 4], ["2^(n/2) × n", 2 ** (n / 2) * n], ["2^n", 2 ** n]]
      : n <= 1000
        ? [["n²", n ** 2], ["n³", n ** 3], ["n⁴", n ** 4]]
        : n <= 1e9
          ? [["n", n], ["n log n", n * log], ["n²", n ** 2]]
          : [["log n", log], ["√n", Math.sqrt(n)], ["n", n]]
  return {
    n: limit[1],
    costs: costs.map(([name, steps]): Cost => ({
      name,
      steps: steps < 1e6 ? plain.format(Math.round(steps)) : words.format(steps),
      fits: steps <= seconds * STEPS_PER_SECOND,
    })),
  }
}
