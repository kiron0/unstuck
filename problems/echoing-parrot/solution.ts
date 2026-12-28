function solve(input: string) {
  const heard = input.trim()
  const n = heard.length

  const match = new Int32Array(n)
  let k = 0
  for (let i = 1; i < n; i++) {
    while (k > 0 && heard[i] !== heard[k]) k = match[k - 1]
    if (heard[i] === heard[k]) k++
    match[i] = k
  }

  return n - k
}
