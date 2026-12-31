function solve(input: string) {
  const [[n], ...doors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 40 || doors.some(([, , flip]) => flip > 127)) throw new Error("Too many numbers for this way")
  const seen = new Set([128])
  for (const place of seen) {
    const room = place >> 7
    for (const [a, b, flip] of doors) {
      if (a === room) seen.add((b << 7) | ((place & 127) ^ flip))
      if (b === room) seen.add((a << 7) | ((place & 127) ^ flip))
    }
  }
  let best = 0
  while (!seen.has((n << 7) | best)) best++
  return String(best)
}
