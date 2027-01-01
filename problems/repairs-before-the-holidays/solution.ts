function solve(input: string) {
  const [[n, , k], ...rules] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const before = new Array<number>(n).fill(0)
  for (const [a, b] of rules) before[b - 1] |= 1 << (a - 1)

  const full = (1 << n) - 1
  const sizes = new Uint8Array(full + 1)
  for (let set = 1; set <= full; set++) sizes[set] = sizes[set >> 1] + (set & 1)

  function open(done: number) {
    let jobs = 0
    for (let job = 0; job < n; job++) {
      const ready = (done & before[job]) === before[job]
      if (ready && !((done >> job) & 1)) jobs |= 1 << job
    }
    return jobs
  }

  const seen = new Uint8Array(full + 1)
  let wave = [0]
  let days = 0
  while (!seen[full]) {
    const next: number[] = []
    for (const done of wave) {
      const jobs = open(done)
      const count = Math.min(k, sizes[jobs])
      for (let part = jobs; part > 0; part = (part - 1) & jobs) {
        if (sizes[part] !== count || seen[done | part]) continue
        seen[done | part] = 1
        next.push(done | part)
      }
    }
    wave = next
    days++
  }

  return days
}
