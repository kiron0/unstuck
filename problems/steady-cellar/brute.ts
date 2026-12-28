function solve(input: string) {
  const [n, d, ...hours] = input.trim().split(/\s+/).map(Number)
  for (let length = n; length > 0; length--) {
    for (let start = 0; start + length <= n; start++) {
      const part = hours.slice(start, start + length)
      if (Math.max(...part) - Math.min(...part) <= d) return `${length} ${start + 1}`
    }
  }
}
