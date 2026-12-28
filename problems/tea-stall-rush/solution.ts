function solve(input: string) {
  const data = input.split(/\s+/).map(Number)
  const [n, minutes] = data

  const change = new Int32Array(minutes + 2)
  for (let i = 0; i < n; i++) {
    change[data[2 + 2 * i]]++
    change[data[3 + 2 * i] + 1]--
  }

  let guests = 0
  let best = 0
  let when = 1
  for (let t = 1; t <= minutes; t++) {
    guests += change[t]
    if (guests > best) {
      best = guests
      when = t
    }
  }

  return `${when} ${best}`
}
