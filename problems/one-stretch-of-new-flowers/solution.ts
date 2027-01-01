function solve(input: string) {
  const [[n, m], flowers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const limit = n / m
  const outside = new Int32Array(m + 1)
  for (const kind of flowers) outside[kind]++
  let broken = outside.filter((count) => count > limit).length

  let shortest = broken === 0 ? 0 : n
  let left = 0
  flowers.forEach((kind, right) => {
    if (--outside[kind] === limit) broken--
    while (broken === 0 && left <= right) {
      shortest = Math.min(shortest, right - left + 1)
      if (++outside[flowers[left++]] === limit + 1) broken++
    }
  })

  return String(shortest)
}
