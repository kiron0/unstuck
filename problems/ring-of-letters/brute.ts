function solve(input: string) {
  const ring = input.trim()
  if (ring.length > 1500) throw new Error("Too many letters for this way")
  const words = Array.from({ length: ring.length }, (_, start) => ring.slice(start) + ring.slice(0, start))
  const best = words.reduce((one, other) => (other < one ? other : one))
  return `${words.indexOf(best) + 1} ${words.filter((word) => word === best).length}`
}
