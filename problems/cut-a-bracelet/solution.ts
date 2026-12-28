function solve(input: string) {
  const [ring, order] = input.trim().split(/\s+/)
  const missing = new Int32Array(26)
  let wrong = 0
  const change = (bead: string, by: number) => {
    const colour = bead.charCodeAt(0) - 97
    if (missing[colour] === 0) wrong++
    missing[colour] += by
    if (missing[colour] === 0) wrong--
  }

  for (const bead of order) change(bead, 1)
  for (const bead of ring.slice(0, order.length)) change(bead, -1)

  let pieces = 0
  for (let start = 0; start < ring.length; start++) {
    if (wrong === 0) pieces++
    change(ring[start], 1)
    change(ring[(start + order.length) % ring.length], -1)
  }

  return pieces
}
