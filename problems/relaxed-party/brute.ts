function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  if (n > 14) throw new Error("Too many guest lists for this way")
  let [most, fewest] = [0, 0]
  for (let list = 1; list < 1 << n; list++) {
    const guests = Array.from({ length: n }, (_, i) => i).filter((i) => list & (1 << i))
    if (guests.some((guest) => guest > 0 && guests.includes(data[n + guest - 1] - 1))) continue
    const fun = guests.reduce((sum, guest) => sum + data[guest], 0)
    if (fun > most || (fun === most && guests.length < fewest)) [most, fewest] = [fun, guests.length]
  }
  return `${most} ${fewest}`
}
