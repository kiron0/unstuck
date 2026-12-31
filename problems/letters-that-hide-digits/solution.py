import sys


def main():
    _, *words, result = sys.stdin.read().split()
    columns = max(len(word) for word in words + [result])
    leading = {word[0] for word in words + [result] if len(word) > 1}
    digits = {}
    free = set(range(10))

    def choose(letter, digit, column, row, total):
        if digit not in free or (digit == 0 and letter in leading):
            return 0
        digits[letter] = digit
        free.discard(digit)
        ways = count(column, row, total)
        del digits[letter]
        free.add(digit)
        return ways

    def count(column, row, total):
        if column == columns:
            return 1 if total == 0 else 0
        word = words[row] if row < len(words) else result
        letter = word[-1 - column] if column < len(word) else ""
        known = digits.get(letter) if letter else 0
        if row == len(words):
            carry, digit = divmod(total, 10)
            if known is None:
                return choose(letter, digit, column + 1, 0, carry)
            return count(column + 1, 0, carry) if known == digit else 0
        if known is not None:
            return count(column, row + 1, total + known)
        return sum(choose(letter, digit, column, row + 1, total + digit) for digit in range(10))

    print(count(0, 0, 0))


main()
