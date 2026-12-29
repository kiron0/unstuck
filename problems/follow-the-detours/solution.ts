function solve(input: string) {
  const [n, ...links] = input.trim().split(/\s+/).map(Number)
  const next = [0]
  const detour = [0]
  for (let i = 0; i < 2 * n; i += 2) {
    next.push(links[i])
    detour.push(links[i + 1])
  }

  const order: number[] = []
  for (let note = 1; note; note = next[note]) {
    order.push(note)
    if (!detour[note]) continue

    let end = detour[note]
    while (next[end]) end = next[end]
    next[end] = next[note]
    next[note] = detour[note]
  }

  return order.join(" ")
}
