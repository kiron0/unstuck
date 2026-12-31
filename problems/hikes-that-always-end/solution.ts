function solve(input: string) {
  const [[n], ...trails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const before: number[][] = Array.from({ length: n + 1 }, () => [])
  const exits = Array<number>(n + 1).fill(0)
  for (const [from, to] of trails) {
    before[to].push(from)
    exits[from]++
  }

  const calm: number[] = []
  for (let hut = 1; hut <= n; hut++) if (!exits[hut]) calm.push(hut)
  for (const hut of calm) {
    for (const previous of before[hut]) {
      exits[previous]--
      if (exits[previous] === 0) calm.push(previous)
    }
  }

  calm.sort((a, b) => a - b)
  return calm.length ? `${calm.length}\n${calm.join(" ")}` : 0
}
