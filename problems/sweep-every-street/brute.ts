function solve(input: string) {
  const [[n, m], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 11) throw new Error("Too many streets for this way")
  const states = n << m
  const length = new Array<number>(states).fill(Infinity)
  const done = new Array<boolean>(states).fill(false)
  length[0] = 0
  for (;;) {
    let state = -1
    for (let i = 0; i < states; i++) if (!done[i] && length[i] < Infinity && (state < 0 || length[i] < length[state])) state = i
    done[state] = true
    const place = state >> m
    const clean = state & ((1 << m) - 1)
    if (place === 0 && clean === (1 << m) - 1) return String(length[state])
    streets.forEach(([a, b, l], i) => {
      if (a - 1 !== place && b - 1 !== place) return
      const next = ((a - 1 === place ? b - 1 : a - 1) << m) | clean | (1 << i)
      length[next] = Math.min(length[next], length[state] + l)
    })
  }
}
