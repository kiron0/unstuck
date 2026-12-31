function solve(input: string) {
  const [[n, start, k], ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const friends: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of pairs) {
    friends[a].push(b)
    friends[b].push(a)
  }

  let wave = [[start, 0]]
  for (let day = 1; day <= k && wave.length > 0; day++) {
    const next: number[][] = []
    for (const [person, teller] of wave) {
      for (const friend of friends[person]) {
        if (friend !== teller) next.push([friend, person])
      }
    }
    wave = next
  }

  return wave.length ? wave.map(([person]) => person).sort((a, b) => a - b).join(" ") : "-"
}
