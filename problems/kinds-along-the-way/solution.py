import sys


def main():
    n, q, *numbers = map(int, sys.stdin.read().split())
    kinds = [0] + numbers[:n]
    ends = numbers[n:]
    links = [[] for _ in range(n + 1)]
    for a, b in zip(ends[: 2 * n - 2 : 2], ends[1 : 2 * n - 2 : 2]):
        links[a].append(b)
        links[b].append(a)

    walk = []
    enter = [-1] * (n + 1)
    leave = [2 * n] * (n + 1)
    parent = [0] * (n + 1)
    waiting = [1]
    while waiting:
        place = waiting.pop()
        if place < 0:
            leave[-place] = len(walk)
            walk.append(-place)
            continue
        enter[place] = len(walk)
        walk.append(place)
        waiting.append(-place)
        for following in links[place]:
            if following != parent[place]:
                parent[following] = place
                waiting.append(following)

    above = [parent]
    while 1 << (len(above) - 1) < n:
        last = above[-1]
        above.append([last[place] for place in last])

    size = max(1, int(2 * n / q**0.5))
    questions = []
    asked = ends[2 * n - 2 :]
    for index in range(q):
        a, b = asked[2 * index], asked[2 * index + 1]
        if enter[a] > enter[b]:
            a, b = b, a
        entry, end = enter[b], leave[b]
        if end <= leave[a]:
            start, top = enter[a], 0
        else:
            start = leave[a]
            top = a
            for row in reversed(above):
                higher = row[top]
                if enter[higher] > entry or end > leave[higher]:
                    top = higher
            top = parent[top]
        block = start // size
        questions.append((block, -entry if block % 2 else entry, start, entry, top, index))
    questions.sort()

    row = [kinds[place] for place in walk]
    counts = [0] * (n + 1)
    inside = [False] * (n + 1)
    different = 0
    answers = [0] * q
    low = 0
    high = 0
    for _, _, start, end, top, index in questions:
        end += 1
        moves = []
        if low > start:
            moves.append((start, low))
        if high < end:
            moves.append((high, end))
        if low < start:
            moves.append((low, start))
        if high > end:
            moves.append((end, high))
        for first, last in moves:
            for place, kind in zip(walk[first:last], row[first:last]):
                if inside[place]:
                    inside[place] = False
                    counts[kind] -= 1
                    if not counts[kind]:
                        different -= 1
                else:
                    inside[place] = True
                    if not counts[kind]:
                        different += 1
                    counts[kind] += 1
        low = start
        high = end
        answers[index] = different + (1 if top and not counts[kinds[top]] else 0)
    print("\n".join(map(str, answers)))


main()
