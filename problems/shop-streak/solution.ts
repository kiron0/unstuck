function solve(input: string) {
  const [n, q, ...data] = input.trim().split(/\s+/).map(Number)
  let size = 1
  while (size < n) size *= 2

  const sum = new Float64Array(2 * size)
  const head = new Float64Array(2 * size).fill(-Infinity)
  const tail = new Float64Array(2 * size).fill(-Infinity)
  const best = new Float64Array(2 * size).fill(-Infinity)

  const put = (day: number, value: number) => {
    const at = size + day
    sum[at] = head[at] = tail[at] = best[at] = value
  }
  const combine = (at: number) => {
    const left = 2 * at
    const right = left + 1
    sum[at] = sum[left] + sum[right]
    head[at] = Math.max(head[left], sum[left] + head[right])
    tail[at] = Math.max(tail[right], sum[right] + tail[left])
    best[at] = Math.max(best[left], best[right], tail[left] + head[right])
  }

  for (let day = 0; day < n; day++) put(day, data[day])
  for (let at = size - 1; at > 0; at--) combine(at)

  const answers: number[] = []
  for (let i = n; i < n + 2 * q; i += 2) {
    const day = data[i] - 1
    put(day, data[i + 1])
    for (let at = (size + day) >> 1; at > 0; at >>= 1) combine(at)
    answers.push(best[1])
  }
  return answers.join("\n")
}
