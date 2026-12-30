function solve(input: string) {
  const strip = `|${[...input.trim()].join("|")}|`

  const lengths = new Int32Array(strip.length)
  let middle = 0
  let end = 0
  let first = 0
  let longest = 0
  let parts = 0
  for (let i = 0; i < strip.length; i++) {
    let length = i < end ? Math.min(end - i, lengths[2 * middle - i]) : 0
    while (length < i && strip[i - length - 1] === strip[i + length + 1]) length++
    lengths[i] = length
    parts += (length + 1) >> 1
    if (length > longest) {
      longest = length
      first = (i - length) / 2 + 1
    }
    if (i + length > end) {
      middle = i
      end = i + length
    }
  }

  return `${first} ${longest} ${parts}`
}
