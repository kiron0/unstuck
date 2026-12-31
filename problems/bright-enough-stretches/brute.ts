function solve(input: string) {
  const [[n, k], switches] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many switches for this way")
  let stretches = 0
  for (let start = 0; start < n; start++) {
    let light = 0
    for (let end = start; end < n; end++) {
      light ^= switches[end]
      if (light >= k) stretches++
    }
  }
  return stretches
}
