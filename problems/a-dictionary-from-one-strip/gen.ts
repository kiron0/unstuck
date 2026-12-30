function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function fibonacci(length: number) {
  let [one, other] = ["a", "ab"]
  while (other.length < length) [one, other] = [other, other + one]
  return other.slice(0, length)
}

function small(random: Random) {
  const length = random(1, 9)
  return `${letters(random, length, random(1, 4))}\n${random(1, (length * (length + 1)) / 2 + 1)}`
}

function large(random: Random) {
  return `${letters(random, 100000, 26)}\n${random(4000000000, 4900000000)}`
}

function edges(random: Random) {
  const n = 100000
  return [
    "a\n1",
    "a\n2",
    "z\n10000000000",
    `${"a".repeat(n)}\n${n}`,
    `${"a".repeat(n)}\n${n + 1}`,
    `${"z".repeat(n - 1)}a\n${2 * n - 1}`,
    `${"ab".repeat(n / 2)}\n150000`,
    `${fibonacci(n)}\n1234567890`,
    `${letters(random, n, 2)}\n${random(1000000000, 4000000000)}`,
    `${letters(random, 40, 26).repeat(n / 40)}\n${random(1000000, 3900000)}`,
    `${letters(random, 200, 2)}\n${random(1, 19000)}`,
  ]
}
