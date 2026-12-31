function solve(input: string) {
  const [[n], ...concerts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 300) throw new Error("Too many concerts for this way")
  const days = new Map<number, number>()
  const place = (concert: number, tried: Set<number>): boolean => {
    const [first, last] = concerts[concert]
    for (let day = first; day <= Math.min(last, first + n); day++) {
      if (tried.has(day)) continue
      tried.add(day)
      const other = days.get(day)
      if (other !== undefined && !place(other, tried)) continue
      days.set(day, concert)
      return true
    }
    return false
  }
  return String(concerts.filter((_, i) => place(i, new Set())).length)
}
