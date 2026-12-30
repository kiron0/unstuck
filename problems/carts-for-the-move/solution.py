import sys


def main():
    lines = sys.stdin.buffer.read().splitlines()[1:]
    size = 1 << 20
    fixed = [1 << 60] * (2 * size)
    rate = [0] * (2 * size)
    answers = []
    for line in lines:
        kind, *values = map(int, line.split())
        if kind == 1:
            a, b = values
            place = 1
            half = size >> 1
            middle = half
            while True:
                c = fixed[place]
                d = rate[place]
                if a + b * middle < c + d * middle:
                    fixed[place] = a
                    rate[place] = b
                    a, b, c, d = c, d, a, b
                if not half or (a >= c and b >= d):
                    break
                half >>= 1
                if b < d:
                    place = 2 * place + 1
                    middle += half
                else:
                    place *= 2
                    middle -= half or 1
        else:
            x = values[0]
            place = size + x
            best = 1 << 62
            while place:
                price = fixed[place] + rate[place] * x
                if price < best:
                    best = price
                place >>= 1
            answers.append(best)
    print("\n".join(map(str, answers)))


main()
