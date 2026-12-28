function solve(input: string) {
  const [, ...jars] = input.trim().split(/\s+/).map(Number)

  const seen = new Uint8Array(2 ** 20)
  let ending: number[] = []
  for (const jar of jars) {
    const next = [jar]
    for (const mix of ending) {
      if ((mix | jar) !== next[next.length - 1]) next.push(mix | jar)
    }
    ending = next
    for (const mix of ending) seen[mix] = 1
  }

  return seen.reduce((sum, mark) => sum + mark, 0)
}
