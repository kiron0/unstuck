function solve(input: string) {
  const [n, k, ...notes] = input.trim().split(/\s+/).map(Number)

  let hiker = 0
  for (let digit = 0; digit < 30; digit++) {
    let ones = 0
    for (const note of notes) ones += (note >> digit) & 1
    if (ones % k > 0) hiker += 2 ** digit
  }

  return `${hiker} ${n % k}`
}
