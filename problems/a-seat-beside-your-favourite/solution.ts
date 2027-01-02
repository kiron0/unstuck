function solve(input: string) {
  const [[n], list] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const favourite = [0, ...list]
  const fans = new Int32Array(n + 1)
  for (const person of list) fans[person]++

  const chain = new Int32Array(n + 1).fill(1)
  const done = new Uint8Array(n + 1)
  const ends: number[] = []
  for (let person = 1; person <= n; person++) if (fans[person] === 0) ends.push(person)
  for (const person of ends) {
    const next = favourite[person]
    done[person] = 1
    chain[next] = Math.max(chain[next], chain[person] + 1)
    if (--fans[next] === 0) ends.push(next)
  }

  let largest = 0
  let pairs = 0
  for (let guest = 1; guest <= n; guest++) {
    let ring = 0
    for (let at = guest; !done[at]; at = favourite[at]) {
      done[at] = 1
      ring++
    }
    if (ring === 2) pairs += chain[guest] + chain[favourite[guest]]
    largest = Math.max(largest, ring)
  }
  return Math.max(largest, pairs)
}
