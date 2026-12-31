function pairsBelow(limit: number, angles: Float64Array) {
  let total = 0
  let ahead = 0
  for (let i = 0; i < angles.length / 2; i++) {
    while (angles[ahead] - angles[i] < limit) ahead++
    total += ahead - i
  }
  return total
}

function solve(input: string) {
  const [[n], ...pins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const quarter = Math.PI / 2
  const tiny = 1e-9

  let right = 0
  let obtuse = 0
  let flat = 0
  for (const pin of pins) {
    const once = Float64Array.from(
      pins.filter((other) => other !== pin),
      ([x, y]) => Math.atan2(y - pin[1], x - pin[0]),
    ).sort()
    const angles = new Float64Array(2 * once.length)
    angles.set(once)
    angles.set(once.map((angle) => angle + 4 * quarter), once.length)

    const acutePairs = pairsBelow(quarter - tiny, angles)
    const rightPairs = pairsBelow(quarter + tiny, angles)
    const obtusePairs = pairsBelow(2 * quarter - tiny, angles)
    const flatPairs = pairsBelow(2 * quarter + tiny, angles)
    right += rightPairs - acutePairs
    obtuse += obtusePairs - rightPairs
    flat += flatPairs - obtusePairs
  }

  const all = (n * (n - 1) * (n - 2)) / 6
  const acute = all - right - obtuse - flat / 2
  return `${acute} ${right} ${obtuse}`
}
