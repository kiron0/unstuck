function solve(input: string) {
  const [[n], ...huts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const found = new Uint8Array(n + 1)
  const open = [1]
  found[1] = 1

  for (const hut of open) {
    const [, ...keys] = huts[hut - 1]
    for (const key of keys) {
      if (found[key]) continue
      found[key] = 1
      open.push(key)
    }
  }

  const locked = found.indexOf(0, 1)
  return `${open.length} ${Math.max(0, locked)}`
}
