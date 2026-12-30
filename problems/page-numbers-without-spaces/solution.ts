function solve(input: string) {
  const [first, digits] = input.trim().split("\n")
  const k = Number(first)
  const n = digits.length
  const ways = new Array<number>(n + 1).fill(0)
  ways[0] = 1

  for (let start = 0; start < n; start++) {
    let page = 0
    for (let end = start; end < n; end++) {
      page = page * 10 + Number(digits[end])
      if (page < 1 || page > k) break
      ways[end + 1] = (ways[end + 1] + ways[start]) % 1000000007
    }
  }

  return ways[n]
}
