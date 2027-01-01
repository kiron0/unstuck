def main():
    n = int(input())
    below = [0, 0] + list(map(int, input().split()))
    above = [[] for _ in range(n + 1)]
    for knot in range(2, n + 1):
        above[below[knot]].append(knot)
    order = [1]
    for knot in order:
        order += above[knot]

    sizes = [1] * (n + 1)
    scores = [1] * (n + 1)
    for knot in reversed(order):
        size = sizes[knot]
        scores[knot] *= max(1, n - size)
        sizes[below[knot]] += size
        scores[below[knot]] *= size

    scores = scores[1:]
    best = max(scores)
    print(best, scores.count(best))


main()
