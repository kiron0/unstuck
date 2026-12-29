import sys


def main():
    square = "".join(sys.stdin.read().split())
    used = [0] * 27
    empty = []
    for place, sign in enumerate(square):
        row, col = divmod(place, 9)
        groups = (row, 9 + col, 18 + row // 3 * 3 + col // 3)
        if sign == ".":
            empty.append(groups)
            continue
        digit = 1 << (int(sign) - 1)
        for group in groups:
            if used[group] & digit:
                print(0)
                return
            used[group] |= digit

    amount = [number.bit_count() for number in range(512)]
    ways = 0

    def fill(start):
        nonlocal ways
        if start == len(empty):
            ways += 1
            return
        most, tightest = -1, start
        for i in range(start, len(empty)):
            a, b, c = empty[i]
            taken = amount[used[a] | used[b] | used[c]]
            if taken > most:
                most, tightest = taken, i
                if taken > 7:
                    break
        if most == 9:
            return
        a, b, c = empty[tightest]
        empty[start], empty[tightest] = empty[tightest], empty[start]
        digits = 511 & ~(used[a] | used[b] | used[c])
        while digits and ways <= 1000:
            digit = digits & -digits
            digits ^= digit
            used[a] ^= digit
            used[b] ^= digit
            used[c] ^= digit
            fill(start + 1)
            used[a] ^= digit
            used[b] ^= digit
            used[c] ^= digit
        empty[start], empty[tightest] = empty[tightest], empty[start]

    fill(0)
    print("many" if ways > 1000 else ways)


main()
