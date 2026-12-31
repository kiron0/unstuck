function solve(input: string) {
  const [[n], ...doors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: [number, number][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, flip] of doors) {
    links[a].push([b, flip])
    links[b].push([a, flip])
  }

  const notes = new Int32Array(n + 1).fill(-1)
  notes[1] = 0
  const rooms = [1]
  for (const room of rooms) {
    for (const [next, flip] of links[room]) {
      if (notes[next] >= 0) continue
      notes[next] = notes[room] ^ flip
      rooms.push(next)
    }
  }

  const basis = new Int32Array(30)
  for (const [a, b, flip] of doors) {
    let ring = notes[a] ^ notes[b] ^ flip
    while (ring) {
      const digit = 31 - Math.clz32(ring)
      if (basis[digit] === 0) {
        basis[digit] = ring
        break
      }
      ring ^= basis[digit]
    }
  }

  let display = notes[n]
  for (const ring of basis.reverse()) {
    display = Math.min(display, display ^ ring)
  }

  return String(display)
}
