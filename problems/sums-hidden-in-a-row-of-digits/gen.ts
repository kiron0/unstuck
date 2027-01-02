function chain(a: bigint, b: bigint, longest: number) {
  let text = `${a}${b}`
  let before = a
  let last = b
  while (true) {
    const sum = before + last
    if (text.length + String(sum).length > longest) return text
    text += sum
    before = last
    last = sum
  }
}

function digits(random: Random, length: number, top: number) {
  return Array.from({ length }, () => random(0, top)).join("")
}

function small(random: Random) {
  const kind = random(0, 4)
  if (kind === 0) return digits(random, random(1, 12), random(0, 9))
  const text = chain(BigInt(random(0, kind === 1 ? 150 : 9)), BigInt(random(0, kind === 2 ? 150 : 9)), 12)
  return kind === 4 ? text.slice(0, random(1, text.length)) : text
}

function long(random: Random, length: number) {
  return BigInt(random(1, 9) + digits(random, length - 1, 9))
}

function large(random: Random) {
  return chain(long(random, random(1, 20)), long(random, random(1, 20)), 100)
}

function edges(random: Random) {
  const half = long(random, 33)
  return [
    "7",
    "12",
    "112",
    "1023",
    "101",
    "000",
    "0".repeat(100),
    "1".repeat(100),
    "011235813",
    "0112",
    `${"9".repeat(49)}11${"0".repeat(49)}`,
    chain(1n, 1n, 100),
    chain(half, 1n, 100),
    chain(half, half, 100),
    chain(0n, half, 100),
    `${chain(3n, 5n, 99)}7`.slice(0, 100),
  ]
}
