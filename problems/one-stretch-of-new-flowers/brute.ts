function solve(input: string) {
  const [[n, m], flowers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("The bed is too long for this way")
  for (let length = 0; ; length++) {
    for (let from = 0; from + length <= n; from++) {
      const rest = [...flowers.slice(0, from), ...flowers.slice(from + length)]
      const counts = Array.from({ length: m }, (_, kind) => rest.filter((flower) => flower === kind + 1).length)
      if (Math.max(...counts) <= n / m) return String(length)
    }
  }
}
