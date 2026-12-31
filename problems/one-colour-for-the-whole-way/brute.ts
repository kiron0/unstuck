function solve(input: string) {
  const [[n, q], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 1000000) throw new Error("Too many huts for this way")
  return lines
    .slice(n - 1, n - 1 + q)
    .map(([start, goal]) => {
      const links: number[][][] = Array.from({ length: n + 1 }, () => [])
      for (const [a, b, colour] of lines.slice(0, n - 1)) {
        links[a].push([b, colour])
        links[b].push([a, colour])
      }
      const from = new Map([[start, [0, 0]]])
      for (const [hut] of from) {
        for (const [next, colour] of links[hut]) if (!from.has(next)) from.set(next, [hut, colour])
      }
      const way: number[] = []
      for (let hut = goal; hut !== start; hut = from.get(hut)![0]) way.push(from.get(hut)![1])
      const same = way.map((colour) => way.filter((other) => other === colour).length)
      return way.length - Math.max(0, ...same)
    })
    .join("\n")
}
