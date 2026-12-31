function solve(input: string) {
  const [[n, m], needs, coats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 300 || m > 300) throw new Error("Too many children for this way")
  const wears = new Array<number>(m).fill(-1)
  const dress = (child: number, asked: Set<number>): boolean => {
    for (let coat = 0; coat < m; coat++) {
      if (coats[coat] < needs[child] || asked.has(coat)) continue
      asked.add(coat)
      if (wears[coat] >= 0 && !dress(wears[coat], asked)) continue
      wears[coat] = child
      return true
    }
    return false
  }
  return String(needs.filter((_, child) => dress(child, new Set())).length)
}
