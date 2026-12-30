function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function change(random: Random, word: string, kinds: number) {
  const place = random(0, word.length - 1)
  return word.slice(0, place) + text(random, 1, kinds) + word.slice(place + 1)
}

function build(start: string, goal: string, words: string[]) {
  const list = [...new Set(words)]
  return `${start} ${goal}\n${list.length}\n${list.join("\n")}`
}

function mixed(random: Random, n: number, length: number, kinds: number, walk: number) {
  const start = text(random, length, kinds)
  const words: string[] = []
  let word = start
  for (let i = 0; i < n; i++) {
    word = random(1, 100) <= walk ? change(random, word, kinds) : text(random, length, kinds)
    words.push(word)
  }
  for (let i = words.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[words[i], words[j]] = [words[j], words[i]]
  }
  let goal = words[random(0, words.length - 1)]
  if (goal === start || random(1, 12) === 1) goal = change(random, start, 26)
  if (goal === start) goal = (start[0] === "z" ? "y" : "z") + start.slice(1)
  return build(start, goal, words)
}

function small(random: Random) {
  return mixed(random, random(1, 12), random(1, 4), random(2, 4), random(50, 95))
}

function large(random: Random) {
  return mixed(random, 20000, 8, 26, 100)
}

function line(steps: number) {
  const words = ["aaaaaaaa"]
  const letters = "aaaaaaaa".split("")
  for (let i = 0; i < steps; i++) {
    letters[i % 8] = String.fromCharCode(letters[i % 8].charCodeAt(0) + 1)
    words.push(letters.join(""))
  }
  return words
}

function edges(random: Random) {
  const long = line(200)
  const all = Array.from({ length: 20000 }, (_, i) => [17576, 676, 26, 1].map((unit) => String.fromCharCode(97 + (Math.floor(i / unit) % 26))).join(""))
  return [
    "a b\n1\nb",
    "a b\n1\nc",
    "ab cd\n2\nab\ncd",
    build(long[0], long[200], long.slice(1)),
    build(long[0], long[200], long.slice(1, 100).concat(long.slice(101))),
    build("zzzz", "abcd", all),
    build("aaaa", "bcvz", all),
    mixed(random, 20000, 8, 2, 90),
    mixed(random, 20000, 5, 4, 50),
    mixed(random, 1500, 5, 5, 90),
    mixed(random, 1500, 8, 3, 97),
    mixed(random, 1500, 3, 26, 30),
  ]
}
