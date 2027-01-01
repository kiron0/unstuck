function solve(input: string) {
  const [length, a, b] = input.trim().split("\n")
  const n = Number(length)
  if (n > 1500) throw new Error("Too many strips for this way")
  let count = 0
  for (let cut = 1; cut < n; cut++) {
    for (const strip of [a.slice(0, cut) + b.slice(cut), b.slice(0, cut) + a.slice(cut)]) {
      if ([...strip].reverse().join("") === strip) count++
    }
  }
  return count
}
