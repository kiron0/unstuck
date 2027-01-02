function solve(input: string) {
  const [[n, , minutes, change], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const neighbours: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of streets) {
    neighbours[a].push(b)
    neighbours[b].push(a)
  }

  function streetsFrom(start: number) {
    const count = new Array<number>(n + 1).fill(Infinity)
    count[start] = 0
    const queue = [start]
    for (const square of queue) {
      for (const next of neighbours[square]) {
        if (count[next] < Infinity) continue
        count[next] = count[square] + 1
        queue.push(next)
      }
    }
    return count
  }

  const fromStart = streetsFrom(1)
  const toMuseum = streetsFrom(n)
  const best = fromStart[n]
  const isLonger = streets.some(([a, b]) => fromStart[a] + toMuseum[b] === best || fromStart[b] + toMuseum[a] === best)

  let clock = 0
  for (let steps = best + (isLonger ? 1 : 2); steps > 0; steps--) {
    const changes = Math.floor(clock / change)
    if (changes % 2 === 1) clock = (changes + 1) * change
    clock += minutes
  }
  return clock
}
