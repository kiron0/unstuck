function build(random: Random, k: number, n: number, m: number, longest: number) {
  const list = (length: number, low: number, high: number) => Array.from({ length }, () => random(low, high)).join(" ")
  return `${k} ${n} ${m}\n${list(k, 1, longest)}\n${list(n, 1, k)}\n${list(m, 1, k)}`
}

function small(random: Random) {
  return build(random, random(1, 4), random(1, 6), random(1, 6), 9)
}

function large(random: Random) {
  return build(random, 50, 2000, 2000, 1000)
}

function edges(random: Random) {
  const list = (k: number, minutes: number, one: (i: number) => number, two: (i: number) => number) => {
    const songs = Array.from({ length: 2000 }, (_, i) => i)
    return `${k} 2000 2000\n${Array(k).fill(minutes).join(" ")}\n${songs.map(one).join(" ")}\n${songs.map(two).join(" ")}`
  }
  return [
    "1 1 1\n1000\n1\n1",
    "2 1 1\n5 7\n1\n2",
    "1 3 1\n4\n1 1 1\n1",
    list(1, 1000, () => 1, () => 1),
    list(2, 1000, () => 1, () => 2),
    list(2000, 1000, (i) => i + 1, (i) => i + 1),
    list(2000, 1, (i) => i + 1, (i) => 2000 - i),
    list(2, 1, (i) => (i % 2) + 1, (i) => ((i + 1) % 2) + 1),
    build(random, 2000, 2000, 2000, 1000),
    build(random, 2, 2000, 1, 1000),
  ]
}
