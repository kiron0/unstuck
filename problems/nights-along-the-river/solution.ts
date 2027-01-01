function solve(input: string) {
  const [first, places] = input.trim().split("\n")
  const [n, least, most] = first.split(" ").map(Number)
  const possible = new Uint8Array(n)
  possible[0] = 1
  let near = 0
  let nights = 0
  for (let i = 1; i < n; i++) {
    near += possible[i - least] ?? 0
    near -= possible[i - most - 1] ?? 0
    if (near === 0 || places[i] === "#") continue
    possible[i] = 1
    nights++
  }
  return nights
}
