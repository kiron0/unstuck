function solve(input: string) {
  const [[n, k], eggs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many days for this way")
  let groups = 0
  let longest = 0
  for (let start = 0; start < n; start++) {
    let sum = 0
    for (let end = start; end < n; end++) {
      sum += eggs[end]
      if (sum % k) continue
      groups++
      longest = Math.max(longest, end - start + 1)
    }
  }
  return `${groups} ${longest}`
}
