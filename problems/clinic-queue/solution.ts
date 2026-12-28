function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  const patients = Array.from({ length: n }, (_, i) => ({
    time: data[2 * i],
    worry: data[2 * i + 1],
  }))

  patients.sort((a, b) => a.time * b.worry - b.time * a.worry)

  let now = 0
  let total = 0
  for (const { time, worry } of patients) {
    now += time
    total += now * worry
  }

  return total
}
