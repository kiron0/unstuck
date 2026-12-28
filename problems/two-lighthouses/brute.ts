function solve(input: string) {
  const [, ...nights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return nights
    .map(([a, p, b, q]) => {
      if (q > 100000) throw new Error("Too many flashes for this way")
      for (let flash = 0; flash < q; flash++) {
        const second = a + flash * p
        if (second >= b && (second - b) % q === 0) return second
      }
      return -1
    })
    .join("\n")
}
