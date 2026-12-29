import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    litres = [0] * (n + 2)
    extra = [0] * (n + 2)

    def begin(place, v):
        more = v * (place - 1)
        i = place
        while i <= n:
            litres[i] += v
            extra[i] += more
            i += i & -i

    def up_to(place):
        first = second = 0
        i = place
        while i:
            first += litres[i]
            second += extra[i]
            i &= i - 1
        return first * place - second

    answers = []
    at = 2
    for _ in range(q):
        l, r = int(data[at + 1]), int(data[at + 2])
        if data[at] == b"1":
            v = int(data[at + 3])
            begin(l, v)
            begin(r + 1, -v)
            at += 4
        else:
            answers.append(up_to(r) - up_to(l - 1))
            at += 3
    print("\n".join(map(str, answers)))


main()
