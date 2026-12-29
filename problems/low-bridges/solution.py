import sys


def main():
    n, m, q, *data = map(int, sys.stdin.buffer.read().split())
    roads = sorted(((c, a, b) for a, b, c in zip(*[iter(data[: 3 * m])] * 3)), reverse=True)
    trucks = list(zip(*[iter(data[3 * m :])] * 2))

    above = list(range(n + 1))
    size = [1] * (n + 1)

    def top(town):
        while above[town] != town:
            above[town] = above[above[town]]
            town = above[town]
        return town

    answers = [0] * q
    at = 0
    for place in sorted(range(q), key=lambda i: -trucks[i][1]):
        town, height = trucks[place]
        while at < m and roads[at][0] >= height:
            _, a, b = roads[at]
            at += 1
            one, other = top(a), top(b)
            if one == other:
                continue
            if size[one] < size[other]:
                one, other = other, one
            above[other] = one
            size[one] += size[other]
        answers[place] = size[top(town)]

    print("\n".join(map(str, answers)))


main()
