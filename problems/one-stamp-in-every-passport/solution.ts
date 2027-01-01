const COUNTRIES = 30

function solve(input: string) {
  const [, passports] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let largest = 0
  for (let country = 0; country < COUNTRIES; country++) {
    let people = 0
    for (const stamps of passports) people += (stamps >> country) & 1
    largest = Math.max(largest, people)
  }
  return largest
}
