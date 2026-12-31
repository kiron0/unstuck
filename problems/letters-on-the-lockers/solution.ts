function nameOf(number: number) {
  let name = ""
  while (number > 0) {
    name = String.fromCharCode(97 + ((number - 1) % 26)) + name
    number = Math.floor((number - 1) / 26)
  }
  return name
}

function numberOf(name: string) {
  let number = 0
  for (const letter of name) {
    number = number * 26 + letter.charCodeAt(0) - 96
  }
  return number
}

function solve(input: string) {
  const [, ...lockers] = input.trim().split("\n")

  return lockers
    .map((locker) => (locker >= "a" ? numberOf(locker) : nameOf(Number(locker))))
    .join("\n")
}
