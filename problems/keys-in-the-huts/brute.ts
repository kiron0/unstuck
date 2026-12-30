function solve(input: string) {
  const [[n], ...huts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many huts for this way")
  const open = Array.from({ length: n }, (_, i) => i === 0)
  for (let round = 0; round < n; round++) {
    huts.forEach((keys, i) => {
      if (open[i]) for (const key of keys.slice(1)) open[key - 1] = true
    })
  }
  return `${open.filter(Boolean).length} ${open.indexOf(false) + 1}`
}
